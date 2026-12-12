-- Separate from the private mailing lists. No foreign keys to readers.
CREATE SCHEMA IF NOT EXISTS metalforge_tools;
REVOKE ALL ON SCHEMA metalforge_tools FROM PUBLIC;
CREATE TABLE IF NOT EXISTS metalforge_tools.votes (
  poll text NOT NULL,
  voter text NOT NULL,
  choice text NOT NULL CHECK (choice IN ('drummer1', 'drummer2')),
  PRIMARY KEY (poll, voter)
);
CREATE TABLE IF NOT EXISTS metalforge_tools.rankings (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9]{6,12}$'),
  ranking jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now()+interval '30 days'
);
CREATE INDEX IF NOT EXISTS ranking_expiry ON metalforge_tools.rankings (expires_at);
GRANT USAGE ON SCHEMA metalforge_tools TO metalforge_newsletter_app;
GRANT SELECT, INSERT ON metalforge_tools.votes, metalforge_tools.rankings TO metalforge_newsletter_app;
GRANT DELETE ON metalforge_tools.rankings TO metalforge_newsletter_app;
ALTER TABLE metalforge_tools.rankings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS read_rankings ON metalforge_tools.rankings;
CREATE POLICY read_rankings ON metalforge_tools.rankings FOR SELECT TO metalforge_newsletter_app USING (true);
DROP POLICY IF EXISTS save_rankings ON metalforge_tools.rankings;
CREATE POLICY save_rankings ON metalforge_tools.rankings FOR INSERT TO metalforge_newsletter_app WITH CHECK (true);
DROP POLICY IF EXISTS expire_rankings ON metalforge_tools.rankings;
CREATE POLICY expire_rankings ON metalforge_tools.rankings FOR DELETE TO metalforge_newsletter_app USING (expires_at<=now());
