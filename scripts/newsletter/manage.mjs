import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { openStore, migrate } from './database.mjs';
import { collectStories } from '../../lib/newsletter/content.js';
import { prepareEdition, flushNotifications, sendPending } from '../../lib/newsletter/service.js';
import { renderEdition, deliveryPayload } from '../../lib/newsletter/render.js';
import { reviewUrl } from '../../lib/newsletter/security.js';
import { sendEmail, sendingReady } from '../../lib/newsletter/providers.js';

const args=process.argv.slice(2);const local=args.includes('--local');
const [command,arg]=args.filter(a=>a!=='--local');
const {store,close}=await openStore({local});
try{
  if(command==='migrate'){await migrate(store.db);console.log('Newsletter schema is ready.');}
  else if(command==='import'){
    const entries=JSON.parse(await readFile(arg,'utf8'));
    if(!Array.isArray(entries)||entries.length>10000)throw new Error('Expected an array of at most 10,000 subscribers');
    // Validate the complete import before writing any rows.
    for(const row of entries){
      if(typeof row.email!=='string'||row.email.length>254||!/^\S+@\S+\.\S+$/.test(row.email)||!row.evidence||!Number.isFinite(Date.parse(row.subscribedAt)))throw new Error('Every row requires a valid email, signup date and evidence');
    }
    let imported=0;
    for(const row of entries)if(await store.subscribe({email:row.email.toLowerCase().trim(),source:row.source||'legacy_import',
      subscribedAt:row.subscribedAt,consentAt:null,consentVersion:'legacy-telegram-record',evidence:row.evidence,imported:true,notify:false}))imported++;
    console.log(JSON.stringify({imported,alreadyPresent:entries.length-imported}));
  }else if(command==='status')console.log(JSON.stringify(await store.stats(),null,2));
  else if(command==='collect'){
    const result=await collectStories();await store.saveStories(result.stories);
    console.log(JSON.stringify({saved:result.stories.length,failedSources:result.failed}));
  }else if(command==='draft'){
    const result=await prepareEdition(store,{manual:true,instrument:arg || 'drums'});console.log(JSON.stringify({id:result.id,stories:result.stories?.length,skipped:result.skipped}));
  }else if(command==='preview'||command==='review-link'){
    const campaign=await store.campaign(arg);if(!campaign)throw new Error('Edition not found');
    await mkdir('.newsletter',{recursive:true,mode:0o700});
    const file=`.newsletter/${campaign.id}.${command==='preview'?'html':'review-url.txt'}`;
    await writeFile(file,command==='preview'?renderEdition(campaign).html:reviewUrl(campaign),{mode:0o600});console.log(`Saved ${file}`);
  }else if(command==='notify')console.log(JSON.stringify({sent:await flushNotifications(store)}));
  else if(command==='send')console.log(JSON.stringify(await sendPending(store)));
  else if(command==='test-email'){
    const missing=sendingReady().missing.filter(name=>name!=='NEWSLETTER_SEND_ENABLED=true');
    if(missing.length||!process.env.NEWSLETTER_TEST_EMAIL)throw new Error('Configure sender, webhook, signing secret and NEWSLETTER_TEST_EMAIL first');
    const campaign=await store.campaign(arg);if(!campaign)throw new Error('Edition not found');
    const [subscriber]=await store.query('SELECT * FROM metalforge_newsletter.newsletter_subscribers WHERE email=$1 AND instrument=$2 AND status=$3',[process.env.NEWSLETTER_TEST_EMAIL.toLowerCase(),campaign.instrument,'active']);
    if(!subscriber)throw new Error('Test address must be in the database so unsubscribe can be verified');
    const payload=deliveryPayload({...campaign,subject:`[TEST] ${campaign.subject}`},subscriber);
    const key=createHash('sha256').update(`${campaign.id}:${campaign.version}:${subscriber.id}`).digest('hex');
    const result=await sendEmail(payload,`test-${key}`);console.log(JSON.stringify(result));
  }else throw new Error('Commands: migrate, import <private.json>, status, collect, draft [drums|guitar], preview <id>, review-link <id>, notify, test-email <id>, send. Add --local for the private local Postgres database.');
}finally{await close();}
