-- Only after the new worker is live. Keep the composite unique index from 002.
ALTER TABLE metalforge_newsletter.newsletter_subscribers
  DROP CONSTRAINT IF EXISTS newsletter_subscribers_email_key;
