import { edition } from '../../lib/newsletter/editions.js';
import { getStore } from '../../lib/newsletter/service.js';
import { validToken, privateHeaders } from '../../lib/newsletter/security.js';

export function createUnsubscribeHandler(storeFactory = getStore) {
  return async (req,res) => {
    privateHeaders(res);
    if (!['GET','POST'].includes(req.method)) return res.status(405).end();
    try {
      const {id,token} = req.query || {};
      if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id) || !validToken('unsubscribe',id,token)) return res.status(403).send('Invalid unsubscribe link.');
      const store=await storeFactory();
      const subscriber=await store.subscriber(id);
      if(!subscriber)return res.status(404).send('Subscription not found.');
      const list=edition(subscriber.instrument);
      if(req.method==='POST') {
        await store.unsubscribe(id);
        res.setHeader('Content-Type','text/html; charset=utf-8');
        return res.status(200).send(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Unsubscribed — MetalForge</title><main><h1>You have left the list</h1><p>You will receive no further ${list.name} emails. Your other newsletter preferences are unchanged.</p><a href="https://metalforge.io">Back to MetalForge</a></main></html>`);
      }
      // Email scanners may visit GET links. Only an explicit POST unsubscribes.
      res.setHeader('Content-Type','text/html; charset=utf-8');
      return res.status(200).send(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Unsubscribe — MetalForge</title><main><h1>Unsubscribe from ${list.name}?</h1><form method="post"><button type="submit">Unsubscribe</button></form></main></html>`);
    } catch { return res.status(503).send('Please try again shortly, or contact privacy@metalforge.io.'); }
  };
}
export default createUnsubscribeHandler();
