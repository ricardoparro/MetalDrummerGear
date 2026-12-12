import { edition } from './editions.js';
import { escapeHtml as e, origin, token } from './security.js';

export function renderEdition(campaign, unsubscribeUrl = null) {
  const list = edition(campaign.instrument);
  const title = e(campaign.subject);
  const blocks = campaign.stories.map(story => `<tr><td style="padding:20px 0;border-bottom:1px solid #333"><p style="color:#a3a3a3;font-size:12px;margin:0 0 8px">${e(story.source)} · ${e(new Date(story.publishedAt).toISOString().slice(0,10))}</p><h2 style="font-size:20px;line-height:1.4;margin:0 0 10px"><a style="color:#fafafa" href="${e(story.url)}">${e(story.title)}</a></h2>${story.note?`<p style="line-height:1.6">${e(story.note)}</p>`:''}<a href="${e(story.url)}" style="color:#fbbf24">Read the story →</a></td></tr>`).join('');
  const footer = unsubscribeUrl ? `<a style="color:#aaa" href="${e(unsubscribeUrl)}">Unsubscribe from ${list.name}</a>` : 'Preview · unsubscribe link is added to each subscriber’s email';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head><body style="margin:0;background:#111;color:#eee;font-family:Arial,sans-serif"><table role="presentation" style="max-width:620px;width:100%;margin:auto;padding:28px 24px"><tr><td><p style="color:#ef4444;font-size:14px;letter-spacing:3px">METALFORGE / ${list.name.toUpperCase()}</p><h1 style="font-size:32px;line-height:1.2">${title}</h1><p style="line-height:1.7;white-space:pre-line">${e(campaign.intro)}</p></td></tr>${blocks}<tr><td style="padding:24px 0"><h2 style="font-size:19px">Find your next setup</h2><p>${list.explore}</p><a style="color:#fbbf24" href="https://metalforge.io${list.path}?utm_source=newsletter&amp;utm_medium=email">Explore MetalForge →</a></td></tr><tr><td style="padding-top:24px;color:#aaa;font-size:12px;line-height:1.6">You signed up for ${list.topic} and gear updates.<br>MetalForge · ${e(process.env.NEWSLETTER_POSTAL_ADDRESS || 'Sender address required before sending')}<br>${footer}</td></tr></table></body></html>`;
  const text = `${campaign.subject}\n\n${campaign.intro}\n\n${campaign.stories.map(s=>`${s.title}\n${s.source} · ${new Date(s.publishedAt).toISOString().slice(0,10)}\n${s.note ? s.note+'\n':''}${s.url}`).join('\n\n')}\n\nExplore MetalForge: https://metalforge.io${list.path}\n\nMetalForge · ${process.env.NEWSLETTER_POSTAL_ADDRESS || 'Sender address required before sending'}\n${unsubscribeUrl ? 'Unsubscribe: '+unsubscribeUrl : 'Preview only'}`;
  return { html, text };
}
export function deliveryPayload(campaign, subscriber) {
  if (campaign.instrument !== subscriber.instrument) throw new Error('Newsletter audience mismatch');
  const unsubscribeUrl = `${origin()}/api/newsletter/unsubscribe?id=${subscriber.id}&token=${token('unsubscribe', subscriber.id)}`;
  return {
    from: process.env.NEWSLETTER_FROM,
    reply_to: process.env.NEWSLETTER_REPLY_TO,
    to: [subscriber.email], subject: campaign.subject,
    ...renderEdition(campaign, unsubscribeUrl),
    headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    tags: [{ name: 'newsletter', value: 'metalforge' }, { name: 'campaign', value: campaign.id }, { name: 'instrument', value: campaign.instrument || 'drums' }],
  };
}
