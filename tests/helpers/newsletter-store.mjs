import { openStore } from '../../scripts/newsletter/database.mjs';
export async function createTestStore() { return openStore({memory:true}); }
export async function resetStore(store) {
  await store.query('TRUNCATE metalforge_newsletter.newsletter_deliveries,metalforge_newsletter.newsletter_campaigns,metalforge_newsletter.newsletter_subscribers,metalforge_newsletter.newsletter_notifications,metalforge_newsletter.newsletter_rate_limits,metalforge_newsletter.newsletter_stories,metalforge_newsletter.newsletter_webhook_events,metalforge_newsletter.newsletter_jobs');
}
export function response() {
  return {code:200,headers:{},body:null,status(code){this.code=code;return this;},setHeader(k,v){this.headers[k]=v;return this;},json(body){this.body=body;return this;},send(body){this.body=body;return this;},end(){return this;}};
}
