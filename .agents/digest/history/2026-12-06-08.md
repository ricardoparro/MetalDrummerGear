# MetalForge — Digest

*Generated 2026-12-06 08:12 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **10** |
| Issues closed in window | 9 |
| Commits to `main` in window | 14 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **772** |
| Sessions | 838 |
| Page views | 1,163 |
| Engagement rate | 44.63% |
| GSC impressions | 22,954 |
| GSC clicks | 360 |
| GSC CTR | 1.57% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,984 |
| Est. ad revenue / mo | **~€14.95** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (67× current) |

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
| Lars Ulrich — 63º aniversário | 20d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 49d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 30 | 26 | 4 |
| Check Sitemap Drift | 12 | 5 | 7 |
| Verify YouTube Videos | 12 | 6 | 6 |
| Verify Data Modules | 12 | 5 | 7 |
| Check llms freshness | 11 | 0 | 11 |
| Perf Budget Gate | 7 | 0 | 7 |
| Check Video SEO | 7 | 0 | 7 |
| Health Check | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| SEO Agent | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| CEO Agent | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-05 00:19 (cheap pulse — 2/2 proposals verified+promoted #11562-11563)
- 2026-12-05 06:12 (cheap pulse — 2/2 proposals promoted #11565-11566)
- 2026-12-05 12:10 (cheap pulse — 3/3 proposals verified+promoted #11570-11572)
- 2026-12-05 18:08 (mid-day pulse — 2/2 proposals verified+promoted #11577-11578)
- 2026-12-06 00:20 (cheap pulse — 8/8 proposals verified+promoted #11584-11591)
- 2026-12-06 06:12 (cheap pulse — 1/1 proposal verified+promoted #11592)

## 📦 Shipped to main (10)

- #11604 fix: #11592 SEO: soundLikeGuides.js — Shannon Larkin & Chris Adler guides frame departed bands as current (2 guides)
- #11600 fix: #11590 SEO: public/llms/genres/nu-metal.md frames Shannon Larkin as Godsmack's current drummer — retired 2024
- #11597 fix: #11587 SEO: techniques.js lists Chris Adler's band as current 'Lamb of God' at 2 locations — departed 2019, no current band documented
- #11601 fix: #11591 SEO: public/llms/genres/black.md frames Daray as current Vader drummer — departed 2008
- #11599 fix: #11589 SEO: public/llms/genres/progressive.md frames Mike Mangini as Dream Theater's current drummer (3 locations) — he left in 2023
- #11598 fix: #11588 SEO: drummerComparisons.js miscounts Jay Weinberg's Slipknot tenure as 'four albums' at 2 entries — verified three
- #11596 fix: #11586 SEO: techniques.js Gene Hoglan band field 'Death/Testament' at 5 locations self-contradicts the file's own correct 'Death' entry (Testament tenure closed 2022)
- #11595 fix: #11586 SEO: techniques.js Gene Hoglan band field 'Death/Testament' at 5 locations self-contradicts the file's own correct 'Death' entry (Testament tenure closed 2022)
- #11593 fix: #11585 SEO: techniques.js lists Mike Mangini's band as 'Dream Theater' at 13 locations — he left in 2023, now Godsmack's touring drummer
- #11594 fix: #11584 SEO: extendedBios.js Mike Portnoy still frames Sons of Apollo as current band (2017-present vs closed 2017-2023)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 229h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 787h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3097h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3193h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3370h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
