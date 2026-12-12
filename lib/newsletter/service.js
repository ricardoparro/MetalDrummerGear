import { edition, instruments } from './editions.js';
import { randomUUID } from 'node:crypto';
import { getDatabase } from '../database.js';
import { NewsletterStore } from './store.js';
import { collectStories, selectStories, editionPeriod } from './content.js';
import { notifyTelegram, sendEmail, sendingReady } from './providers.js';
import { deliveryPayload } from './render.js';

export async function getStore() { return new NewsletterStore(await getDatabase()); }
export async function flushNotifications(store, notify = notifyTelegram, max = 10, deadline = Infinity) {
  let sent = 0;
  for (let i=0;i<max;i++) {
    if (Date.now() >= deadline) break;
    const item = await store.claimNotification();
    if (!item) break;
    let success = false;
    try { success = await notify(item.payload, store); } catch { /* Keep in durable outbox. */ }
    await store.finishNotification(item.id, success);
    if (success) sent++;
  }
  return sent;
}
export async function prepareEdition(store, { now = new Date(), cadence = process.env.NEWSLETTER_CADENCE || 'monthly', manual = false, instrument = 'drums' } = {}) {
  const list = edition(instrument);
  const period = editionPeriod(now,cadence);
  // Manual drafts use a rolling window and distinct keys; scheduled drafts use calendar periods.
  const since = manual ? new Date(+now - (cadence==='monthly'?30:7)*86400000) : period.start;
  const until = manual ? now : period.end;
  const candidates = await store.recentStories(since,until,instrument);
  const stories = selectStories(candidates,instrument);
  if (stories.length < 3) return { skipped:`Not enough recent ${list.topic} stories (minimum 3)`, available:stories.length };
  const label = (manual ? now : since).toLocaleDateString('en-GB',{timeZone:'UTC',month:'long',year:'numeric',...(cadence==='weekly'?{day:'numeric'}:{})});
  return store.createDraft({
    periodKey: manual ? `manual-${now.toISOString().slice(0,10)}` : period.key,
    instrument, subject:`${list.name} — ${label}`, intro:list.intro,
    stories,
  });
}
export async function approveEdition(store, campaign) {
  const readiness = sendingReady();
  if (!readiness.ready) throw new Error(`Sending is not configured: ${readiness.missing.join(', ')}`);
  if (campaign.stories.length < 1) throw new Error('Select at least one story');
  const subscribers = await store.activeSubscribers(campaign.instrument);
  if (!subscribers.length) throw new Error('There are no active subscribers');
  const deliveries = subscribers.map(subscriber => ({ id:randomUUID(),subscriber_id:subscriber.id,payload:deliveryPayload(campaign,subscriber) }));
  return store.approve(campaign.id,campaign.version,deliveries);
}
export async function sendPending(store, sender = sendEmail, { max = 20, delay = 600, deadline = Infinity } = {}) {
  if (!sendingReady().ready) return { disabled:true, sent:0 };
  let sent=0;
  for(let i=0;i<max;i++) {
    if (Date.now() >= deadline) break;
    const delivery = await store.claimDelivery();
    if (!delivery) break;
    // Recheck immediately before the network operation; unsubscribe stays authoritative.
    const subscriber = await store.subscriber(delivery.subscriber_id);
    if (subscriber.status !== 'active') {
      await store.query("UPDATE metalforge_newsletter.newsletter_deliveries SET status='suppressed',lease_until=NULL WHERE id=$1",[delivery.id]);
      continue;
    }
    let result;
    try { result = await sender(delivery.payload,delivery.id); }
    catch { result = {retry:true,error:'Email outcome unknown; retry with identical idempotency key'}; }
    await store.finishDelivery(delivery.id,result);
    if(result.providerId) sent++;
    if (delay) await new Promise(resolve=>setTimeout(resolve,delay));
  }
  await store.completeCampaigns();
  return {sent};
}
export async function tick(store, { now=new Date(), collect=collectStories, notify=notifyTelegram, sender=sendEmail } = {}) {
  // Leave room for one final 15-second provider request inside the 60-second route.
  const deadline=Date.now()+40000;
  const day = now.toISOString().slice(0,10);
  let collection;
  if (await store.claimJob(`collect-${day}`)) {
    collection=await collect();
    await store.saveStories(collection.stories);
    if (!collection.failed.length) await store.finishJob(`collect-${day}`);
  }
  const editions = {};
  // Creation is idempotent for this cadence's calendar period. Catch-up happens after downtime.
  if (now.getUTCHours()>=9) {
    for (const instrument of instruments) {
      const result = await prepareEdition(store,{now,instrument});
      editions[instrument] = result.id ? { draftId:result.id, status:result.status } : { skipped:result.skipped, available:result.available };
    }
  }
  const notifications=await flushNotifications(store,notify,2,deadline);
  const deliveries=await sendPending(store,sender,{max:20,deadline});
  await store.query('DELETE FROM metalforge_newsletter.newsletter_rate_limits WHERE expires_at<now()');
  return {collection:collection?{stories:collection.stories.length,failed:collection.failed}:undefined,editions,notifications,...deliveries};
}
