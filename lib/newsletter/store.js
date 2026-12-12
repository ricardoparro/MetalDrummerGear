import { instrumentsFor } from './content.js';
import { randomUUID, createHash } from 'node:crypto';

export class NewsletterStore {
  constructor(db) { this.db = db; }
  query(text, values) { return this.db.query(text, values); }
  async allowSignup(ip) {
    const key = createHash('sha256').update(ip).digest('hex');
    const [row] = await this.query(`INSERT INTO metalforge_newsletter.newsletter_rate_limits(key, attempts, expires_at)
      VALUES($1,1,now()+interval '1 hour') ON CONFLICT(key) DO UPDATE SET
      attempts=CASE WHEN metalforge_newsletter.newsletter_rate_limits.expires_at < now() THEN 1 ELSE metalforge_newsletter.newsletter_rate_limits.attempts+1 END,
      expires_at=CASE WHEN metalforge_newsletter.newsletter_rate_limits.expires_at < now() THEN now()+interval '1 hour' ELSE metalforge_newsletter.newsletter_rate_limits.expires_at END
      RETURNING attempts`, [key]);
    return row.attempts <= 5;
  }
  async subscribe({ email, source, instrument = 'drums', subscribedAt = new Date().toISOString(), consentAt = subscribedAt,
    consentVersion = '2026-12-12', evidence = null, imported = false, notify = true }) {
    const id = randomUUID();
    const payload = { kind: 'signup', email, source, instrument, subscribedAt };
    const rows = await this.query(`WITH inserted AS (
      INSERT INTO metalforge_newsletter.newsletter_subscribers(id,email,subscribed_at,consent_at,consent_version,source,evidence,imported_at,instrument)
      SELECT $1,$2,$3,$4,$5,$6,$7,CASE WHEN $8 THEN now() ELSE NULL END,$12
      WHERE NOT EXISTS (SELECT 1 FROM metalforge_newsletter.newsletter_subscribers
        WHERE email=$2 AND status IN ('bounced','complained'))
      ON CONFLICT DO NOTHING RETURNING *
    ), notification AS (
      INSERT INTO metalforge_newsletter.newsletter_notifications(id,payload)
      SELECT $9,$10::jsonb FROM inserted WHERE $11 RETURNING id
    ) SELECT * FROM inserted`, [id,email,subscribedAt,consentAt,consentVersion,source,evidence,imported,randomUUID(),JSON.stringify(payload),notify,instrument]);
    return rows[0] || null;
  }
  async subscriber(id) { return (await this.query('SELECT * FROM metalforge_newsletter.newsletter_subscribers WHERE id=$1', [id]))[0]; }
  async unsubscribe(id) {
    await this.query(`UPDATE metalforge_newsletter.newsletter_subscribers SET status='unsubscribed',updated_at=now() WHERE id=$1 AND status='active'`, [id]);
  }
  async activeSubscribers(instrument = 'drums') {
    return this.query(`SELECT * FROM metalforge_newsletter.newsletter_subscribers
      WHERE status='active' AND instrument=$1 ORDER BY subscribed_at`, [instrument]);
  }
  async activeCount(instrument) {
    const [row] = await this.query(`SELECT count(*)::int AS count FROM metalforge_newsletter.newsletter_subscribers
      WHERE status='active' AND instrument=$1`, [instrument]);
    return row.count;
  }
  async claimNotification() {
    return (await this.query(`WITH picked AS (SELECT id FROM metalforge_newsletter.newsletter_notifications
      WHERE status='pending' AND (lease_until IS NULL OR lease_until<now()) ORDER BY created_at
      FOR UPDATE SKIP LOCKED LIMIT 1)
      UPDATE metalforge_newsletter.newsletter_notifications SET lease_until=now()+interval '2 minutes',attempts=attempts+1
      WHERE id IN (SELECT id FROM picked) RETURNING *`))[0];
  }
  async finishNotification(id, success) {
    await this.query(`UPDATE metalforge_newsletter.newsletter_notifications SET status=$2, sent_at=CASE WHEN $3 THEN now() ELSE NULL END,
      lease_until=CASE WHEN $3 THEN NULL ELSE now()+interval '15 minutes' END,
      last_error=CASE WHEN $3 THEN NULL ELSE 'Telegram delivery failed; queued for retry' END WHERE id=$1`, [id,success?'sent':'pending',success]);
  }
  async saveStories(stories) {
    for (const story of stories) {
      const topics = instrumentsFor(story);
      if (!topics.length) continue;
      await this.query(`INSERT INTO metalforge_newsletter.newsletter_stories AS saved(url,title,source,published_at,instruments)
        VALUES($1,$2,$3,$4,$5) ON CONFLICT(url) DO UPDATE SET title=EXCLUDED.title,instruments=EXCLUDED.instruments
        WHERE saved.instruments IS DISTINCT FROM EXCLUDED.instruments`,
      [story.url,story.title,story.source,story.publishedAt,topics]);
    }
  }
  async recentStories(since, until, instrument = 'drums') {
    return this.query(`SELECT url,title,source,published_at AS "publishedAt" FROM metalforge_newsletter.newsletter_stories
      WHERE published_at >= $1 AND published_at < $2 AND $3=ANY(instruments) ORDER BY published_at DESC,url LIMIT 80`, [since,until,instrument]);
  }
  async createDraft({ periodKey, subject, intro, stories, instrument = 'drums' }) {
    // Preserve all legacy drum keys. Guitar has an independent calendar.
    const key = instrument === 'drums' ? periodKey : `${instrument}-${periodKey}`;
    const [row] = await this.query(`WITH draft AS (
      INSERT INTO metalforge_newsletter.newsletter_campaigns(id,period_key,subject,intro,stories,instrument) VALUES($1,$2,$3,$4,$5::jsonb,$7)
      ON CONFLICT(period_key) DO NOTHING RETURNING *
    ), notice AS (
      INSERT INTO metalforge_newsletter.newsletter_notifications(id,payload) SELECT $6,jsonb_build_object('kind','draft','campaignId',id) FROM draft
    ) SELECT * FROM draft`, [randomUUID(),key,subject,intro,JSON.stringify(stories),randomUUID(),instrument]);
    return row || (await this.query('SELECT * FROM metalforge_newsletter.newsletter_campaigns WHERE period_key=$1 AND instrument=$2',[key,instrument]))[0];
  }
  async campaign(id) { return (await this.query('SELECT * FROM metalforge_newsletter.newsletter_campaigns WHERE id=$1', [id]))[0]; }
  async editDraft(id, version, subject, intro, stories) {
    return (await this.query(`UPDATE metalforge_newsletter.newsletter_campaigns SET subject=$3,intro=$4,stories=$5::jsonb,version=version+1
      WHERE id=$1 AND version=$2 AND status='draft' RETURNING *`, [id,version,subject,intro,JSON.stringify(stories)]))[0];
  }
  async approve(id, version, deliveries) {
    // A single statement freezes both the approved content and recipient queue.
    return (await this.query(`WITH approved AS (UPDATE metalforge_newsletter.newsletter_campaigns SET status='approved',approved_at=now()
      WHERE id=$1 AND version=$2 AND status='draft' RETURNING *), queued AS (
      INSERT INTO metalforge_newsletter.newsletter_deliveries(id,campaign_id,subscriber_id,payload)
      SELECT d.id,$1,d.subscriber_id,d.payload FROM jsonb_to_recordset($3::jsonb)
      AS d(id uuid,subscriber_id uuid,payload jsonb)
      JOIN metalforge_newsletter.newsletter_subscribers s ON s.id=d.subscriber_id
      JOIN approved a ON a.instrument=s.instrument
      WHERE s.status='active' AND d.payload->'to'->>0=s.email
      ON CONFLICT(campaign_id,subscriber_id) DO NOTHING
    ) SELECT * FROM approved`, [id,version,JSON.stringify(deliveries)]))[0];
  }
  async claimDelivery() {
    // Beyond Resend's 24h idempotency window an ambiguous attempt needs reconciliation.
    await this.query(`UPDATE metalforge_newsletter.newsletter_deliveries SET status='uncertain',last_error='Reconcile provider status before retrying'
      WHERE status IN ('pending','sending') AND first_attempt_at < now()-interval '23 hours'
      AND (lease_until IS NULL OR lease_until<now())`);
    await this.query(`UPDATE metalforge_newsletter.newsletter_deliveries d SET status='suppressed' FROM metalforge_newsletter.newsletter_subscribers s
      WHERE d.subscriber_id=s.id AND s.status<>'active' AND (d.status='pending'
      OR (d.status='sending' AND d.lease_until<now()))`);
    return (await this.query(`WITH picked AS (SELECT d.id FROM metalforge_newsletter.newsletter_deliveries d
      JOIN metalforge_newsletter.newsletter_subscribers s ON s.id=d.subscriber_id JOIN metalforge_newsletter.newsletter_campaigns c ON c.id=d.campaign_id
      WHERE d.status IN ('pending','sending') AND c.status='approved' AND s.status='active' AND s.instrument=c.instrument
      AND (d.lease_until IS NULL OR d.lease_until<now()) ORDER BY c.approved_at,d.id
      FOR UPDATE OF d SKIP LOCKED LIMIT 1)
      UPDATE metalforge_newsletter.newsletter_deliveries SET status='sending',lease_until=now()+interval '3 minutes',
      attempts=attempts+1,first_attempt_at=coalesce(first_attempt_at,now())
      WHERE id IN (SELECT id FROM picked) RETURNING *`))[0];
  }
  async finishDelivery(id, { providerId, retry = false, error = null }) {
    await this.query(`UPDATE metalforge_newsletter.newsletter_deliveries SET status=$2,provider_id=$3,
      sent_at=CASE WHEN $3::text IS NOT NULL THEN now() ELSE NULL END,
      delivered_at=coalesce(delivered_at,(SELECT min(received_at) FROM metalforge_newsletter.newsletter_webhook_events WHERE provider_id=$3 AND type='email.delivered')),
      clicked_at=coalesce(clicked_at,(SELECT min(received_at) FROM metalforge_newsletter.newsletter_webhook_events WHERE provider_id=$3 AND type='email.clicked')),
      last_error=$4,lease_until=CASE WHEN $5 THEN now()+interval '15 minutes' ELSE NULL END WHERE id=$1`,
    [id,providerId?'sent':retry?'pending':'failed',providerId||null,error,retry]);
  }
  async completeCampaigns() {
    await this.query(`UPDATE metalforge_newsletter.newsletter_campaigns c SET status='sent',completed_at=now()
      WHERE status='approved' AND NOT EXISTS(SELECT 1 FROM metalforge_newsletter.newsletter_deliveries d WHERE d.campaign_id=c.id
      AND d.status IN ('pending','sending','failed','uncertain'))`);
  }
  async claimJob(key) {
    return (await this.query(`INSERT INTO metalforge_newsletter.newsletter_jobs(key,lease_until) VALUES($1,now()+interval '10 minutes')
      ON CONFLICT(key) DO UPDATE SET lease_until=now()+interval '10 minutes'
      WHERE metalforge_newsletter.newsletter_jobs.completed_at IS NULL AND metalforge_newsletter.newsletter_jobs.lease_until<now() RETURNING key`, [key])).length > 0;
  }
  async finishJob(key) { await this.query('UPDATE metalforge_newsletter.newsletter_jobs SET completed_at=now() WHERE key=$1',[key]); }
  async stats() {
    return {
      subscribers: await this.query('SELECT instrument,status,count(*)::int AS count FROM metalforge_newsletter.newsletter_subscribers GROUP BY instrument,status'),
      campaigns: await this.query('SELECT id,instrument,period_key,subject,status,created_at FROM metalforge_newsletter.newsletter_campaigns ORDER BY created_at DESC LIMIT 12'),
      deliveries: await this.query('SELECT c.instrument,d.status,count(*)::int AS count FROM metalforge_newsletter.newsletter_deliveries d JOIN metalforge_newsletter.newsletter_campaigns c ON d.campaign_id=c.id GROUP BY c.instrument,d.status'),
      engagement: await this.query('SELECT count(delivered_at)::int AS delivered,count(clicked_at)::int AS clicked FROM metalforge_newsletter.newsletter_deliveries'),
      notifications: await this.query('SELECT status,count(*)::int AS count FROM metalforge_newsletter.newsletter_notifications GROUP BY status'),
    };
  }
}
