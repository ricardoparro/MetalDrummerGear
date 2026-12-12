import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { readFile } from 'node:fs/promises';
import { Webhook } from 'svix';
import { createTestStore, resetStore, response } from './helpers/newsletter-store.mjs';
import { normalizeStory, FEEDS, editionPeriod, selectStories, collectStories } from '../lib/newsletter/content.js';
import { prepareEdition, approveEdition, sendPending, tick } from '../lib/newsletter/service.js';
import { renderEdition } from '../lib/newsletter/render.js';
import { reviewUrl, token } from '../lib/newsletter/security.js';
import { notifyTelegram, sendEmail } from '../lib/newsletter/providers.js';
import { createReviewHandler } from '../api/newsletter/review.js';
import { createUnsubscribeHandler } from '../api/newsletter/unsubscribe.js';
import { createWebhookHandler } from '../api/newsletter/webhook.js';
import run from '../api/newsletter/run.js';

let store, close;
const env = {
  NEWSLETTER_TOKEN_SECRET:'test-signing-secret-at-least-32-characters',
  NEWSLETTER_FROM:'MetalForge <newsletter@example.com>', NEWSLETTER_REPLY_TO:'owner@example.com',
  NEWSLETTER_POSTAL_ADDRESS:'Test address, not a production sender',
  RESEND_API_KEY:'test-key', RESEND_WEBHOOK_SECRET:`whsec_${Buffer.from('test-webhook-secret').toString('base64')}`,
  NEWSLETTER_SEND_ENABLED:'true', NEWSLETTER_CADENCE:'monthly',
  TELEGRAM_BOT_TOKEN:'test-token', TELEGRAM_CHAT_ID:'test-chat',
};
const originalEnv = {...process.env};
before(async()=>{({store,close}=await createTestStore());});
after(async()=>{await close();for(const key of Object.keys(env)) { if(originalEnv[key]===undefined)delete process.env[key];else process.env[key]=originalEnv[key]; }});
beforeEach(async()=>{await resetStore(store);Object.assign(process.env,env);});
const stories = Array.from({length:6},(_,i)=>({url:`https://${FEEDS[i%3].host}/drummer-${i}`,title:`Drummer story ${i}`,source:FEEDS[i%3].name,publishedAt:'2026-11-15T12:00:00Z',note:''}));
async function setup() {
  const subscriber=await store.subscribe({email:'drummer@example.com',source:'quiz',notify:false});
  const campaign=await store.createDraft({periodKey:'test',subject:'Behind the Kit',intro:'Test edition',stories});
  return {subscriber,campaign};
}
const queryFor = campaign => Object.fromEntries(new URL(reviewUrl(campaign)).searchParams);

test('calendar editions have stable monthly and weekly keys, including pre-09:00 boundaries',()=>{
  assert.equal(editionPeriod(new Date('2026-12-01T08:59:00Z')).key,'monthly-2026-11-01');
  const monthly=editionPeriod(new Date('2026-12-01T09:00:00Z'));
  assert.equal(monthly.key,'monthly-2026-12-01');assert.equal(monthly.start.toISOString(),'2026-11-01T09:00:00.000Z');
  assert.equal(editionPeriod(new Date('2026-11-30T08:59:00Z'),'weekly').key,'weekly-2026-11-23');
  assert.equal(editionPeriod(new Date('2026-11-30T09:00:00Z'),'weekly').key,'weekly-2026-11-30');
  assert.throws(()=>editionPeriod(new Date(),'daily'));
});
test('collection filters irrelevant, stale, future and off-domain links; caps each source',async()=>{
  const now=new Date('2026-11-27T12:00:00Z');
  const item={title:'<b>Drummer</b> shares a new kit',link:'https://blabbermouth.net/story?utm_source=rss#more',isoDate:'2026-11-26',contentSnippet:''};
  assert.equal(normalizeStory(item,FEEDS[0],now).url,'https://blabbermouth.net/story');
  for(const change of [{title:'Tour announced'},{link:'https://evil.example/story'},{link:'javascript:alert(1)'},{isoDate:'2026-09-01'},{isoDate:'2027-01-01'}])assert.equal(normalizeStory({...item,...change},FEEDS[0],now),null);
  assert.equal(normalizeStory({...item,title:'10 metal songs for dinner',contentSnippet:'The drummer joined the band'},FEEDS[0],now),null);
  assert.equal(selectStories([...stories,...stories]).length,6);
  const result=await collectStories(async()=>{throw new Error('offline');},now);
  assert.equal(result.failed.length,FEEDS.length+1);assert.equal(result.stories.length,0);
});
test('draft creation and notification are atomic and idempotent; sparse editions stay unsent',async()=>{
  assert.equal((await prepareEdition(store,{now:new Date('2026-12-01T09:00:00Z')})).available,0);
  await store.saveStories(stories);
  const [a,b]=await Promise.all([prepareEdition(store,{now:new Date('2026-12-01T09:00:00Z')}),prepareEdition(store,{now:new Date('2026-12-01T09:00:00Z')})]);
  assert.equal(a.id,b.id);assert.match(a.subject,/November 2026/);
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_notifications')).length,1);
});
test('approval is disabled until configured and freezes one recipient queue exactly once',async()=>{
  const {campaign}=await setup();delete process.env.RESEND_API_KEY;
  await assert.rejects(()=>approveEdition(store,campaign),/Sending is not configured/);
  assert.deepEqual(await sendPending(store,()=>assert.fail('must not send')),{disabled:true,sent:0});
  process.env.RESEND_API_KEY=env.RESEND_API_KEY;
  assert.ok(await approveEdition(store,campaign));assert.equal(await approveEdition(store,campaign),undefined);
  assert.equal(await store.editDraft(campaign.id,1,'Changed','Changed',[]),undefined);
  const [delivery]=await store.query('SELECT * FROM metalforge_newsletter.newsletter_deliveries');
  assert.equal(delivery.payload.subject,campaign.subject);assert.equal(delivery.payload.to.length,1);
  assert.match(delivery.payload.headers['List-Unsubscribe'],/unsubscribe\?id=/);
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_deliveries')).length,1);
});
test('failed approval rolls back campaign status and delivery queue together',async()=>{
  const {campaign}=await setup();
  await assert.rejects(()=>store.approve(campaign.id,1,[{id:'invalid-uuid',subscriber_id:'invalid-uuid',payload:{}}]));
  assert.equal((await store.campaign(campaign.id)).status,'draft');
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_deliveries')).length,0);
});
test('unsubscribe GET is scanner-safe, POST suppresses queued mail, and invalid signatures fail closed',async()=>{
  const {subscriber,campaign}=await setup();await approveEdition(store,campaign);
  const handler=createUnsubscribeHandler(async()=>store);
  const query={id:subscriber.id,token:token('unsubscribe',subscriber.id)};
  let res=response();await handler({method:'GET',query},res);assert.equal(res.code,200);
  assert.equal((await store.subscriber(subscriber.id)).status,'active');
  res=response();await handler({method:'POST',query:{...query,token:'wrong'}},res);assert.equal(res.code,403);
  res=response();await handler({method:'POST',query},res);assert.equal(res.code,200);
  await sendPending(store,()=>assert.fail('unsubscribed recipient must not receive mail'),{delay:0});
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_deliveries'))[0].status,'suppressed');
  assert.equal((await store.campaign(campaign.id)).status,'sent');
});
test('expired sending lease is suppressed after unsubscribe',async()=>{
  const {subscriber,campaign}=await setup();await approveEdition(store,campaign);await store.claimDelivery();
  await store.unsubscribe(subscriber.id);
  await store.query("UPDATE metalforge_newsletter.newsletter_deliveries SET lease_until=now()-interval '1 minute'");
  assert.equal(await store.claimDelivery(),undefined);
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_deliveries'))[0].status,'suppressed');
});
test('concurrent workers cannot claim the same delivery',async()=>{
  const {campaign}=await setup();await approveEdition(store,campaign);
  const claims=await Promise.all([store.claimDelivery(),store.claimDelivery()]);
  assert.equal(claims.filter(Boolean).length,1);
});
test('ambiguous sends retry with frozen content and identical key; old attempts require reconciliation',async()=>{
  const {campaign}=await setup();await approveEdition(store,campaign);let first;
  await sendPending(store,async(payload,id)=>{first={payload,id};return {retry:true,error:'timeout'};},{delay:0});
  process.env.NEWSLETTER_FROM='Changed <changed@example.com>';
  await store.query("UPDATE metalforge_newsletter.newsletter_deliveries SET lease_until=now()-interval '1 minute'");
  await sendPending(store,async(payload,id)=>{assert.deepEqual({payload,id},first);return {providerId:'email-1'};},{delay:0});
  assert.equal((await store.campaign(campaign.id)).status,'sent');
  await store.query("UPDATE metalforge_newsletter.newsletter_deliveries SET status='pending',first_attempt_at=now()-interval '25 hours',lease_until=NULL");
  assert.equal(await store.claimDelivery(),undefined);
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_deliveries'))[0].status,'uncertain');
});
test('private review GET never approves; save rotates version and explicit POST queues the saved version',async()=>{
  const {campaign}=await setup();const handler=createReviewHandler(async()=>store);const query=queryFor(campaign);
  let res=response();await handler({method:'GET',query},res);assert.equal(res.code,200);assert.match(res.body,/Saved email preview/);
  assert.equal((await store.campaign(campaign.id)).status,'draft');assert.equal(res.headers['Referrer-Policy'],'no-referrer');
  res=response();await handler({method:'GET',query:{...query,token:'bad'}},res);assert.equal(res.code,403);
  res=response();await handler({method:'POST',query,body:{action:'save',subject:'Edited',intro:'Personal introduction',keep_0:'yes',note_0:'My favourite performance'}},res);assert.equal(res.code,303);
  const updated=await store.campaign(campaign.id);assert.equal(updated.stories.length,1);assert.equal(updated.version,2);
  res=response();await handler({method:'POST',query,body:{action:'approve',confirm:'yes'}},res);assert.equal(res.code,409);
  res=response();await handler({method:'POST',query:queryFor(updated),body:{action:'approve'}},res);assert.equal(res.code,400);
  res=response();await handler({method:'POST',query:queryFor(updated),body:{action:'approve',confirm:'yes'}},res);assert.equal(res.code,200);
  assert.equal((await store.query('SELECT payload FROM metalforge_newsletter.newsletter_deliveries'))[0].payload.subject,'Edited');
});
test('rendering escapes source headlines and editorial copy in HTML and includes plain text',async()=>{
  const {campaign}=await setup();campaign.intro='<script>alert(1)</script>';campaign.stories[0].note='<img src=x onerror=alert(1)>';
  const rendered=renderEdition(campaign);assert.ok(!rendered.html.includes('<script>'));assert.match(rendered.html,/&lt;script&gt;/);
  assert.ok(!rendered.html.includes('<img'));assert.match(rendered.text,/Drummer story 0/);
});
async function webhook(event,id='evt-test',valid=true){
  const raw=JSON.stringify(event);const date=new Date();const req=Readable.from([Buffer.from(raw)]);
  req.method='POST';req.headers={'svix-id':id,'svix-timestamp':String(Math.floor(+date/1000)),
    'svix-signature':valid?new Webhook(env.RESEND_WEBHOOK_SECRET).sign(id,date,raw):'bad'};
  const res=response();await createWebhookHandler(async()=>store)(req,res);return res;
}
test('signed webhooks track delivery and suppress bounces exactly once; forged events cannot mutate subscribers',async()=>{
  const {subscriber,campaign}=await setup();await approveEdition(store,campaign);
  await sendPending(store,async()=>({providerId:'email-1'}),{delay:0});
  const bounce={type:'email.bounced',data:{email_id:'email-1',to:[subscriber.email],tags:{newsletter:'metalforge'}}};
  assert.equal((await webhook(bounce,'forged',false)).code,400);assert.equal((await store.subscriber(subscriber.id)).status,'active');
  assert.equal((await webhook({type:'email.delivered',data:bounce.data},'delivered')).code,200);
  assert.equal((await webhook({type:'email.clicked',data:bounce.data},'clicked')).code,200);
  assert.equal((await store.stats()).engagement[0].delivered,1);assert.equal((await store.stats()).engagement[0].clicked,1);
  assert.equal((await webhook(bounce)).code,200);assert.equal((await webhook(bounce)).code,200);
  assert.equal((await store.subscriber(subscriber.id)).status,'bounced');
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_webhook_events')).length,3);
});
test('delivery webhooks arriving before the send response are retained and reconciled',async()=>{
  const {subscriber,campaign}=await setup();await approveEdition(store,campaign);
  const delivery=await store.claimDelivery();
  assert.equal((await webhook({type:'email.delivered',data:{email_id:'early-email',to:[subscriber.email],tags:{newsletter:'metalforge'}}},'early-event')).code,200);
  await store.finishDelivery(delivery.id,{providerId:'early-email'});
  assert.equal((await store.stats()).engagement[0].delivered,1);
});
test('validly signed events from other Resend applications do not suppress newsletter subscribers',async()=>{
  const {subscriber}=await setup();
  for(const tags of [undefined,{newsletter:'another-app'}]){
    const res=await webhook({type:'email.bounced',data:{email_id:'other-app-email',to:[subscriber.email],tags}},'other-app');
    assert.equal(res.code,200);assert.equal((await store.subscriber(subscriber.id)).status,'active');
  }
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_webhook_events')).length,0);
});
test('provider adapters inspect actual API result and keep errors free of tokens and email addresses',async()=>{
  const {subscriber}=await setup();
  assert.equal(await notifyTelegram({kind:'signup',email:subscriber.email,source:'quiz',subscribedAt:'2026-11-27'},store,async()=>({ok:true,json:async()=>({ok:false})})),false);
  let options;assert.equal(await notifyTelegram({kind:'signup',email:subscriber.email,source:'quiz',subscribedAt:'2026-11-27'},store,async(_,opts)=>{options=opts;return {ok:true,json:async()=>({ok:true})};}),true);
  assert.ok(!JSON.parse(options.body).text.includes('ip:'));
  const payload={to:['drummer@example.com']};let key;
  const sent=await sendEmail(payload,'delivery-1',async(_,opts)=>{key=opts.headers['Idempotency-Key'];return {ok:true,json:async()=>({id:'email-1'})};});
  assert.equal(key,'metalforge/delivery-1');assert.equal(sent.providerId,'email-1');
  assert.equal((await sendEmail(payload,'delivery-1',async()=>({ok:false,status:429,json:async()=>({message:'secret'})}))).retry,true);
  assert.equal((await sendEmail(payload,'delivery-1',async()=>({ok:false,status:422,json:async()=>({message:'secret'})}))).retry,false);
});
test('scheduled collection is idempotent and missing cron authentication always fails closed',async()=>{
  delete process.env.CRON_SECRET;let res=response();await run({method:'GET',headers:{}},res);assert.equal(res.code,401);
  process.env.NEWSLETTER_SEND_ENABLED='false';let collections=0;
  const deps={now:new Date('2026-12-01T09:00:00Z'),collect:async()=>{collections++;return {stories,failed:[]};},notify:async()=>true,sender:()=>assert.fail('sending disabled')};
  await tick(store,deps);await tick(store,deps);assert.equal(collections,1);
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_campaigns')).length,1);
});
test('newsletter routes cannot inherit the public news cache policy',async()=>{
  const config=JSON.parse(await readFile(new URL('../vercel.json',import.meta.url),'utf8'));
  assert.ok(!config.headers.some(rule=>rule.source==='/api/news(.*)'));
  const rule=config.headers.find(rule=>rule.source==='/api/newsletter/:path*');
  assert.equal(rule.headers.find(h=>h.key==='Cache-Control').value,'no-store');
  assert.ok(config.crons.some(job=>job.path==='/api/newsletter/run'&&job.schedule==='0 * * * *'));
});

const guitarStories = stories.map((s,i)=>({...s,title:'Metal guitar rig '+i,url:s.url.replace('drummer','guitar')}));
const guitarSubscriber = (email='metal@example.com')=>store.subscribe({email,instrument:'guitar',source:'guitar_profile',notify:false});
const guitarEdition = async()=>{
  await store.saveStories(guitarStories);
  return prepareEdition(store,{now:new Date('2026-12-01T10:00:00Z'),instrument:'guitar'});
};

test('separate monthly editorial queues from one collection preserve historical calendar keys',async()=>{
  let collections=0;
  const messages=[];
  const deps={
    now:new Date('2026-12-01T10:00:00Z'),
    collect:async()=>{collections++;return {stories:[...stories,...guitarStories],failed:[]};},
    notify:async(payload,db)=>notifyTelegram(payload,db,async(_,opts)=>{
      messages.push(JSON.parse(opts.body).text);return Response.json({ok:true});
    }),
    sender:()=>assert.fail('automatic review must not send email'),
  };
  await guitarSubscriber();
  const first=await tick(store,deps);
  assert.deepEqual(first.editions,(await tick(store,deps)).editions);
  assert.equal(collections,1);
  const drums=await store.campaign(first.editions.drums.draftId);
  const guitar=await store.campaign(first.editions.guitar.draftId);
  assert.equal(drums.period_key,'monthly-2026-12-01');
  assert.equal(guitar.period_key,'guitar-monthly-2026-12-01');
  assert.equal(guitar.stories.length,6);
  assert.equal(drums.stories.length,6);
  assert.ok(drums.stories.every(s=>s.title.startsWith('Drummer')));
  assert.ok(guitar.stories.every(s=>s.title.startsWith('Metal guitar')));
  assert.equal(messages.length,2);
  assert.ok(messages.some(text=>text.includes('Behind the Riff') && text.includes('1 active') && text.includes(guitar.id)));
  assert.ok(messages.some(text=>text.includes('Behind the Kit') && text.includes('0 active') && text.includes(drums.id)));
  assert.ok(!(await store.stats()).deliveries.length);
});

test('guitar review and approval show only eligible readers and use the guitar template, tags and links',async()=>{
  const {campaign:drums,subscriber}=await setup();
  const guitar=await guitarEdition();
  const handler=createReviewHandler(async()=>store);
  const query=queryFor(guitar);
  let res=response();await handler({method:'GET',query},res);
  assert.match(res.body,/Behind the Riff — edition review/);
  assert.match(res.body,/no active subscribers yet/);
  assert.match(res.body,/button disabled>Approve/);
  res=response();await handler({method:'POST',query,body:{action:'approve',confirm:'yes'}},res);
  assert.equal(res.code,409);
  const dual=await guitarSubscriber(subscriber.email);
  const solo=await guitarSubscriber();
  await store.subscribe({email:'drums-only@example.com',source:'quiz',notify:false});
  res=response();await handler({method:'GET',query},res);
  assert.match(res.body,/2 active metal guitar subscribers/);
  res=response();await handler({method:'POST',query,body:{action:'approve',confirm:'yes'}},res);
  assert.equal(res.code,200);
  await approveEdition(store,drums);
  const rows=await store.query('SELECT * FROM metalforge_newsletter.newsletter_deliveries');
  assert.equal(rows.length,4);
  const guitarMail=rows.filter(d=>d.campaign_id===guitar.id);
  assert.deepEqual(guitarMail.map(d=>d.subscriber_id).sort(),[dual.id,solo.id].sort());
  for(const {payload} of guitarMail) {
    assert.match(payload.html,/BEHIND THE RIFF/);
    assert.match(payload.text,/metalforge.io\/guitar/);
    assert.doesNotMatch(payload.html,/drumm|Behind the Kit/i);
    assert.ok(payload.tags.some(t=>t.name==='instrument' && t.value==='guitar'));
    assert.equal(payload.headers['List-Unsubscribe-Post'],'List-Unsubscribe=One-Click');
  }
  const link=guitarMail.find(d=>d.subscriber_id===dual.id).payload.headers['List-Unsubscribe'].slice(1,-1);
  res=response();await createUnsubscribeHandler(async()=>store)({method:'POST',query:Object.fromEntries(new URL(link).searchParams)},res);
  assert.match(res.body,/Behind the Riff/);
  assert.equal((await store.subscriber(subscriber.id)).status,'active');
  assert.equal(await store.activeCount('guitar'),1);
  const sent=[];
  await sendPending(store,async payload=>{sent.push(payload);return {providerId:'resend-'+sent.length};},{delay:0});
  assert.equal(sent.length,3);
  assert.deepEqual(sent.filter(p=>p.subject.includes('Behind the Riff')).map(p=>p.to[0]),[solo.email]);
});

test('complaints suppress all editions and a bounce prevents joining the second list',async()=>{
  const {subscriber}=await setup();
  const both=await guitarSubscriber(subscriber.email);
  const other=await guitarSubscriber();
  const event=(type,email)=>({type,data:{email_id:'provider',to:[email],tags:{newsletter:'metalforge',instrument:'guitar'}}});
  assert.equal((await webhook(event('email.complained',both.email),'complaint')).code,200);
  assert.equal((await store.subscriber(subscriber.id)).status,'complained');
  assert.equal((await store.subscriber(both.id)).status,'complained');
  await webhook(event('email.bounced',other.email),'bounce');
  assert.equal(await store.subscribe({email:other.email,source:'quiz'}),null);
});

test('guitar filters include known players and gear and keep unrelated and nonmetal Guitar World headlines out',()=>{
  const titles=['James Hetfield on touring','Pedalboard or amp?','Synyster Gates talks technique','High-gain amps for metal','Jazz guitar in LA','Guitar Hero returns','Drummer shares a kit'];
  const candidates=titles.map((title,i)=>({title,source:i===3||i===4?'Guitar World':'Feed '+i}));
  assert.deepEqual(selectStories(candidates,'guitar'),candidates.slice(0,4));
  assert.deepEqual(selectStories(candidates),candidates.slice(-1));
});

test('migration preserves legacy identifiers, opt-outs, delivered history and calendar draft identity',async()=>{
  const {PGlite}=await import('@electric-sql/pglite');
  const {migrate}=await import('../scripts/newsletter/database.mjs');
  const db=new PGlite();
  try{
    await db.exec(await readFile(new URL('../migrations/001-newsletter.sql',import.meta.url),'utf8'));
    const id='12345678-0000-4123-a012-000000000001';
    const campaign='12345678-0000-4123-a012-000000000002';
    await db.query("INSERT INTO metalforge_newsletter.newsletter_subscribers(id,email,subscribed_at,status,consent_version,source) VALUES($1,'legacy@example.com',now(),'unsubscribed','legacy','quiz')",[id]);
    await db.query("INSERT INTO metalforge_newsletter.newsletter_campaigns(id,period_key,subject,intro,stories,status) VALUES($1,'monthly-2026-12-01','November','Hello','[]','sent')",[campaign]);
    await db.query("INSERT INTO metalforge_newsletter.newsletter_deliveries(id,subscriber_id,campaign_id,payload,status,delivered_at) VALUES(gen_random_uuid(),$1,$2,'{}','sent',now())",[id,campaign]);
    await migrate(db);await migrate(db);
    const migrated=new store.constructor({query:async(sql,params)=>(await db.query(sql,params)).rows});
    assert.equal((await migrated.subscriber(id)).instrument,'drums');
    assert.equal((await migrated.subscriber(id)).status,'unsubscribed');
    assert.equal((await migrated.campaign(campaign)).instrument,'drums');
    assert.equal((await migrated.stats()).engagement[0].delivered,1);
    assert.ok(await migrated.subscribe({email:'legacy@example.com',source:'homepage',instrument:'guitar'}));
    assert.equal(await migrated.activeCount('drums'),0);
    assert.equal(await migrated.activeCount('guitar'),1);
  }finally{await db.close();}
});
