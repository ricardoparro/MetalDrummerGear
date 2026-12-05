# MetalForge — Digest

*Generated 2026-12-05 19:08 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **22** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 2 |
| PRs merged in window | **7** |
| Issues closed in window | 6 |
| Commits to `main` in window | 11 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **823** |
| Sessions | 886 |
| Page views | 1,208 |
| Engagement rate | 45.71% |
| GSC impressions | 22,857 |
| GSC clicks | 346 |
| GSC CTR | 1.51% |
| GSC avg position | 7.9 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,177 |
| Est. ad revenue / mo | **~€15.53** |
| Progress to €1000/mo | 1.6% |
| Pageviews/mo needed for €1000 | ~333,333 (64× current) |

## 🔬 Improvement loops — are the KPIs moving?

| Loop | Now | Trend |
| --- | --- | --- |
| **L1 organic** (GSC, 1282 tracked queries) | 44 clicks · 7409 impr · CTR 0.6% · avg pos 9.8 | clicks (+18) · impr (+2566) · pos (−1.0) _(pos ↓ = better)_ |
| **L2 AI citations** (#2211) | **31/100** queries cite metalforge.io | _refreshed weekly_ |
| **L3 indexation** | sentinels (fixed top-250, trend-comparable): 222/250 indexed (±0) · rotating sample: 157/250 indexed · **full site: 2299 of 3158 sitemap URLs earned impressions (90d)** | 84 rejected-quality · 11 never-crawled |
| **L4 performance** (6 URLs, live site) | homepage 73 perf · TBT 1601ms · **worst: Album article (Sacrament drum setup) — 49 perf, LCP 10.7s** · 2/6 URLs chronically slow (score < 60 or LCP > 4s) | homepage score (−3) · TBT (+413)ms · chronic (±0) _(TBT/chronic ↓ = better)_ |

> _L1/L3 are week-over-week and L4 is fortnight-over-fortnight, all from committed verifier snapshots; L2 is the weekly citation umbrella. Rising clicks / falling avg position / more indexed / higher perf score = the loops are working._

## 🔗 Backlink signal

**Referring domains (GA4 signal, 90d, clicked links only):** 20 (±0)
- 🆕 New this week: msn.com, se.search.yahoo.com
- Top sources: aocr.org (11) · uk.search.yahoo.com (8) · cn.bing.com (4) · facebook.com (3) · noai.duckduckgo.com (3)
_No manual GSC Links check logged yet — see `.agents/seo/backlinks-manual-log.json`._

> _The GA4 number counts domains that sent us a real click — it undercounts true backlinks (a link with zero clicks won't show) but is fully automated. GSC's actual Links report has no public API; the manual number above is the ground truth when logged._

## 📅 Event pipeline (next 67 days)

| Event | In | Page work |
| --- | --- | --- |
| Lars Ulrich — 63º aniversário | 21d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 50d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 44 | 44 | 0 |
| Check Sitemap Drift | 10 | 5 | 3 |
| Verify YouTube Videos | 10 | 5 | 3 |
| Verify Data Modules | 10 | 5 | 3 |
| Perf Budget Gate | 5 | 0 | 3 |
| Check llms freshness | 5 | 0 | 3 |
| Roadie (Watcher + Implementer) | 4 | 4 | 0 |
| Health Check | 3 | 3 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 1 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Roadie Night Fleet | 1 | 1 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-05 00:19 (cheap pulse — 2/2 proposals verified+promoted #11562-11563)
- 2026-12-04 12:10 (daily deep run — 8/8 proposals verified+promoted #11539-11546)
- 2026-12-04 06:12 (cheap pulse — 4/4 proposals verified+promoted #11533-11536)
- 2026-12-04 00:26 (cheap pulse — 2/2 proposals verified+promoted #11529-11530)
- 2026-12-04 18:08 (mid-day pulse — 2/2 proposals promoted #11551-11552)
- 2026-12-05 06:12 (cheap pulse — 2/2 proposals promoted #11565-11566)

## 📦 Shipped to main (7)

- #11581 fix: #11572 SEO: flat 'band:' metadata field stale for Gene Hoglan + Martin Axenrot across endorsementNews.js and soundLikeGuides.js (4 one-line fixes)
- #11580 fix: #11571 SEO: extendedBios.js Gene Hoglan — bands array omits Dark Angel 2013 rejoin (his current band), metaDescription stale '(Testament) plays'
- #11579 fix: #11570 SEO: extendedBios.js Martin Axenrot bio presents Opeth as current band — FAQ actively asserts false 'current Opeth drummer' fact
- #11576 fix: #11569 event: page for Sean Reinert — 7º aniversário de death-anniversary (2027-01-24)
- #11575 fix: #11566 SEO: genreGearGuides.js wrongly dates Gene Hoglan's Dark Angel return to 2008 (verified: 2013)
- #11574 fix: #11565 SEO: api/drummers/index.js root 'band' field still omits current band for 3 more drummers (#11562 follow-up)
- #11573 fix: #11565 SEO: api/drummers/index.js root 'band' field still omits current band for 3 more drummers (#11562 follow-up)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 216h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 774h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3084h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3180h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3357h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
