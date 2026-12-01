import { createHmac, timingSafeEqual } from 'node:crypto';

export function equalSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const x = Buffer.from(a); const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function token(purpose, value, secret = process.env.NEWSLETTER_TOKEN_SECRET) {
  if (!secret || secret.length < 32) throw new Error('NEWSLETTER_TOKEN_SECRET must contain at least 32 characters');
  return createHmac('sha256', secret).update(`${purpose}:${value}`).digest('base64url');
}
export function validToken(purpose, value, supplied, secret) {
  return equalSecret(token(purpose, value, secret), supplied);
}
export function origin() {
  const url = new URL(process.env.NEWSLETTER_BASE_URL || 'https://metalforge.io');
  if (url.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && ['localhost', '127.0.0.1'].includes(url.hostname))) {
    throw new Error('Newsletter base URL must use HTTPS');
  }
  return url.origin;
}
export function reviewUrl(campaign) {
  const expires = Math.floor(Date.now() / 1000) + 7 * 86400;
  const value = `${campaign.id}:${campaign.version}:${expires}`;
  return `${origin()}/api/newsletter/review?id=${campaign.id}&version=${campaign.version}&expires=${expires}&token=${token('review', value)}`;
}
export function authorizeReview(query) {
  const { id, version, expires } = query;
  return typeof id === 'string' && /^[0-9a-f-]{36}$/.test(id) && /^\d+$/.test(String(version)) &&
    Number(expires) > Date.now() / 1000 && Number(expires) < Date.now() / 1000 + 8 * 86400 &&
    validToken('review', `${id}:${version}:${expires}`, query.token);
}
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function privateHeaders(res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
}
