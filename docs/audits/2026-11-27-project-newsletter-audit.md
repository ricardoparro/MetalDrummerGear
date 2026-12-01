# MetalForge project and newsletter audit

27 November 2026. Production inspected read-only; repairs are local on
`codex/project-newsletter-audit`, based on `main` at `1d37df0d5`.

**Follow-up implementation:** after this audit, the owner supplied eight signup
records and requested the full newsletter system. Subscribers are now recovered
in private local PostgreSQL, and the database/Telegram/editorial/email flow is
implemented and tested locally. Production activation is still blocked by
credentials and sender configuration. See [the current operation guide](../newsletter.md).
The findings below describe production at the time of the initial audit.

MetalForge has an audience and an operating deployment pipeline, but its
newsletter currently stops at collecting email addresses. Subscribers receive
no welcome message or newsletter from this code. The immediate priority is to
preserve those signups and launch a small, measurable email programme before
expanding the content automation further.

## Newsletter findings

| Priority | Finding in production | Evidence and consequence |
| --- | --- | --- |
| P0 | No durable subscriber store configured | Vercel project environment metadata lists only `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, both for production. The subscription handler requires `KV_REST_API_URL` and `KV_REST_API_TOKEN` to persist records. Without them, it uses a process-local Set and console logs. Addresses are not retained in an application database across function instances. |
| P0 | Success can be reported without recoverable storage | The old fallback returns HTTP 200 even if Telegram is absent or fails. A successful UI message therefore does not establish a durable subscription. Existing Telegram notifications may contain recoverable addresses; they are not an authoritative mailing list. |
| P1 | No email delivery system | No welcome sender, campaign scheduler, newsletter templates, provider integration, delivery webhooks, bounce suppression, or automated unsubscribe route was found. README explicitly describes owner notifications instead of email. The Vercel cron fetches news; it does not send newsletters. |
| P1 | Quiz signups follow a separate path | The quiz posted to FormSubmit at the owner's business email, bypassing the subscriber API, source tracking and its explicit consent requirement. `?subscribed=true` also displayed success without checking a saved signup. |
| P1 | Promises exceed functionality | Signup copy advertised content and “unsubscribe anytime,” although there is no automated subscription lifecycle. The privacy page provides `privacy@metalforge.io` for removal requests; mailbox delivery was not verified. |
| P2 | No subscriber accounting | No authoritative total, signup-to-email conversion, deliveries, clicks, unsubscribes or bounce metrics are available in the project digest. **The number of existing subscribers is unknown, not zero.** |

The code path and missing storage configuration are verified. Telegram credentials
were not decrypted, subscriber addresses were not copied into this repository,
and no messages or production test signups were sent. Runtime-log lookup over
24 hours was rejected by Vercel's retention boundary; a 30-minute query returned
no matching newsletter logs. This cannot establish historical signup counts.

## How the project is doing

The [27 November digest](https://github.com/ricardoparro/MetalDrummerGear/blob/1d37df0d5224317f010bb9b97393b6b672412914/.agents/digest/history/2026-11-27-08.md)
reports these trailing-seven-day figures. The comparison is with the 9 November
audit's seven-day figures, not two adjacent weeks.

| Metric | 9 November | 27 November | Interpretation |
| --- | ---: | ---: | --- |
| Active users | 457 | 763 | +67%; channel detail is needed before attributing this to SEO. |
| Sessions | 533 | 819 | +54%. |
| Page views | 763 | 1,074 | +41%, slower than user growth. |
| Views per session | 1.43 | 1.31 | Most sessions remain shallow. |
| Engagement rate | 64.5% | 43.22% | Down 21.28 percentage points. |
| Google impressions | 15,137 | 18,221 | +20%. |
| Google clicks | 307 | 313 | +2%; organic acquisition is roughly flat. |
| Google CTR | 2.03% | 1.72% | More visibility is not translating proportionally into visits. |
| Average search position | 8.1 | 7.2 | Improved; lower is better. |

The digest's **€13.81/month is an estimate**, calculated from page views and an
assumed €3 RPM. It is not an AdSense payment or measured revenue. Affiliate
configuration still says “Replace with actual affiliate IDs” and sets both IDs
to `metaldrummergear`; retailer programme enrolment and attribution are unverified.

The 23 November indexation snapshot reports 448/500 inspected URLs indexed,
including 222/250 fixed sentinels. The 2,282/3,157 URLs with an impression in
90 days are a visibility proxy, not a complete index count. The latest digest
also reports an article-page LCP of 11 seconds and two of six monitored pages
chronically slow; these are existing Lighthouse measurements, not new lab runs.

**Assessment:** there is enough audience to validate a small newsletter, but
there is not yet evidence of a working retention or revenue loop. Count saved
subscribers, returning readers and actual income alongside traffic. Numbers of
commits, closed issues and automation runs are activity measures.

## Delivery and maintenance

- Production's latest inspected deployment was **READY**, from `main` commit
  `48833c36d89b350a83d6dc9084afbec3bab42675`, created 27 November around 06:06 UTC.
  The last three scheduled production-deploy workflows succeeded.
- The earlier audit repairs were squash-merged in
  [PR #10506](https://github.com/ricardoparro/MetalDrummerGear/pull/10506).
  Their original commit IDs are absent from `main`, but the fixes are present.
  Live checks confirmed the `urlHasCITest` guard and a working drummer OG image.
- An arbitrary unknown URL still returns HTTP 200 with the app shell. This known
  routing issue needs a dedicated route-coverage change; the signup fixes do
  not change SPA routing.
- Two inspected “Check llms freshness” failures had no job execution evidence;
  run `46007649935` returned zero jobs. Do not describe those runs as proven
  content-test failures. Separately, local regeneration did find six stale LLM
  outputs and a stale album article catalog.
- The repository has no lint script or ESLint dependency, and the broad E2E
  workflow is disabled. Passing existing checks does not cover a newsletter
  signup. New endpoint and local-browser coverage are included with this audit.
- Current issue titles repeatedly concern fabricated gear specifications,
  biography details and attributed quotes. These are reports, not independently
  verified findings in this audit. Prefer source-backed editorial review over
  automatically increasing content volume.

## Repairs prepared locally

1. Removed the memory/log-only subscription fallback. Missing storage returns
   503; write failures return 500. Success follows durable record/index writes.
2. Required boolean `true` consent and a bounded string email. Saved consent
   timestamp/version, source and `pending_launch` status. Counted duplicate
   attempts in rate limiting; concurrent duplicates cannot overwrite consent.
3. Reused the same signup component for footer and quiz. Removed FormSubmit and
   URL-parameter success. Both sources reach the same API and analytics event.
   The floating quiz CTA is hidden while the newsletter panel is visible so it
   cannot cover inputs or the confirmation.
4. Reworded signup as a newsletter launch list. Removed the unused `emailSent`
   response assumption and documented the existing manual removal contact.
   Old browser-only subscription flags no longer hide the signup form; they
   were not evidence that an address had been durably saved.
5. Bounded Telegram requests with a timeout; notification failure leaves the
   saved address intact. Routine success logs no longer contain the email.
6. Fixed quiz completion on local/preview hosts: browser history now stays on
   the current origin. Shared links use `match`; old `result` and `drummer`
   links remain readable.
7. Fixed root `npm run build` to call the actual production build script.
8. Prevented the responsive-image generator from resizing already-resized
   variants. It previously produced names such as `name-400w-200w.webp`.
9. Regenerated six LLM outputs and the album article catalog from the existing
   canonical source modules. This resolves generated-output drift; it is not an
   independent fact-check of the underlying editorial data.

**Deployment prerequisite:** configure durable storage first. With the current
production environment, the repaired endpoint will intentionally refuse signups
instead of giving a false success. No release, provider purchase, subscriber
import or email campaign was performed.

## Recommended next steps

| Order | Work | Completion criterion |
| --- | --- | --- |
| 1 — preserve signups | Provision durable storage, then release the reviewed signup fixes. Reconcile historical Telegram notifications, any retained logs and FormSubmit emails into a private import file. | Count unique addresses, retain original signup date/source and available consent evidence; do not invent missing timestamps or opt-in evidence. |
| 2 — establish delivery | Connect a managed mailing platform with a verified sender/reply mailbox, domain authentication, unsubscribe and bounce/complaint suppression. Confirm the existing removal mailbox works. | An owner-controlled test address can subscribe, receive a test message, unsubscribe and remain excluded from later sends. |
| 3 — launch a small issue | Start with a manually reviewed fortnightly roundup: one verified drummer setup, one useful gear/technique guide and one relevant recent addition. Use accurate claims and links to existing pages. | Owner approves issue and recipient cohort; delivery and link clicks are recorded. Keep imported addresses with uncertain consent out of the send cohort pending review. |
| 4 — measure value | Add subscriber totals/new signups, campaign deliveries, clicks, unsubscribes, returning readers and actual revenue to the digest. Verify affiliate account IDs and attribution. | The weekly report distinguishes measured outcomes, unknown values and estimates. |
| 5 — improve the site | Prioritise slow high-traffic pages, low-CTR queries and factual corrections. Address unknown-route HTTP status and restore useful automated browser coverage. | Better reader outcomes and reliable releases, rather than a larger issue/commit count. |

Assumptions: this request authorises an audit and reversible local repairs, not a
production release or a campaign. Newsletter launch is treated as a small,
owner-reviewed experiment; cadence and provider remain recommendations.

## Verification

- `npm test`: 80 Node tests plus 34 backend Jest tests passed, including 16 new
  newsletter tests. Watchman timed out locally and fell back to Node crawling.
- `npm run build`: production build passed; generated sitemap has 3,158 URLs.
- `node scripts/verify-api-modules.cjs`: 53 API modules passed syntax checks.
- `node scripts/check-vercel-rewrites.cjs`: passed.
- `git diff --check`: passed.
- `npm run lint`: could not run — `Missing script: "lint"`.
- `PLAYWRIGHT_CHANNEL=chrome node scripts/verify-newsletter-flow.mjs`: mobile
  footer consent, missing-storage error/retry, saved signup, complete quiz and
  embedded signup, legacy shared links and runtime-error checks passed using
  the production bundle and actual endpoint with a simulated KV store.
- Repeated LLM/catalog generation compared 2,013 files: no further changes.
  The original freshness check reported six drifted files against `HEAD`;
  these regenerated outputs are included in the local patch, not committed.
- Responsive-image rerun: `Generated: 0`, `Skipped: 216`, `Errors: 0`;
  the 33 erroneous recursive outputs from the initial audit build were removed.
- New newsletter CI workflow permission validation passed. The workflow has
  not run on GitHub because changes have not been pushed.
- A real production storage/provider round trip remains a launch prerequisite.
