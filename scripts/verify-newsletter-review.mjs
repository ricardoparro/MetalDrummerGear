// Real HTTP handlers + local PostgreSQL + Chromium. No provider calls or live recipients.
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
import { createTestStore } from '../tests/helpers/newsletter-store.mjs';
import { createReviewHandler } from '../api/newsletter/review.js';
import { createUnsubscribeHandler } from '../api/newsletter/unsubscribe.js';
import { reviewUrl } from '../lib/newsletter/security.js';
import { sendPending } from '../lib/newsletter/service.js';

Object.assign(process.env, {
  NEWSLETTER_TOKEN_SECRET:'browser-test-signing-key-at-least-32-chars',
  RESEND_API_KEY:'test-only', RESEND_WEBHOOK_SECRET:'test-only',
  NEWSLETTER_FROM:'MetalForge <newsletter@example.com>', NEWSLETTER_REPLY_TO:'owner@example.com',
  NEWSLETTER_POSTAL_ADDRESS:'Test address', NEWSLETTER_SEND_ENABLED:'true',
});
const {store,close}=await createTestStore();
await store.subscribe({email:'browser-test@example.com',source:'test',notify:false});
const campaign=await store.createDraft({periodKey:'browser-test',subject:'Behind the Kit — browser test',intro:'A selection from the metal drumming world.',stories:[
  {title:'A drummer shares their latest setup',url:'https://blabbermouth.net/',source:'Blabbermouth',publishedAt:'2026-11-27T12:00:00Z',note:'A sample story for browser verification.'},
]});
const review=createReviewHandler(async()=>store);
const unsubscribe=createUnsubscribeHandler(async()=>store);
const server=createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://127.0.0.1');req.query=Object.fromEntries(url.searchParams);
    res.status=code=>{res.statusCode=code;return res;};
    res.send=body=>res.end(body);res.json=body=>res.end(JSON.stringify(body));
    let body='';for await(const part of req)body+=part;req.body=body;
    if(url.pathname==='/api/newsletter/review')return await review(req,res);
    if(url.pathname==='/api/newsletter/unsubscribe')return await unsubscribe(req,res);
    res.status(404).end();
  }catch(error){res.statusCode=500;res.end(error.message);}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin=`http://127.0.0.1:${server.address().port}`;process.env.NEWSLETTER_BASE_URL=origin;
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL});
try {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(reviewUrl(campaign));
  await expect(page.getByRole('heading',{name:'Behind the Kit — edition review'})).toBeVisible();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Review must fit mobile');
  await page.getByLabel('Subject',{exact:true}).fill('Behind the Kit — edited and reviewed');
  await page.getByLabel('Your editorial note').fill('My pick for this edition.');
  await page.getByRole('button',{name:'Save draft and refresh preview'}).click();
  await expect(page.getByRole('heading',{name:'Behind the Kit — edited and reviewed',exact:true})).toBeVisible();
  await page.screenshot({path:'/tmp/metalforge-newsletter-review-mobile.png',fullPage:true});
  assert.equal((await store.campaign(campaign.id)).status,'draft');
  await page.getByLabel('I reviewed the saved edition and want to send it.').check();
  await page.getByRole('button',{name:'Approve saved edition for sending'}).click();
  await expect(page.getByText('Edition approved and queued.',{exact:false})).toBeVisible();
  const [delivery]=await store.query('SELECT * FROM metalforge_newsletter.newsletter_deliveries');
  const unsubscribeUrl=delivery.payload.headers['List-Unsubscribe'].slice(1,-1);
  await page.goto(unsubscribeUrl);
  assert.equal((await store.activeSubscribers()).length,1);
  await page.getByRole('button',{name:'Unsubscribe',exact:true}).click();
  await expect(page.getByRole('heading',{name:'You have left the list'})).toBeVisible();
  assert.equal((await store.activeSubscribers()).length,0);
  await sendPending(store,()=>assert.fail('Unsubscribed recipient must not receive mail'),{delay:0});
  assert.equal((await store.query('SELECT status FROM metalforge_newsletter.newsletter_deliveries'))[0].status,'suppressed');
  assert.deepEqual(errors,[]);
  console.log('PASS: mobile private review, saved edits, explicit approval, email unsubscribe, and database suppression; no external sends.');
} finally {
  await browser.close();await close();await new Promise(resolve=>server.close(resolve));
}
