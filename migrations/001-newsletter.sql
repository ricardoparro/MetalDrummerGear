CREATE SCHEMA IF NOT EXISTS metalforge_newsletter;
REVOKE ALL ON SCHEMA metalforge_newsletter FROM PUBLIC;
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_subscribers (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (email = lower(trim(email))),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','unsubscribed','bounced','complained')),
  subscribed_at timestamptz NOT NULL,
  consent_at timestamptz,
  consent_version text NOT NULL,
  source text NOT NULL,
  evidence text,
  imported_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_rate_limits (
  key text PRIMARY KEY, attempts integer NOT NULL, expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_notifications (
  id uuid PRIMARY KEY, payload jsonb NOT NULL, status text NOT NULL DEFAULT 'pending',
  attempts integer NOT NULL DEFAULT 0, lease_until timestamptz, sent_at timestamptz,
  last_error text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_stories (
  url text PRIMARY KEY, title text NOT NULL, source text NOT NULL,
  published_at timestamptz NOT NULL, collected_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_campaigns (
  id uuid PRIMARY KEY, period_key text NOT NULL UNIQUE,
  subject text NOT NULL, intro text NOT NULL, stories jsonb NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','approved','sent','cancelled')),
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(), approved_at timestamptz, completed_at timestamptz
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_deliveries (
  id uuid PRIMARY KEY, campaign_id uuid NOT NULL REFERENCES metalforge_newsletter.newsletter_campaigns(id),
  subscriber_id uuid NOT NULL REFERENCES metalforge_newsletter.newsletter_subscribers(id),
  payload jsonb NOT NULL, status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','sending','sent','failed','uncertain','suppressed')),
  attempts integer NOT NULL DEFAULT 0, first_attempt_at timestamptz, lease_until timestamptz,
  provider_id text UNIQUE, sent_at timestamptz, delivered_at timestamptz, clicked_at timestamptz,
  last_error text, UNIQUE(campaign_id, subscriber_id)
);
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_webhook_events (
  id text PRIMARY KEY, type text NOT NULL, provider_id text, received_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE metalforge_newsletter.newsletter_webhook_events ADD COLUMN IF NOT EXISTS provider_id text;
CREATE TABLE IF NOT EXISTS metalforge_newsletter.newsletter_jobs (
  key text PRIMARY KEY, lease_until timestamptz NOT NULL, completed_at timestamptz
);
CREATE INDEX IF NOT EXISTS newsletter_notification_queue ON metalforge_newsletter.newsletter_notifications(status, lease_until);
CREATE INDEX IF NOT EXISTS newsletter_delivery_queue ON metalforge_newsletter.newsletter_deliveries(status, lease_until);
CREATE INDEX IF NOT EXISTS newsletter_story_date ON metalforge_newsletter.newsletter_stories(published_at);
CREATE INDEX IF NOT EXISTS newsletter_webhook_provider ON metalforge_newsletter.newsletter_webhook_events(provider_id);
