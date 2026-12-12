import { edition } from './editions.js';
import { escapeHtml, reviewUrl } from './security.js';

export function sendingReady() {
  const required = ['RESEND_API_KEY','RESEND_WEBHOOK_SECRET','NEWSLETTER_FROM','NEWSLETTER_REPLY_TO','NEWSLETTER_POSTAL_ADDRESS','NEWSLETTER_TOKEN_SECRET'];
  const missing = required.filter(name => !process.env[name]);
  if (process.env.NEWSLETTER_TOKEN_SECRET && process.env.NEWSLETTER_TOKEN_SECRET.length < 32) missing.push('NEWSLETTER_TOKEN_SECRET (at least 32 characters)');
  if (process.env.NEWSLETTER_SEND_ENABLED !== 'true') missing.push('NEWSLETTER_SEND_ENABLED=true');
  return { ready: !missing.length, missing };
}
export async function notifyTelegram(payload, store, fetcher = fetch) {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return false;
  let text;
  if (payload.kind === 'signup') {
    const list = edition(payload.instrument);
    text = `${list.icon} <b>${list.name} · New ${list.topic} subscriber saved</b>\n<code>${escapeHtml(payload.email)}</code>\n${escapeHtml(payload.subscribedAt)} · ${escapeHtml(payload.source)}`;
  } else {
    const campaign = await store.campaign(payload.campaignId);
    if (!campaign || campaign.status !== 'draft') return true;
    const count = await store.activeCount(campaign.instrument);
    const list = edition(campaign.instrument);
    text = `${list.icon} <b>${list.name} · Ready for review</b>\n${escapeHtml(campaign.subject)}\n${campaign.stories.length} stories · ${count} active subscribers\n\n<a href="${escapeHtml(reviewUrl(campaign))}">Review and edit this edition</a>\n${count ? 'Nothing is sent until you approve the edition.' : 'You can edit now. Approval opens when the first reader subscribes.'}`;
  }
  try {
    const response = await fetcher(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method:'POST', signal:AbortSignal.timeout(8000), headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text,parse_mode:'HTML',disable_web_page_preview:true}),
    });
    const result = await response.json();
    return response.ok && result.ok === true;
  } catch { return false; }
}
export async function sendEmail(payload, deliveryId, fetcher = fetch) {
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method:'POST', signal:AbortSignal.timeout(15000),
      headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`metalforge/${deliveryId}`},
      body:JSON.stringify(payload),
    });
    const result = await response.json().catch(()=>({}));
    if (response.ok && result.id) return {providerId:result.id};
    return {retry:response.status === 429 || response.status >= 500 || response.status === 409 || response.ok, error:`Email provider HTTP ${response.status}`};
  } catch { return {retry:true,error:'Email outcome unknown; retry with identical idempotency key'}; }
}
