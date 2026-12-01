# Behind the Kit — newsletter operation

The newsletter turns interest in metal drumming into an editorial mailing list.
Start **monthly**, with 3–6 links covering players, performances, gear and news.
Use an original introduction and short personal notes. Review relevance and the
original sources before approving; the automated collector is a starting point.

## Current state — 1 December 2026

- Production storage is ready in the existing Supabase **Wyper** project,
  private schema `metalforge_newsletter`. All eight recovered subscribers are
  imported with their original signup dates and screenshot provenance.
- Vercel production has the restricted database connection and verified TLS CA,
  monthly cadence, canonical URL, send-disabled flag, permanent signing secret,
  cron secret, and existing Telegram credentials. The unused free Neon database
  is disconnected and empty.
- A five-story first draft is stored in production, unapproved. No subscriber
  emails have been sent. Resend's `news.metalforge.io` domain is awaiting DNS
  verification; the sending key, webhook and public sender contact details
  remain to be configured before email delivery can be enabled.
- Release PR #11419 includes the newsletter flow and deployment-check repairs:
  generated endorsement data refreshed, the Playwright runner pinned to Ubuntu
  24.04, and gear-history datasets kept out of the initial shared browser bundle.
  The initial bundle fell from 5,602.8 KiB to 4,317.6 KiB, within the existing
  5,021.0 KiB budget. Monthly is the default; weekly is supported by configuration.
- The private legacy recovery files remain under the original worktree's ignored
  `.newsletter/` directory. Do not copy them into Git or a deployment artifact.

## Flow

```mermaid
flowchart LR
  A[Website signup and consent] --> B[(PostgreSQL)]
  B --> C[Telegram signup notification]
  D[Daily RSS collection] --> E[Monthly or weekly draft]
  E --> B
  E --> F[Private Telegram review link]
  F --> G[Edit and approve saved edition]
  G --> H[Individual delivery queue]
  H --> I[Resend]
  I --> J[Delivery and bounce webhooks]
  J --> B
  I --> K[Subscriber unsubscribe link]
  K --> B
```

Signup and the Telegram outbox record commit atomically. Missing storage rejects
the signup; a failed notification remains queued. Repeated signups do not change
existing consent or reactivate an unsubscribed address. IP addresses are hashed
for a one-hour rate limit; raw IP addresses are not stored or sent to Telegram.

The hourly `/api/newsletter/run` job is protected with `CRON_SECRET`. It collects
RSS once per UTC day and retries source failures. Blabbermouth, Metal Injection
and Loudwire are filtered for drum-related subjects and known drummers. It stores
headlines and links, not full articles. Drafts require at least three matching
stories and select at most two per source, six total. Limited RSS history means
collection should run throughout the month; it cannot reconstruct a whole month
on its first day.

Monthly periods close on the first at 09:00 UTC; weekly periods on Monday at
09:00 UTC. One draft per period is created, including catch-up after downtime.
Sparse periods remain pending until enough in-period stories are available.
The private review link expires after seven days; saving edits invalidates old
versions and redirects to the new link. The review page can select stories,
change the subject/introduction, and add editorial notes. Only an explicit
approval POST queues recipients. Telegram previews and email scanners cannot
approve an edition by visiting a link.

Approval freezes content, sender configuration, unsubscribe links and recipients
in one database statement. Each recipient gets a separate email. The worker
checks subscription status immediately before dispatch. Signed Resend webhooks
record delivery/click events and suppress bounced/complaining addresses. Events
without the `newsletter=metalforge` tag are ignored, keeping other applications
on the shared Resend account separate.

## Production setup

1. Reuse the owner's existing Supabase **Wyper** project (`krjrzftflrzskeqqpbiu`).
   Tables live in the private `metalforge_newsletter` schema. Production uses
   `metalforge_newsletter_app`, granted only usage and table CRUD in that schema.
   Set `DATABASE_URL` to its transaction-pooler connection (port 6543), and
   `DATABASE_CA_CERT` to Supabase's published PEM CA certificate. The `pg` driver
   verifies TLS and uses unnamed queries with at most two connections per instance.
   Do not expose this schema through the Supabase Data API or grant access to
   `anon`/`authenticated`. Keep preview deployments on a separate database with
   sending disabled. Apply migrations with an administrative connection; the
   runtime role deliberately cannot create tables or access Wyper's public tables.
2. Using the production database URL in the environment, run:

   ```bash
   node scripts/newsletter/manage.mjs migrate
   node scripts/newsletter/manage.mjs import .newsletter/import-2026-11-27.json
   node scripts/newsletter/manage.mjs status
   ```

   Import is idempotent by normalized email, preserves opt-outs, and does not
   re-send old Telegram signup notices. Every imported row requires original
   signup date and evidence. The recovered JSON is local only; never commit it.
3. Configure all newsletter variables from `.env.example` in Vercel. Existing
   Telegram credentials can be reused. Generate a permanent token signing key
   with `openssl rand -hex 32`. Keep `NEWSLETTER_SEND_ENABLED=false` initially.
4. Configure Resend, verify the sending domain with its DNS records, and provide
   the real sender/reply address and sender postal address. Create a webhook for
   `email.delivered`, `email.bounced`, `email.complained`, and optionally
   `email.clicked`, pointing to `https://metalforge.io/api/newsletter/webhook`.
   Save its signing secret as `RESEND_WEBHOOK_SECRET`. Click counts require click
   tracking to be enabled in the provider; no open-tracking pixel is added here.
5. Deploy only after authorization. Verify a signup is saved and Telegram arrives.
   Configure `CRON_SECRET` and confirm the hourly job is running in Vercel.
6. Create a draft and send an explicitly authorized test to the owner only using
   `NEWSLETTER_TEST_EMAIL` and `test-email <id>`. Verify rendering, source links,
   reply address, delivery webhook and unsubscribe. The test address must already
   exist in the subscriber database. Unsubscribing the test also unsubscribes that
   actual record, so use a dedicated test subscriber.
7. Set `NEWSLETTER_SEND_ENABLED=true`, redeploy after authorization, and review
   the first saved edition before approving. The next scheduled run dispatches
   its queue. Approval alone does not immediately perform network sends.

Production never falls back to a local database or logs. `--local` is an explicit
development/recovery mode and is refused when `NODE_ENV=production`.
Node does not automatically load `.env`; export variables securely or use the
supported `node --env-file=.env.local ...` option. Never print secrets in logs.

## Regular operation

Run these commands from the repository root, with environment configured:

```bash
node scripts/newsletter/manage.mjs status
node scripts/newsletter/manage.mjs collect
node scripts/newsletter/manage.mjs draft
node scripts/newsletter/manage.mjs preview <campaign-id>
node scripts/newsletter/manage.mjs review-link <campaign-id>
```

`draft` creates an idempotent manual draft for today using a rolling 30-day/monthly
or 7-day/weekly window. Scheduled drafts use calendar periods. `preview` writes
private HTML; `review-link` writes a private signed URL under `.newsletter/`.
Links authorize editing and approval: treat them as secrets and keep the Telegram
chat private. Avoid forwarding them. `notify` retries Telegram messages; `send`
processes already approved recipients and obeys the send-enabled flag. Those two
commands cause external side effects when configured. Add `--local` only when
intentionally operating the local recovery database.

Set `NEWSLETTER_CADENCE=weekly` to change the schedule, then deploy the configuration
after authorization. Review marketing copy when changing the promised frequency.
Changing cadence can produce overlapping periods; check drafts before approval.
No generative API is required and no automatic publication of articles occurs.

## Failures and recovery

- **Storage unavailable:** signup fails visibly; no false confirmation or
  browser “subscribed” flag. Restore database availability before retrying.
- **Telegram unavailable:** subscription remains saved and notification retries
  after 15 minutes. A timeout can duplicate a Telegram notice, since Telegram
  does not offer this flow an idempotency key. It cannot duplicate a subscriber.
- **Email timeout, 429 or transient failure:** immutable payload and delivery ID
  are retried with the same Resend idempotency key. Resend retains keys for 24
  hours; this worker stops ambiguous retries after 23 hours and marks them
  `uncertain`. Check provider records before any manual reconciliation. Never
  reset an old uncertain delivery blindly: it might already have been sent.
- **Permanent email rejection:** delivery is `failed`, campaign remains approved,
  and status reporting shows the failure. Correct the cause and reconcile that
  delivery deliberately; do not automatically requeue all recipients.
- **Webhook storage failure:** returns 503 so the provider retries. Invalid
  signatures return 400. Duplicate signed events are harmless.
- **Opt-out/bounce/complaint:** suppress future sends and pending deliveries.
  GET unsubscribe links show confirmation; POST (including one-click requests)
  changes status. Signing keys must remain stable so old links keep working.
- **Emergency pause:** disable `NEWSLETTER_SEND_ENABLED` and deploy the
  configuration, or cancel the approved campaign in the project database.
  Messages already accepted by the provider cannot be recalled.

`sent` means accepted by the email provider, not confirmed delivery. The status
command separates provider acceptance from delivery/click events. It reports
counts and campaign subjects without printing subscriber addresses. Monitor
pending notifications and failed/uncertain deliveries during each edition.

## Verification

```bash
node --test tests/newsletter-*.test.mjs
npm test
npm run build
node scripts/verify-newsletter-flow.mjs
node scripts/verify-newsletter-review.mjs
```

Tests use an isolated, real PostgreSQL engine (PGlite), signed synthetic webhooks,
and intercepted mail/Telegram calls. They do not contact subscribers. Browser
checks exercise consent, storage failure/retry, quiz signup, mobile review,
editing, approval, unsubscribe and suppression. Live DNS, sender verification,
Neon HTTP connectivity, and provider delivery need the production credentials.

Verified on 27 November: 97 Node tests and 34 backend Jest tests pass, production
build passes, both browser scripts pass using installed Chrome. Newsletter tests
account for 33 of the Node tests. JavaScript syntax and `git diff --check` pass.
`npm run lint` reports `Missing script: "lint"`; the repository has no configured
linter. Expo/Jest encountered the existing Watchman timeout and used their
fallback successfully. Provider delivery has not been tested against live accounts.
