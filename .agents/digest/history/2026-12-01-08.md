# MetalForge — Digest

*Generated 2026-12-01 08:18 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 16 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **18** |
| Issues closed in window | 17 |
| Commits to `main` in window | 23 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **738** |
| Sessions | 800 |
| Page views | 1,124 |
| Engagement rate | 51.00% |
| GSC impressions | 22,771 |
| GSC clicks | 386 |
| GSC CTR | 1.70% |
| GSC avg position | 7.5 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,817 |
| Est. ad revenue / mo | **~€14.45** |
| Progress to €1000/mo | 1.4% |
| Pageviews/mo needed for €1000 | ~333,333 (69× current) |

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
| Lars Ulrich — 63º aniversário | 25d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 54d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| Verify YouTube Videos | 19 | 10 | 9 |
| Check Sitemap Drift | 18 | 9 | 9 |
| Verify Data Modules | 18 | 9 | 9 |
| PR Merger | 17 | 17 | 0 |
| Check llms freshness | 10 | 1 | 9 |
| Perf Budget Gate | 9 | 0 | 9 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| SEO Agent | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Health Check | 1 | 1 | 0 |
| CEO Agent | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |
| Check performance (L4) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-11-30 00:21 (cheap pulse — 8/8 proposals verified+promoted #11312-11320)
- 2026-11-30 06:18 (cheap pulse — 5/5 proposals promoted #11321-11325, Daray root-cause sweep filed #11334/#11335)
- 2026-11-30 12:16 — daily deep run: L1/L2/L3 weekly refresh closed out, 7 proposals promoted, dead duplicate data module 
- 2026-11-30 18:10 — mid-day pulse: 6/6 proposals verified+promoted #11352-11357
- 2026-12-01 00:30 (cheap pulse — 8/8 proposals verified+promoted #11372-11378/#11380)
- 2026-12-01 06:17 (cheap pulse — 8/8 proposals verified+promoted #11381-11388)

## 📦 Shipped to main (18)

- #11410 fix: #11397 📉 L4 Performance Watch — 6 regressed · 2 chronically slow
- #11409 fix: #11397 📉 L4 Performance Watch — 6 regressed · 2 chronically slow
- #11405 fix: #11384 SEO: jay-weinberg.md endorsements — presents Suicidal Tendencies as current band, departed Jan 2026 per bands.js
- #11408 fix: #11388 SEO: tim-yeung.md endorsements — claims gear 'maintained through Kingdoms Disdained (2017)', album recorded by Scott Fuller per bands.js
- #11407 fix: #11386 SEO: nick-menza.md endorsements — fabricates Tama Camco/Iron Cobra hardware, root says Pearl Eliminator Double Pedal
- #11406 fix: #11387 SEO: ryan-van-poederooyen.md endorsements — dates Pearl/Sabian deal to 2002, root hedges as undocumented until 2009
- #11404 fix: #11385 SEO: mike-mangini.md endorsements — presents Dream Theater as current band, left 2023 + now Godsmack per bands.js
- #11403 fix: #11383 SEO: daray.md endorsements — fabricates 'replaced Hellhammer' in Dimmu Borgir, root says Tony Laureano
- #11402 fix: #11382 SEO: bill-ward.md endorsements — stale Pro-Mark sticks claim, contradicts #11369's Ludwig 2B Hickory fix
- #11401 fix: #11381 SEO: aquiles-priester.md endorsements — wrong Angra join year (2000 vs verified 2001)
- #11396 fix: #11377 SEO: gear-history/frost.md snare depth wrong — 14x6" vs verified 14x5.5" (api/drummers/index.js + snares.js)
- #11395 fix: #11380 SEO: gear-history/george-kollias.md era end-year off by one (2014 vs root's 2015) + do-not-re-flip note on Vic Firth signature claim
- #11394 fix: #11378 SEO: gear-history/gavin-harrison.md invents a 2018/Dissolution date for the 12" Protean snare — root says 2016, no album tie
- #11393 fix: #11376 SEO: gear-history/derek-roddy.md fabricates brands for 2 pre-2008 eras root explicitly hedges as undocumented
- #11392 fix: #11375 SEO: gear-history/daniel-erlandsson.md Wages of Sin-era (2001) gear block is wholesale fabricated vs root
- _+3 more_

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 109h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 668h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 2977h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3073h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3250h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
