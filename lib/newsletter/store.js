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
  async subscribe({ email, source, subscribedAt = new Date().toISOString(), consentAt = subscribedAt,
    consentVersion = '2026-11-27', evidence = null, imported = false, notify = true }) {
    const id = randomUUID();
    const payload = { kind: 'signup', email, source, subscribedAt };
    const rows = await this.query(`WITH inserted AS (
      INSERT INTO metalforge_newsletter.newsletter_subscribers(id,email,subscribed_at,consent_at,consent_version,source,evidence,imported_at)
      VALUES($1,$2,$3,$4,$5,$6,$7,CASE WHEN $8 THEN now() ELSE NULL END)
      ON CONFLICT(email) DO NOTHING RETURNING *
    ), notification AS (
      INSERT INTO metalforge_newsletter.newsletter_notifications(id,payload)
      SELECT $9,$10::jsonb FROM inserted WHERE $11 RETURNING id
    ) SELECT * FROM inserted`, [id,email,subscribedAt,consentAt,consentVersion,source,evidence,imported,randomUUID(),JSON.stringify(payload),notify]);
    return rows[0] || null;
  }
  async subscriber(id) { return (await this.query('SELECT * FROM metalforge_newsletter.newsletter_subscribers WHERE id=$1', [id]))[0]; }
  async unsubscribe(id) {
    await this.query(`UPDATE metalforge_newsletter.newsletter_subscribers SET status='unsubscribed',updated_at=now() WHERE id=$1 AND status='active'`, [id]);
  }
  async activeSubscribers() { return this.query("SELECT * FROM metalforge_newsletter.newsletter_subscribers WHERE status='active' ORDER BY subscribed_at"); }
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
    for (const story of stories) await this.query(`INSERT INTO metalforge_newsletter.newsletter_stories(url,title,source,published_at)
      VALUES($1,$2,$3,$4) ON CONFLICT(url) DO NOTHING`, [story.url,story.title,story.source,story.publishedAt]);
  }
  async recentStories(since, until) {
    return this.query(`SELECT url,title,source,published_at AS "publishedAt" FROM metalforge_newsletter.newsletter_stories
      WHERE published_at >= $1 AND published_at < $2 ORDER BY published_at DESC LIMIT 80`, [since,until]);
  }
  async createDraft({ periodKey, subject, intro, stories }) {
    const [row] = await this.query(`WITH draft AS (
      INSERT INTO metalforge_newsletter.newsletter_campaigns(id,period_key,subject,intro,stories) VALUES($1,$2,$3,$4,$5::jsonb)
      ON CONFLICT(period_key) DO NOTHING RETURNING *
    ), notice AS (
      INSERT INTO metalforge_newsletter.newsletter_notifications(id,payload) SELECT $6,jsonb_build_object('kind','draft','campaignId',id) FROM draft
    ) SELECT * FROM draft`, [randomUUID(),periodKey,subject,intro,JSON.stringify(stories),randomUUID()]);
    return row || (await this.query('SELECT * FROM metalforge_newsletter.newsletter_campaigns WHERE period_key=$1',[periodKey]))[0];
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
      AS d(id uuid,subscriber_id uuid,payload jsonb) WHERE EXISTS(SELECT 1 FROM approved)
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
      WHERE d.status IN ('pending','sending') AND c.status='approved' AND s.status='active'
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
      subscribers: await this.query('SELECT status,count(*)::int AS count FROM metalforge_newsletter.newsletter_subscribers GROUP BY status'),
      campaigns: await this.query('SELECT id,period_key,subject,status,created_at FROM metalforge_newsletter.newsletter_campaigns ORDER BY created_at DESC LIMIT 12'),
      deliveries: await this.query('SELECT status,count(*)::int AS count FROM metalforge_newsletter.newsletter_deliveries GROUP BY status'),
      engagement: await this.query('SELECT count(delivered_at)::int AS delivered,count(clicked_at)::int AS clicked FROM metalforge_newsletter.newsletter_deliveries'),
      notifications: await this.query('SELECT status,count(*)::int AS count FROM metalforge_newsletter.newsletter_notifications GROUP BY status'),
    };
  }
}
