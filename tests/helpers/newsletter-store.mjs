import { openStore } from '../../scripts/newsletter/database.mjs';
export async function createTestStore() { return openStore({memory:true}); }
export async function resetStore(store) {
  await store.query('TRUNCATE newsletter_deliveries,newsletter_campaigns,newsletter_subscribers,newsletter_notifications,newsletter_rate_limits,newsletter_stories,newsletter_webhook_events,newsletter_jobs');
}
export function response() {
  return {code:200,headers:{},body:null,status(code){this.code=code;return this;},setHeader(k,v){this.headers[k]=v;return this;},json(body){this.body=body;return this;},send(body){this.body=body;return this;},end(){return this;}};
}
