# MetalForge — Digest

*Generated 2026-12-03 19:10 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **22** |
| Open `seo-proposal` issues | 21 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **7** |
| Issues closed in window | 7 |
| Commits to `main` in window | 13 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **760** |
| Sessions | 828 |
| Page views | 1,191 |
| Engagement rate | 50.00% |
| GSC impressions | 23,418 |
| GSC clicks | 361 |
| GSC CTR | 1.54% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,104 |
| Est. ad revenue / mo | **~€15.31** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (65× current) |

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
| Lars Ulrich — 63º aniversário | 23d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 52d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 49 | 49 | 0 |
| Verify YouTube Videos | 7 | 3 | 4 |
| Check llms freshness | 6 | 0 | 6 |
| Verify Data Modules | 6 | 3 | 3 |
| Check Sitemap Drift | 6 | 3 | 3 |
| Roadie (Watcher + Implementer) | 5 | 5 | 0 |
| Health Check | 4 | 4 | 0 |
| Check Video SEO | 4 | 0 | 4 |
| Perf Budget Gate | 3 | 0 | 3 |
| Daily Digest | 2 | 1 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 1 | 0 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-03 18:11 (mid-day pulse — 2/2 proposals promoted #11523-11524)
- 2026-12-03 12:13 (daily deep run — 4/5 proposals promoted, 1 parked as founder-review)
- 2026-12-03 06:17 — cheap pulse, 3/4 proposals promoted, 1 parked as founder-review
- 2026-12-03 00:26 (cheap pulse — 6/6 proposals verified+promoted #11480-11487)
- 2026-12-02 12:14 (cheap pulse — 6/6 proposals verified+promoted #11449-11456)
- 2026-12-02 06:16 (cheap pulse — 8/8 proposals verified+promoted #11433-11440)

## 📦 Shipped to main (7)

- #11528 fix: #11518 SEO: genres/metalcore.md credits Chris Adler to Lamb of God with no departure indication — Art Cruz has been the drummer since 2019
- #11527 fix: #11519 SEO: genres/hardcore.md credits Jay Weinberg to 'Suicidal Tendencies / ex-Slipknot' — he left Suicidal Tendencies in Jan 2026 too, no current band
- #11526 fix: #11517 SEO: techniques.js groove-drumming entry still credits Eloy Casagrande to Sepultura — he joined Slipknot in 2024
- #11525 fix: #11516 SEO: Igor Cavalera stale 'Sepultura' band attribution in techniques.js + genres/groove.md + genres/thrash.md (current band is Cavalera Conspiracy)
- #11522 fix: #11505 SEO: gearPriceHistory.js Dirk Verbeuren snare item name still 'Tama Signature Series Dirk Verbeuren Snare' — verified product is 'Tama S.L.P. Dynamic Bronze'
- #11521 fix: #11504 SEO: drummerEvolution.js Shannon Larkin — 3 era blocks still say Sabian HHX/mixed, verified AAX-only since 2002
- #11520 fix: #11503 SEO: drummerEvolution.js Gene Hoglan 'Death & SYL Founding Era' still says Sabian HH Series — verified AAX since 1991

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 168h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 726h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3036h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3132h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3309h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
