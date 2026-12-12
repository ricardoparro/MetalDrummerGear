# Automation loops — system map

MetalForge runs itself through autonomous loops on GitHub Actions. This is the
canonical map of every loop: what triggers it, how often it runs, what it does,
and how the pieces feed each other. Individual loops have their own deep-dive
docs (linked below); this file is the index.

All cron is **UTC** (GitHub Actions has no timezone). Wall-clock comments in the
workflows are calibrated for **Lisbon summer (UTC+1)**; in winter (UTC+0) the
night-window crons shift by one hour — each affected file says how.

---

## The closed loop

```
        ┌─────────────────────────  verifier loops (L1/L2/L3)  ──────────────────────────┐
        │  measure real-world impact weekly, file actionable umbrella issues              │
        ▼                                                                                 │
  SEO Agent ──files──> seo-proposal ──CEO Agent promotes (cap 80)──> ai-fix              │
                                                                        │                 │
                                                                        ▼                 │
                                                      Roadie (day 3-wide / night 8-wide)  │
                                                                        │ opens roadie/* PR
                                                                        ▼                 │
                                                                   PR Merger ──merge──> main
                                                                        │                 │
                                                                        ▼                 │
                                                                   production ────────────┘
```

The verifier loops are what make this a *loop* and not an open-ended content
firehose: they put an external check (Google, an LLM, Google's index) on whether
shipped work actually moved a KPI, and that read steers the next cycle.

---

## Guitar content and drum SEO checks

The same SEO, CEO, Roadie and digest workflows serve both instruments. Use the existing
GA4 property, Search Console site and GitHub credentials. No additional scheduler
or property is needed. The sitewide reports continue to cover the full drum archive.

- Each metrics refresh filters GA4 by page path and GSC by page URL **before**
  ranking. The digest compares the homepage, drum directory, drummer profiles and
  guitar section with the preceding seven days. These are selected groups, so
  they do not sum to sitewide traffic. The window ends three days ago to allow
  for GSC lag. The entrance events are `instrument_select_drums` and
  `instrument_select_guitar`. They count homepage card clicks only.
  The 08:00 and 19:00 UTC Telegram summaries include guitar users, views,
  Google impressions and clicks, homepage selections, and the published count
  from the live guitar directory. A failed count leaves the other metrics intact.
  Parentheses show changes against the prior week.
- Each SEO run prepares a private runner file with a candidate from
  `.agents/scripts/guitar-brief.mjs`. The launch goal is 30 live profiles
  by January 11, 2027. Until the catalog reaches 30, prioritize verified new
  artists with search demand, then editorial leads. Try alternate candidates
  when a model or reusable photo cannot be confirmed. From 30, low CTR takes
  priority, followed by matched artist demand, high-view profiles and editorial
  research leads. Missing data or a failed issue lookup pauses this lane.
  An empty, successful report can seed a new profile.
- SEO verifies the primary source before filing a `[Guitar/slug]` proposal.
  Allow one proposal per UTC date, and one open at a time including holds.
  At 30–59 entries also cap at three per rolling week, then one at 60+.
  Closed proposals count too. These are limits, not guaranteed publications.
  The CEO reviews within the normal backlog cap. A promoted issue goes through
  the normal Roadie branch, PR, test and release path. The guitar exception
  covers one catalog entry. All other page freezes and newsletter rules stand.
- New profiles must also document actual use in `lib/guitar/rigs.js`.
  Gear History Editor runs at 09:35 UTC daily on main, with separate jobs
  for one drummer and one guitarist. It rotates by oldest
  review or profile date, then consistency flags, timeline depth, missing gear and GA4/GSC signals.
  It records the last result per slug in `.agents/seo/rig-reviews.json` and
  `.agents/seo/drum-reviews.json` even
  when nothing warrants an edit. Research is limited to web tools. One open
  `[Rig review/slug]` and one `[Drum review/slug]` at a time, independently of growth, within the overall
  bank cap. Holds block further proposals in their own slot. CEO verifies evidence and Roadie
  implements the approved revision through the usual PR and release checks.
  The watchdog monitors the schedule. Manual runs use the same limits.
- Profiles in `lib/guitar/catalog.js` automatically appear on the hub, comparison,
  sitemap and their own server-rendered pages. Check source, variant, canonical
  and `dateModified` on each edit. Run `node --test tests/guitar.test.mjs`.
- After release, check the first full week against the prior period. Investigate
  sustained homepage or drum losses in Search Console before editing titles.
  A drop in homepage selections alone cannot establish a search ranking change.

## Google Search traffic alerts

`seo-alerts.yml` runs at 08:15 and 19:15 UTC. It checks final Search Console
dates for the property, homepage, drum directory, drummer profiles and guitar
section independently. The digest continues on its own schedule. The first
eligible reporting date is December 12, 2026, following the December 11 rollout.

- Compare seven days with the previous seven. For the first 31 reporting days,
  also compare with the weekly average for November 13 through December 10.
  Alert at a loss of 20% and at least five clicks, or 25% and 20 impressions.
  A drop from at least five impressions to zero also qualifies.
- After three post-launch dates, compare the latest three days with the same
  weekdays a week earlier. Alert at a 40% drop with the same volume minimums.
- Send one Telegram message for new declines. Escalate once at 50% per section
  and metric, then re-arm after two distinct clear dates. State lives in
  `.agents/seo/traffic-alert-state.json` and advances after successful delivery.
- A manual run also checks the configured Telegram chat. Failed API requests,
  incomplete property windows or data more than five days old fail the job.
  Loop Watchdog monitors the job for failures and missed runs.
- Run `node --test tests/seo-alerts.test.mjs` to simulate alerts without sending.

## A. Production pipeline — creates & ships content

| Loop | Workflow | Trigger / cadence (UTC) | Role |
| --- | --- | --- | --- |
| **SEO Agent** | `seo-agent.yml` | four times a day `0 1,7,13,19 * * *` | Audits GSC + the data modules, files net-new **`seo-proposal`** issues (article gaps, comparisons, guides, lick pages…). **Bank-capped:** only files while the open `seo-proposal` count is under ~80, so the idea bank stays small and fresh instead of accumulating. Verifies against the DB to avoid false positives. |
| **CEO Agent** | `ceo-agent.yml` | every six hours `0 */6 * * *` | Triages proposals, **promotes `seo-proposal` → `ai-fix`** but only up to a **backlog cap of 80** (so work never outruns the implementer), closes zombies/duplicates, logs decisions. |
| **Roadie** (day) | `roadie.yml` | `13 7-17/2` (08:00–18:00 Lisbon) + on `issue opened/reopened`; 3 workers, 2h cap | Drains the eligible issue queue, one branch + PR each (`roadie/issue-<n>`). Implements via `claude --print` against `.roadie/AGENT.md`. |
| **Roadie Night Fleet** | `roadie-night-fleet.yml` | `0 19,23,3` = three 4h shifts covering **20:00–08:00 Lisbon**; 8 workers | Same drain as Roadie but parallel: each matrix worker takes a different issue (via `ROADIE_WORKER_OFFSET` + the `in-progress` label + a pre-PR dup guard). |
| **PR Merger** | [Private workflow on Hopper](runner-pilot.md) | `7,22,37,52 * * * *` (~15 min) | Squash-merges CLEAN/UNSTABLE PRs oldest-first **once the CI gate is green**: `main` has no required status checks, so a PR is CLEAN seconds after opening; the merger therefore waits for the check runs named in `merge.sh` `GATE_CHECKS` (the performance budget and the crawler, canonical and guitar catalog tests when applicable) on the head SHA — pending → defer to next run, failed → HOLD the PR (one comment, linked issue gets `needs-human`). Added 2026-09-07 after discovering the gate had 1 success in ~830 runs because PRs were merged before it could start. **Reaps DIRTY `roadie/*` (and legacy `ralph/*`) branches** — closes them and clears the issue labels so Roadie re-implements from fresh `main`. |

Day worker and night fleet partition the clock cleanly: **08:00–20:00 Lisbon =
3-wide day, 20:00–08:00 = 8-wide night**, with no overlap (overlap would just
make them compete for the Claude subscription rate limit).

> **Throughput ceiling:** once merge conflicts were removed (see the
> `albumArticles` split, below), the binding constraint is the **Claude
> subscription tier**, not the worker count. If PR output stops scaling with
> width, lower `max-parallel` rather than chase it.

---

## B. Verifier loops — L1 / L2 / L3 / L4 (measure impact, weekly / biweekly)

These four are the only loops that put an **external, objective verifier** in
the seat instead of the agent grading itself. L1–L3 run Monday morning and
diff against the prior week; L4 runs on the 1st/15th and diffs against the
prior fortnight. Each files a single auto-maintained umbrella issue the CEO
Agent reads on its next run.

| Loop | Workflow | Cadence (UTC) | Verifies | Deep dive |
| --- | --- | --- | --- | --- |
| **L1 — GSC Watch** | `check-gsc-watched-queries.yml` | Mon `0 8` | Google **organic** position/CTR for every query GSC surfaced in 7 days, diffed vs last week. KPI: indexed pages × organic CTR. | [`gsc-watch-loop.md`](gsc-watch-loop.md) |
| **L2 — LLM Citation Check** | `check-llm-citations.yml` | Mon `30 7` | Whether `metalforge.io` is **cited by an LLM** for target queries — body + cited URLs, classified us / competitor / other. KPI: AI citations/week. ⚠️ Measures **Perplexity only** (`PERPLEXITY_API_KEY`); target set has known junk pending cleanup — see open items in [`seo-l2-l3-recovery.md`](seo-l2-l3-recovery.md). Strategy finding 2026-07: wins come from citable facts nobody else has + authority, not further schema passes. | [`llm-citation-check.md`](llm-citation-check.md) |
| **L3 — Indexation Health** | `check-indexation.yml` | Mon `0 9` | How many sitemap URLs Google **actually indexes**. Since 2026-07-16 (PR #4868): 250 fixed **sentinels** (top-priority, WoW-comparable trend) + 250 **rotating** (full sitemap covered ~every 11 runs, cursor in history JSON), plus the **earning-pages full-site proxy** (GSC by-page, 90d — pages with impressions are indexed by definition, no quota). Splits "crawled–not-indexed" (content-quality) from "discovered–not-indexed" (internal-linking); flags WoW regressions. See [`seo-l2-l3-recovery.md`](seo-l2-l3-recovery.md). | [`indexation-loop.md`](indexation-loop.md) |
| **L4 — Performance** | `check-performance.yml` | 1st/15th `0 6` | Lighthouse (mobile, simulated throttling) against the **LIVE** site — homepage, a drummer profile, both gear hubs, an album article, a top-10 list. Flags a **regression** when any URL's score drops >5pts, TBT worsens >20%, or transfer grows >15% vs the previous fortnight, and (since 2026-09-07) flags a URL as **chronically slow** on absolute terms — score < 60 or LCP > 4s (Google's "poor" CWV line) — so pages that were bad from day one (hubs LCP ~12s, album article ~26s) can no longer hide behind a flat trend. The `performance-watch` umbrella stays open until both lists are empty. Digest shows the homepage AND the worst URL + chronic count. Detects what the CI perf gate (`perf-budget.yml`, prevention on the *build*) can't: CDN/Vercel drift, AdSense/GTM changes, and slow accumulation on *production*. | — |
| **Backlink signal** *(not an "L" loop — see note below)* | `check-backlink-signal.yml` | Mon `0 8` | Weekly proxy for link-building progress: GA4 referral domains (sessions with `medium=referral`) — domains that sent a real click, not a full backlink count. **GSC's actual Links report has no public API**, so the true count is hand-maintained in `.agents/seo/backlinks-manual-log.json` (update after checking GSC → Links in the UI) and shown alongside the automated signal when logged. Added 2026-07-28 as the measurement leg of the backlink/authority strategy (see `docs/seo-l2-l3-recovery.md`-style founder decisions log). | — |

> **On the "L" numbering:** `L1`–`L4` denote *exactly these four verifier
> loops* — organic, AI-citation, index coverage, and live-site performance.
> They are **not** a ladder for the whole system; adding another (`L5`+) is
> still a deliberate future decision, not something to infer from this list.
> The backlink-signal loop above is deliberately unnumbered for this reason.
> The production and monitoring loops below are named by role, not numbered.

---

## C. Monitoring & digests

| Loop | Workflow | Cadence (UTC) | Role |
| --- | --- | --- | --- |
| **Loop Watchdog** | `watchdog.yml` | `0 7,13,19` | External liveness check on the whole system. Alerts via **Telegram** (+ a single `ops` umbrella issue) on a failed/stale critical workflow, a Roadie 0-PR drought while `ai-fix` backlog is non-empty, or stale verifier snapshots. Quiet when healthy; weekly `✅` heartbeat on Mondays. Never fails the job on a detected problem. [`watchdog.md`](watchdog.md) |
| **Daily Digest** | `daily-digest.yml` | `0 8,19` | Twice-daily summary (shipped PRs, CEO decisions, needs-attention) → `DIGEST.md` + history. |
| **Health Check** | `health-check.yml` | `0 */3` | Every 3h liveness/health probe. |
| **Verify YouTube (scan)** | `verify-youtube.yml` | daily `0 7` | Full scan for dead YouTube IDs already on `main`; files the umbrella `broken-video` issue. (Its PR-time half is a gate — see D.) |
| **Check broken images** | `check-broken-images.yml` | Mon `30 6` | Weekly dead-image sweep. |
| **Check structured data** | `check-structured-data.yml` | Mon `0 10` | Weekly JSON-LD validator: extracts live structured data and asserts Google-required fields per `@type` (e.g. `VideoObject.uploadDate`), catching rich-result gaps before GSC flags them. No API key. [`structured-data-loop.md`](structured-data-loop.md) |
| **Event Scanner** | `scan-events.yml` | monthly `23 6 5` | Content-ahead-of-demand: scans the verified events calendar (`.agents/events-calendar.json`) 7–67 days ahead — drummer death/birth anniversaries, iconic album release anniversaries, brand foundings — and files capped, deduped `ai-fix`+`event-content` issues so pages are indexed before each search spike. Reads the newest **L1** snapshot to calibrate: strong current rankings ⇒ additive-only conservative refresh (URL immutable, ≥95% content retained); recurring events refresh the existing page, never create a duplicate. Deterministic (no LLM). |
| **X Agent** | `x-agent.yml` | daily `0 17` | One post/day to [@MetalDrumGear](https://x.com/MetalDrumGear) via the official X API v2 (replaces the retired browser-automation social agent). Deterministic content, zero LLM tokens: same-day anniversaries from the verified events calendar (death > album > birth) linking to the pages the Event Scanner pipeline built, else a verified gear-spotlight rotation from the drumsticks module. Green no-op until the `X_API_*` secrets exist. |
| **Prune Proposals** | `prune-proposals.yml` | daily `30 6` | Bounds the `seo-proposal` **idea bank** so open issues stop accumulating. Auto-closes un-promoted proposals older than 21 days, then caps the bank at ~100 (oldest excess closed, labelled `pruned`, reversible). Never touches `ai-fix`/`in-progress`/`pr-opened`/`hold`/`human*`/`keep`. Deterministic backstop to the SEO Agent's bank-capped self-throttle. |

---

## D. CI gates — pre-merge, event-driven (not loops, but part of the system)

| Gate | Workflow | Fires on | Blocks merge if… |
| --- | --- | --- | --- |
| **YouTube pre-merge gate (strict)** | `verify-youtube.yml` | PR touching data/components/api | the PR adds a YouTube ID that fails oEmbed (changed IDs only). |
| **Verify Data Modules** | `verify-data-modules.yml` | PR/push touching `packages/frontend/data/**` | `ALBUM_ARTICLES` / `SOUND_LIKE_GUIDES` / `SIGNATURE_LICKS` don't `import()` as ES modules with a sane entry count. Catches the "stray `};` closes the object early" bug that `node --check` misses. |
| **Validate URLs** | `validate-urls.yml` | event-driven | broken internal URLs. |

---

## E. Deploy

| Loop | Workflow | Cadence (UTC) | Role |
| --- | --- | --- | --- |
| **Deploy to Production (batched)** | `deploy-prod.yml` | daily `0 6` + `workflow_dispatch` | Batches merged work into a production deploy (Vercel auto-deploy on `main` is disabled in `vercel.json`; this controls release timing). |

---

## Conventions shared across loops

- **Token budget (Claude subscription) — allocation matters more than volume.**
  Every agentic loop draws on the SAME two subscriptions, and so does any
  interactive Claude Code session the founder runs. The verifier loops
  (L1/L3/L4), digest, watchdog, event scanner, and X agent are deterministic
  Node — **zero Claude tokens** (L2 uses Perplexity, not the subscription).
  Count runs/day, not just width: a CEO or SEO run is a full agentic session
  even when it concludes "nothing to do".
  **The failure mode to avoid is planning agents starving the implementer.**
  Roadie is the only loop that ships; if CEO+SEO consume the quota first,
  Roadie's `claude` calls die in ~1s, the circuit breaker trips after 12
  no-ops, and the pipeline produces 0 PRs while the queue is full — exactly
  what happened 2026-07-26→28 (22 `ai-fix` waiting, 0 PRs for 3 days, while
  SEO ran 12×/day and CEO 8×/day).
  **Rule: when the `ai-fix` queue is non-empty, quota belongs to Roadie.**
  Throttle the planners (SEO cron, then CEO cron) *before* touching Roadie
  width — the reverse (2026-07-23: fleet 8→4, day 3→2, CEO hourly→3h, SEO
  untouched at 12×/day) cut the producer and left the consumer, and is what
  caused the stall. Current cadence after the 2026-07-28 rebalance: SEO
  2×/day, CEO every 6h, Roadie night 4-wide / day 2-wide. Restore planner
  cadence only once Roadie is consistently draining the queue.
- **Model allocation (2026-07-28).** `run-claude.sh` (CEO/SEO) and
  `.roadie/drain.sh` (Roadie) both accept `CLAUDE_MODEL` — set per-workflow via
  `env:`, passed to the CLI as `--model`, empty inherits the CLI default.
  **SEO Agent and Roadie pin `claude-sonnet-5`**: both do high-volume,
  well-specified, mechanical work (rule-following proposal generation; bulk
  implementation of atomic pre-scoped issues) — Sonnet is a strong fit and
  materially cheaper/faster than the default, and Roadie is the single biggest
  quota consumer, so this is the highest-leverage token saving available.
  **CEO Agent stays unpinned** (default/Opus): it does higher-stakes judgment
  — triage quality, atomic-split calls, cross-checking L1/L2/L3 verifier
  output, catching fabrication risk (the #4160 tenure-verification class of
  error) — at low volume (4×/day), where the stronger model matters more than
  the cost delta.
- **Branch prefixes:** `roadie/*` = the implementer (auto-reaped if DIRTY);
  `ralph/*` = legacy, still reaped during transition; `claude/*` = ad-hoc
  human/assistant branches.
- **Labels:** `seo-proposal` (idea bank), `ai-fix` (queued for Roadie),
  `in-progress` / `pr-opened` (in flight), `hold` / `do-not-merge` / `wip` /
  `blocked` (skip), `human` / `needs-human` (off-limits to the bots),
  `keep` (exempt a proposal from auto-prune), `pruned` (auto-closed from the
  idea bank by `prune-proposals.yml`).
- **Backlog cap:** the CEO holds the eligible `ai-fix` queue at **≤ 80** so the
  implementer is never swamped; proposals park as `seo-proposal` until it clears.
- **Idea-bank cap:** the `seo-proposal` bank is bounded two ways so it can't
  accumulate: the SEO Agent self-throttles (files nothing once the open bank
  hits ~80), and **`prune-proposals.yml`** deterministically auto-closes
  un-promoted proposals >21 days old and caps the bank at ~100 (oldest excess
  first, labelled `pruned`, reversible). Promote from the *freshest* proposals —
  old ones cite metrics that have rolled over.
- **Data modules:** album articles live in **per-drummer files** under
  `packages/frontend/data/albumArticles/<drummer>.js`, composed by
  `index.js`; the old `albumArticles.js` is a thin barrel. **Add new articles as
  a new/existing per-drummer file — never append to the barrel.** The
  `verify-data-modules` gate enforces the export stays loadable.
- **Auth:** the agent workers use the Claude **subscription** token
  (`CLAUDE_CODE_OAUTH_TOKEN`), so the plan tier — not per-call API billing — is
  the rate ceiling.
