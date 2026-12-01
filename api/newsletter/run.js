import { getStore, tick } from '../../lib/newsletter/service.js';
import { equalSecret } from '../../lib/newsletter/security.js';

export const maxDuration=60;
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(!['GET','POST'].includes(req.method))return res.status(405).end();
  if(!equalSecret(req.headers.authorization,process.env.CRON_SECRET?`Bearer ${process.env.CRON_SECRET}`:null))return res.status(401).json({error:'Unauthorized'});
  try{return res.status(200).json(await tick(await getStore()));}
  catch{console.error('[Newsletter] Scheduled run failed');return res.status(503).json({error:'Newsletter run failed; check configuration and database'});}
}
