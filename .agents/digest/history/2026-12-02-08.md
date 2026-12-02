# MetalForge — Digest

*Generated 2026-12-02 08:18 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 21 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **16** |
| Issues closed in window | 16 |
| Commits to `main` in window | 21 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **741** |
| Sessions | 799 |
| Page views | 1,132 |
| Engagement rate | 50.19% |
| GSC impressions | 23,322 |
| GSC clicks | 376 |
| GSC CTR | 1.61% |
| GSC avg position | 7.7 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,851 |
| Est. ad revenue / mo | **~€14.55** |
| Progress to €1000/mo | 1.5% |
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
| Lars Ulrich — 63º aniversário | 24d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 53d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| Verify YouTube Videos | 19 | 10 | 9 |
| Check Sitemap Drift | 18 | 9 | 9 |
| Verify Data Modules | 18 | 9 | 9 |
| PR Merger | 16 | 16 | 0 |
| Check llms freshness | 10 | 0 | 10 |
| Perf Budget Gate | 9 | 0 | 9 |
| Verify API Modules | 2 | 1 | 1 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| SEO Agent | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Health Check | 1 | 1 | 0 |
| CEO Agent | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-02 06:16 (cheap pulse — 8/8 proposals verified+promoted #11433-11440)
- 2026-12-01 00:30 (cheap pulse — 8/8 proposals verified+promoted #11372-11378/#11380)
- 2026-12-01 06:17 (cheap pulse — 8/8 proposals verified+promoted #11381-11388)
- 2026-12-01 18:13 (cheap pulse — 5/5 proposals verified+promoted #11411-11415)
- 2026-12-01 12:15 (daily deep run — 3/3 proposals verified+promoted #11398-11400)
- 2026-12-02 00:23 (cheap pulse — 8/8 proposals verified+promoted #11425-11432)

## 📦 Shipped to main (16)

- #11465 fix: #11440 SEO: endorsementNews.js nicko-mcbrain British Drum Co. 'since 2019' contradicts drummerEvolution.js's Senjutsu-on-Sonor account
- #11464 fix: #11439 SEO: endorsementNews.js ben-koller Starclassic upgrade year self-contradicts (2017 vs its own 2004 timeline entry)
- #11463 fix: #11437 SEO: endorsementNews.js brann-dailor hardware dated 2010s, verified Tama Speed Cobra switch is 2021
- #11462 fix: #11438 SEO: endorsementNews.js alex-rudinger band field stale 'The Faceless', never synced after api/drummers/index.js's Trivium fix
- #11460 fix: #11436 SEO: endorsementNews.js frost sticks model incomplete — plain '5B' vs verified 'American Classic Extreme 5B'
- #11459 fix: #11435 SEO: endorsementNews.js richard-christy 'band' field presents disbanded Death (ended 2001) as current
- #11458 fix: #11434 SEO: Pete Sandoval 'band' field presents ended Morbid Angel tenure as current in 2 files
- #11457 fix: #11433 SEO: endorsementNews.js lars-ulrich Tama 'since' date contradicts its own timeline (1986 vs 1984)
- #11448 fix: #11432 SEO: endorsementNews.js shannon-larkin presents ended 2002-2024 Godsmack gear as current
- #11447 fix: #11431 SEO: endorsementNews.js scott-travis sticks dated vague '2000s', verified since 1989
- #11446 fix: #11429 SEO: drummerEvolution.js mario-duplantier current-era heads wrong (Ahead vs verified Remo)
- #11445 fix: #11430 SEO: endorsementNews.js ryan-van-poederooyen hardware timeline mislabels first 2009 deal as a 2011 renewal
- #11444 fix: #11428 SEO: endorsementNews.js martin-axenrot presents ended 2006-2021 Opeth gear as current
- #11443 fix: #11425 SEO: vinnie-paul.md FAQ contradicts itself on ddrum signature kit
- #11442 fix: #11427 SEO: endorsementNews.js nick-barker band field omits ended Dimmu Borgir tenure
- _+1 more_

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 133h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 692h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3001h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3097h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3274h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
