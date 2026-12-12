import { edition } from '../../lib/newsletter/editions.js';
import { getStore, approveEdition } from '../../lib/newsletter/service.js';
import { authorizeReview, reviewUrl, escapeHtml as e, privateHeaders } from '../../lib/newsletter/security.js';
import { renderEdition } from '../../lib/newsletter/render.js';
import { sendingReady } from '../../lib/newsletter/providers.js';

export function createReviewHandler(storeFactory = getStore) {
  return async(req,res)=>{
    privateHeaders(res);
    if(!['GET','POST'].includes(req.method))return res.status(405).end();
    try {
      if(!authorizeReview(req.query||{}))return res.status(403).send('This private review link is invalid or expired. Request a fresh link.');
      const store=await storeFactory(); const campaign=await store.campaign(req.query.id);
      if(!campaign)return res.status(404).send('Edition not found.');
      if(campaign.version!==Number(req.query.version))return res.status(409).send('This draft has changed. Use the latest review link.');
      if(req.method==='POST'){
        if(campaign.status!=='draft')return res.status(409).send('This edition is already approved or closed.');
        const body=typeof req.body==='string'?Object.fromEntries(new URLSearchParams(req.body)):req.body||{};
        if(body.action==='approve'){
          if(body.confirm!=='yes')return res.status(400).send('Confirm the edition is ready to send.');
          const approved=await approveEdition(store,campaign);
          if(!approved)return res.status(409).send('Edition changed or already approved.');
          return res.status(200).send('Edition approved and queued. The scheduled worker will send it and record each delivery.');
        }
        if(body.action!=='save')return res.status(400).send('Unknown action.');
        const subject=String(body.subject||'').trim().slice(0,150);
        const intro=String(body.intro||'').trim().slice(0,2000);
        const stories=campaign.stories.filter((_,i)=>body[`keep_${i}`]==='yes').map(s=>{
          const i=campaign.stories.indexOf(s);
          return {...s,note:String(body[`note_${i}`]||'').trim().slice(0,600)};
        });
        if(!subject||!intro||!stories.length)return res.status(400).send('A subject, introduction and at least one story are required.');
        const updated=await store.editDraft(campaign.id,campaign.version,subject,intro,stories);
        if(!updated)return res.status(409).send('Draft changed. Reload the latest version.');
        res.setHeader('Location',reviewUrl(updated));return res.status(303).end();
      }
      const readiness=sendingReady();
      const list=edition(campaign.instrument);
      const count=await store.activeCount(campaign.instrument);
      const editor=campaign.status==='draft'?`<form method="post"><input type="hidden" name="action" value="save"><label>Subject<input name="subject" maxlength="150" value="${e(campaign.subject)}" required></label><label>Introduction<textarea name="intro" maxlength="2000" required>${e(campaign.intro)}</textarea></label>${campaign.stories.map((s,i)=>`<fieldset><label><input type="checkbox" name="keep_${i}" value="yes" checked> ${e(s.title)}</label><p>${e(s.source)} · <a href="${e(s.url)}" target="_blank" rel="noreferrer">Read source</a></p><label>Your editorial note<textarea name="note_${i}" maxlength="600">${e(s.note||'')}</textarea></label></fieldset>`).join('')}<button>Save draft and refresh preview</button></form><form method="post"><input type="hidden" name="action" value="approve"><p>Approval queues the saved version below for ${count} active ${list.topic} subscribers. Save any edits first.</p><label><input type="checkbox" name="confirm" value="yes" required> I reviewed the saved edition and want to send it.</label><button ${readiness.ready && count?'':'disabled'}>Approve saved edition for sending</button></form>`:'';
      res.setHeader('Content-Type','text/html; charset=utf-8');
      const preview=renderEdition(campaign).html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1];
      return res.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Review ${list.name}</title><style>body{font:16px system-ui;background:#111;color:#eee;max-width:760px;margin:30px auto;padding:20px}input:not([type=checkbox]),textarea{display:block;width:100%;box-sizing:border-box;padding:12px;margin:10px 0 24px;background:#222;color:white;border:1px solid #555}textarea{min-height:100px}fieldset{margin:16px 0}form{margin-bottom:35px}button{display:block;margin-top:16px;padding:14px;background:#ef4444;color:white;border:0;font-weight:bold}button:disabled{opacity:.4}a{color:#fbbf24}</style></head><body><h1>${list.name} — edition review</h1><p>Status: ${e(campaign.status)} · Version ${campaign.version} · ${count} active subscribers</p>${readiness.ready?'':`<p>Sending is disabled until setup is complete: ${e(readiness.missing.join(', '))}</p>`}${count || campaign.status!=='draft' ? '' : `<p>Approval is disabled because ${list.name} has no active subscribers yet. You can edit now and refresh this page after someone subscribes.</p>`}${editor}<h2>Saved email preview</h2>${preview}</body></html>`);
    }catch(error){
      if (error.message==='There are no active subscribers') return res.status(409).send('This newsletter has no active subscribers yet.');
      return res.status(503).send(error.message.startsWith('Sending is not configured:')?error.message:'Newsletter review is temporarily unavailable.');}
  };
}
export default createReviewHandler();
