// Signup persists the subscriber and Telegram outbox atomically before reporting success.
import { edition, instruments } from '../../lib/newsletter/editions.js';
import { getStore as defaultGetStore, flushNotifications } from '../../lib/newsletter/service.js';

// Common disposable email domains to reject
const DISPOSABLE_DOMAINS = new Set([
  'tempmail.com', 'throwaway.email', 'guerrillamail.com', 'mailinator.com',
  'temp-mail.org', '10minutemail.com', 'fakeinbox.com', 'trashmail.com',
  'yopmail.com', 'tempail.com', 'getnada.com', 'mohmal.com', 'discard.email',
  'maildrop.cc', 'sharklasers.com', 'spam4.me', 'dispostable.com'
]);

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Check if email is from disposable domain
function isDisposableEmail(email) {
  const domain = email.toLowerCase().split('@')[1];
  return DISPOSABLE_DOMAINS.has(domain);
}

// Get client IP from request headers
function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
         req.headers['x-real-ip'] ||
         'unknown';
}

export function createNewsletterHandler({ getStore = defaultGetStore, notify } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      return res.status(200)
        .setHeader('Access-Control-Allow-Origin', '*')
        .setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
        .setHeader('Access-Control-Allow-Headers', 'Content-Type')
        .end();
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Set CORS headers
    Object.entries(corsHeaders).forEach(([key, value]) => {
      res.setHeader(key, value);
    });

    try {
      const { email, gdprConsent, source: requestedSource, instrument = 'drums' } = req.body || {};
      if (!instruments.includes(instrument)) return res.status(400).json({ error: 'Select a newsletter.' });
      const list = edition(instrument);
      const source = ['quiz', 'homepage', 'guitar_directory', 'guitar_profile'].includes(requestedSource) ? requestedSource : 'footer_cta';

      // Validate required fields
      if (typeof email !== 'string' || !email.trim()) {
        return res.status(400).json({ error: 'Email is required' });
      }

      if (gdprConsent !== true) {
        return res.status(400).json({ error: 'GDPR consent is required' });
      }

      // Normalize email
      const normalizedEmail = email.toLowerCase().trim();

      // Validate email format
      if (normalizedEmail.length > 254 || !isValidEmail(normalizedEmail)) {
        return res.status(400).json({ error: 'Please enter a valid email address' });
      }

      // Check for disposable email
      if (isDisposableEmail(normalizedEmail)) {
        return res.status(400).json({ error: 'Disposable email addresses are not allowed' });
      }

      // Rate limiting check
      const clientIP = getClientIP(req);

      let store;
      try { store = await getStore(); } catch { /* Missing configuration fails closed. */ }
      if (!store) return res.status(503).json({ error: 'Signups are temporarily unavailable. Please try again later.' });
      if (!(await store.allowSignup(clientIP))) return res.status(429).json({ error: 'Too many subscription attempts. Please try again later.' });
      const subscription = await store.subscribe({ email: normalizedEmail, source, instrument });
      if (!subscription) return res.status(409).json({ error: 'This address is already registered or cannot be added to this list. Contact privacy@metalforge.io for help.' });
      // Persistence already succeeded. Notification failure stays queued and must not hide success.
      let notified = false;
      try { notified = (await flushNotifications(store, notify, 1)) > 0; } catch { console.warn('[Newsletter] Notification remains queued'); }
      return res.status(200).json({
        success: true,
        message: `You're on the list. Look out for ${list.name}, our ${list.topic} roundup.`,
        instrument,
        notified,
      });

    } catch (error) {
      console.error('[Newsletter] Subscription could not be saved');
      return res.status(500).json({
        error: 'Something went wrong. Please try again later.'
      });
    }
  };
}

export default createNewsletterHandler();
