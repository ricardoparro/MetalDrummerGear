# MetalForge — Digest

*Generated 2026-12-07 08:16 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **6** |
| Issues closed in window | 6 |
| Commits to `main` in window | 13 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **794** |
| Sessions | 853 |
| Page views | 1,151 |
| Engagement rate | 43.49% |
| GSC impressions | 23,048 |
| GSC clicks | 338 |
| GSC CTR | 1.47% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,933 |
| Est. ad revenue / mo | **~€14.80** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (68× current) |

## 🔬 Improvement loops — are the KPIs moving?

| Loop | Now | Trend |
| --- | --- | --- |
| **L1 organic** (GSC, 1282 tracked queries) | 44 clicks · 7409 impr · CTR 0.6% · avg pos 9.8 | clicks (+18) · impr (+2566) · pos (−1.0) _(pos ↓ = better)_ |
| **L2 AI citations** (#2211) | **23/100** queries cite metalforge.io | _refreshed weekly_ |
| **L3 indexation** | sentinels (fixed top-250, trend-comparable): 222/250 indexed (±0) · rotating sample: 157/250 indexed · **full site: 2299 of 3158 sitemap URLs earned impressions (90d)** | 84 rejected-quality · 11 never-crawled |
| **L4 performance** (6 URLs, live site) | homepage 73 perf · TBT 1601ms · **worst: Album article (Sacrament drum setup) — 49 perf, LCP 10.7s** · 2/6 URLs chronically slow (score < 60 or LCP > 4s) | homepage score (−3) · TBT (+413)ms · chronic (±0) _(TBT/chronic ↓ = better)_ |

> _L1/L3 are week-over-week and L4 is fortnight-over-fortnight, all from committed verifier snapshots; L2 is the weekly citation umbrella. Rising clicks / falling avg position / more indexed / higher perf score = the loops are working._

## 🔗 Backlink signal

**Referring domains (GA4 signal, 90d, clicked links only):** 18 (−2)
- Top sources: aocr.org (11) · uk.search.yahoo.com (8) · cn.bing.com (4) · ca.search.yahoo.com (3) · facebook.com (3)
_No manual GSC Links check logged yet — see `.agents/seo/backlinks-manual-log.json`._

> _The GA4 number counts domains that sent us a real click — it undercounts true backlinks (a link with zero clicks won't show) but is fully automated. GSC's actual Links report has no public API; the manual number above is the ground truth when logged._

## 📅 Event pipeline (next 67 days)

| Event | In | Page work |
| --- | --- | --- |
| Lars Ulrich — 63º aniversário | 19d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 48d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 38 | 38 | 0 |
| Verify YouTube Videos | 11 | 6 | 5 |
| Check Sitemap Drift | 10 | 5 | 5 |
| Verify Data Modules | 10 | 5 | 5 |
| Check llms freshness | 7 | 0 | 7 |
| Perf Budget Gate | 5 | 0 | 5 |
| Health Check | 3 | 3 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Verify API Modules | 2 | 1 | 1 |
| Daily Digest | 1 | 0 | 0 |
| Check GSC watched queries | 1 | 1 | 0 |
| Check backlink signal | 1 | 1 | 0 |
| Check LLM citations | 1 | 1 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Check broken images | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |
| Roadie Night Fleet | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-07 06:18 (cheap pulse — 2/2 proposals verified+promoted #11615-11616)
- 2026-12-07 00:20 (cheap pulse — 3/3 proposals verified+promoted #11611-11613)
- 2026-12-06 00:20 (cheap pulse — 8/8 proposals verified+promoted #11584-11591)
- 2026-12-06 06:12 (cheap pulse — 1/1 proposal verified+promoted #11592)
- 2026-12-06 12:09 (daily deep run — 2/2 proposals verified+promoted #11602-11603)
- 2026-12-06 18:08 (mid-day pulse — 2/2 proposals verified+promoted #11605-11606)

## 📦 Shipped to main (6)

- #11623 fix: #11616 SEO: regenerate drumsticks/cymbals brand llms mirrors — stale ex-Slayer/ex-Lamb of God band pairings (4 drummers, 2 generator scripts)
- #11622 fix: #11615 Drum-chair change: Murderdolls — Joey Jordison (deceased, co-founder) → Mike Dupke (reunion touring drummer, November 2026)
- #11619 fix: #11613 SEO batch: beginnerGuides.js proSetupShowcase — 9 locations frame departed bands as current
- #11618 fix: #11611 SEO batch: birthdays.js — 11 living drummers' band field reads as current despite verified departure
- #11617 fix: #11612 SEO: Gene Hoglan still framed as current Death/Testament in nameGeneratorData.js + gearComparisons.js
- #11614 fix: #11605 SEO: Jason Bittner's Shadows Fall tenure framed as current — root band field + pedalBrands.js + snareBrands.js + 2 mirrors

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 253h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 812h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3121h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3217h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3394h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
