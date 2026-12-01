import { Webhook } from 'svix';
import { getStore } from '../../lib/newsletter/service.js';

export const config={api:{bodyParser:false}};
export function createWebhookHandler(storeFactory=getStore){
  return async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    if(req.method!=='POST')return res.status(405).end();
    if(!process.env.RESEND_WEBHOOK_SECRET)return res.status(503).end();
    let event;const eventId=req.headers['svix-id'];
    try{
      let raw='';for await(const part of req){raw+=part;if(Buffer.byteLength(raw)>256000)return res.status(413).end();}
      new Webhook(process.env.RESEND_WEBHOOK_SECRET).verify(raw,{
        'svix-id':eventId,'svix-timestamp':req.headers['svix-timestamp'],'svix-signature':req.headers['svix-signature'],
      });
      event=JSON.parse(raw);
      if(typeof event?.type!=='string'||!event.data)throw new Error('Invalid event');
    }catch{return res.status(400).json({error:'Invalid webhook signature'});}
    // Resend account webhooks also receive events from the owner's other apps.
    // Only our tagged messages may change newsletter subscribers or metrics.
    if(event.data.tags?.newsletter!=='metalforge'||!['email.delivered','email.clicked','email.bounced','email.complained'].includes(event.type))
      return res.status(200).json({received:true,ignored:true});
    try{
      const store=await storeFactory();
      const suppression={'email.bounced':'bounced','email.complained':'complained'}[event.type]||null;
      const emails=Array.isArray(event.data?.to)?event.data.to.filter(e=>typeof e==='string').map(e=>e.toLowerCase()):[];
      // Event insertion and state changes are one transaction, so replay is harmless.
      await store.query(`WITH received AS (INSERT INTO metalforge_newsletter.newsletter_webhook_events(id,type,provider_id) VALUES($1,$2,$5)
        ON CONFLICT(id) DO NOTHING RETURNING id), suppressed AS (
        UPDATE metalforge_newsletter.newsletter_subscribers SET status=$3,updated_at=now()
        WHERE email=ANY($4::text[]) AND $3::text IS NOT NULL AND EXISTS(SELECT 1 FROM received)
      ) UPDATE metalforge_newsletter.newsletter_deliveries SET
        delivered_at=CASE WHEN $2='email.delivered' THEN coalesce(delivered_at,now()) ELSE delivered_at END,
        clicked_at=CASE WHEN $2='email.clicked' THEN coalesce(clicked_at,now()) ELSE clicked_at END
        WHERE provider_id=$5 AND EXISTS(SELECT 1 FROM received)`,[eventId,event.type,suppression,emails,event.data?.email_id||null]);
      return res.status(200).json({received:true});
    }catch{return res.status(503).json({error:'Webhook persistence failed; retry'});}
  };
}
export default createWebhookHandler();
