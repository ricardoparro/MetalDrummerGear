import {test,before,after,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {createNewsletterHandler} from '../api/newsletter/subscribe.js';
import {createTestStore,resetStore,response} from './helpers/newsletter-store.mjs';
import {flushNotifications} from '../lib/newsletter/service.js';
let store,close;
before(async()=>{({store,close}=await createTestStore());});
after(async()=>await close());
beforeEach(async()=>await resetStore(store));
async function request(handler,body={email:'drummer@example.com',gdprConsent:true},method='POST'){
  const res=response();await handler({method,body,headers:{'x-forwarded-for':'192.0.2.1'}},res);return res;
}
const handler=(notify=async()=>true)=>createNewsletterHandler({getStore:async()=>store,notify});
test('missing database rejects without notifications',async()=>{
  const res=await request(createNewsletterHandler({getStore:async()=>null,notify:async()=>assert.fail('no notification')}));
  assert.equal(res.code,503);assert.equal(res.body.success,undefined);
});
for(const body of [
  {email:123,gdprConsent:true},{email:['drummer@example.com'],gdprConsent:true},
  {email:'invalid',gdprConsent:true},{email:'a'.repeat(250)+'@example.com',gdprConsent:true},
  {email:'drummer@mailinator.com',gdprConsent:true},{email:'drummer@example.com',gdprConsent:'false'},
  {email:'drummer@example.com',gdprConsent:1},{email:'drummer@example.com'},
])test(`rejects invalid signup ${JSON.stringify(body).slice(0,70)}`,async()=>assert.equal((await request(handler(),body)).code,400));
for(const source of ['footer_cta','quiz'])test(`${source} persists consent and outbox before notification`,async()=>{
  const res=await request(handler(async payload=>{
    const [row]=await store.query('SELECT * FROM metalforge_newsletter.newsletter_subscribers WHERE email=$1',[payload.email]);
    assert.equal(row.source,source);assert.equal(row.status,'active');assert.ok(row.consent_at);return true;
  }),{email:' DRUMMER@example.com ',gdprConsent:true,source});
  assert.equal(res.code,200);assert.equal(res.body.notified,true);
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_notifications'))[0].status,'sent');
});
test('failed database write never reports success',async()=>{
  const h=createNewsletterHandler({getStore:async()=>({allowSignup:async()=>true,subscribe:async()=>{throw Error('offline');}}),notify:async()=>assert.fail()});
  assert.equal((await request(h)).code,500);
});
test('Telegram outage stays queued, is retried, and does not lose signup',async()=>{
  assert.equal((await request(handler(async()=>false))).code,200);
  assert.equal((await store.activeSubscribers()).length,1);
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_notifications'))[0].status,'pending');
  await store.query('UPDATE metalforge_newsletter.newsletter_notifications SET lease_until=NULL');
  assert.equal(await flushNotifications(store,async()=>true),1);
});
test('duplicates preserve consent and count toward rate limit',async()=>{
  const h=handler();assert.equal((await request(h)).code,200);
  const [original]=await store.activeSubscribers();
  for(let i=0;i<4;i++)assert.equal((await request(h)).code,409);
  assert.equal((await request(h)).code,429);assert.equal((await store.activeSubscribers())[0].id,original.id);
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_notifications')).length,1);
});
test('concurrent signups create one subscriber and one notification',async()=>{
  const responses=await Promise.all([request(handler()),request(handler())]);
  assert.deepEqual(responses.map(r=>r.code).sort(),[200,409]);
  assert.equal((await store.activeSubscribers()).length,1);
  assert.equal((await store.query('SELECT * FROM metalforge_newsletter.newsletter_notifications')).length,1);
});
test('unsubscribed records are never reactivated by signup or legacy import',async()=>{
  await request(handler());const [s]=await store.activeSubscribers();await store.unsubscribe(s.id);
  assert.equal((await request(handler())).code,409);
  assert.equal(await store.subscribe({email:s.email,source:'legacy',imported:true,notify:false}),null);
  assert.equal((await store.subscriber(s.id)).status,'unsubscribed');
});
test('GET is rejected and OPTIONS does not use database',async()=>{
  assert.equal((await request(handler(),{},'GET')).code,405);
  assert.equal((await request(handler(),{},'OPTIONS')).code,200);
});

test('guitar opt-in is independent and an unknown or malformed instrument fails closed',async()=>{
  const body={email:' BOTH@example.com ',gdprConsent:true,source:'homepage'};
  for (const instrument of ['bass','both',null,['guitar']]) {
    assert.equal((await request(handler(),{...body,instrument})).code,400);
  }
  assert.equal((await request(handler(),{...body,gdprConsent:false,instrument:'guitar'})).code,400);
  const notices=[];
  const h=handler(async payload=>{notices.push(payload);return true;});
  assert.equal((await request(h,body)).body.instrument,'drums');
  const guitar=await request(h,{...body,instrument:'guitar'});
  assert.equal(guitar.code,200);
  assert.match(guitar.body.message,/Behind the Riff/);
  const [signup]=await store.activeSubscribers('guitar');
  assert.equal(signup.source,'homepage');
  assert.ok(signup.consent_at);
  assert.equal(signup.email,'both@example.com');
  assert.notEqual(signup.id,(await store.activeSubscribers('drums'))[0].id);
  await store.unsubscribe(signup.id);
  assert.equal((await request(h,{...body,instrument:'guitar'})).code,409);
  assert.equal(await store.activeCount('drums'),1);
  assert.equal(await store.activeCount('guitar'),0);
  assert.deepEqual(notices.map(n=>n.instrument),['drums','guitar']);
});
