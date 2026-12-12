-- Apply before deploying the edition-aware worker. Existing IDs and links stay valid.
ALTER TABLE metalforge_newsletter.newsletter_subscribers
  ADD COLUMN IF NOT EXISTS instrument text NOT NULL DEFAULT 'drums' CHECK (instrument IN ('drums','guitar'));
CREATE UNIQUE INDEX IF NOT EXISTS newsletter_email_instrument
  ON metalforge_newsletter.newsletter_subscribers(email,instrument);
ALTER TABLE metalforge_newsletter.newsletter_campaigns
  ADD COLUMN IF NOT EXISTS instrument text NOT NULL DEFAULT 'drums' CHECK (instrument IN ('drums','guitar'));
ALTER TABLE metalforge_newsletter.newsletter_stories
  ADD COLUMN IF NOT EXISTS instruments text[] NOT NULL DEFAULT ARRAY['drums']::text[];
