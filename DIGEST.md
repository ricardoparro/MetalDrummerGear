# MetalForge — Digest

*Generated 2026-12-02 19:12 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **26** |
| Open `seo-proposal` issues | 21 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 10 |
| PRs merged in window | **15** |
| Issues closed in window | 15 |
| Commits to `main` in window | 21 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **767** |
| Sessions | 832 |
| Page views | 1,169 |
| Engagement rate | 50.00% |
| GSC impressions | 23,322 |
| GSC clicks | 376 |
| GSC CTR | 1.61% |
| GSC avg position | 7.7 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,010 |
| Est. ad revenue / mo | **~€15.03** |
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
| Lars Ulrich — 63º aniversário | 24d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 53d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 36 | 36 | 0 |
| Verify YouTube Videos | 15 | 8 | 7 |
| Check Sitemap Drift | 14 | 7 | 7 |
| Verify API Modules | 10 | 5 | 5 |
| Check llms freshness | 7 | 0 | 7 |
| Roadie (Watcher + Implementer) | 4 | 4 | 0 |
| Verify Data Modules | 4 | 2 | 2 |
| Health Check | 3 | 3 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Perf Budget Gate | 2 | 0 | 2 |
| X Agent | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| SEO Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-02 12:14 (cheap pulse — 6/6 proposals verified+promoted #11449-11456)
- 2026-12-02 06:16 (cheap pulse — 8/8 proposals verified+promoted #11433-11440)
- 2026-12-01 00:30 (cheap pulse — 8/8 proposals verified+promoted #11372-11378/#11380)
- 2026-12-01 06:17 (cheap pulse — 8/8 proposals verified+promoted #11381-11388)
- 2026-12-01 18:13 (cheap pulse — 5/5 proposals verified+promoted #11411-11415)
- 2026-12-01 12:15 (daily deep run — 3/3 proposals verified+promoted #11398-11400)

## 📦 Shipped to main (15)

- #11479 fix: #11456 SEO: Raymond Herrera api/drummers/index.js Fear Factory tenure still '1990��2009' — bands.js + 2 closed sibling-file fixes verify 2006 (2009 is Gene Hoglan's separate stint)
- #11478 fix: #11456 SEO: Raymond Herrera api/drummers/index.js Fear Factory tenure still '1990–2009' — bands.js + 2 closed sibling-file fixes verify 2006 (2009 is Gene Hoglan's separate stint)
- #11477 fix: #11455 SEO: Sean Reinert api/drummers/index.js Death tenure still '1989–1991' — bands.js + 3 closed sibling-file fixes verify 1991-1992
- #11476 fix: #11454 SEO: Nick Menza api/drummers/index.js endorsements array self-contradicts the record's own verified gear field (Tama/Zildjian vs Pearl/Sabian/Vater)
- #11475 fix: #11453 SEO: Igor Cavalera api/drummers/index.js endorsements array self-contradicts the record's own verified gear field (Tama/Paiste vs Yamaha/Zildjian)
- #11474 fix: #11450 SEO: endorsementNews.js dave-lombardo timeline has zero entries for his verified Tama drums switch (currentEndorsements already says Tama)
- #11473 fix: #11449 SEO: endorsementNews.js matt-greiner Vic Firth signature stick year self-contradicts drummerEvolution.js by ~4-8 years
- #11465 fix: #11440 SEO: endorsementNews.js nicko-mcbrain British Drum Co. 'since 2019' contradicts drummerEvolution.js's Senjutsu-on-Sonor account
- #11464 fix: #11439 SEO: endorsementNews.js ben-koller Starclassic upgrade year self-contradicts (2017 vs its own 2004 timeline entry)
- #11463 fix: #11437 SEO: endorsementNews.js brann-dailor hardware dated 2010s, verified Tama Speed Cobra switch is 2021
- #11462 fix: #11438 SEO: endorsementNews.js alex-rudinger band field stale 'The Faceless', never synced after api/drummers/index.js's Trivium fix
- #11460 fix: #11436 SEO: endorsementNews.js frost sticks model incomplete — plain '5B' vs verified 'American Classic Extreme 5B'
- #11459 fix: #11435 SEO: endorsementNews.js richard-christy 'band' field presents disbanded Death (ended 2001) as current
- #11458 fix: #11434 SEO: Pete Sandoval 'band' field presents ended Morbid Angel tenure as current in 2 files
- #11457 fix: #11433 SEO: endorsementNews.js lars-ulrich Tama 'since' date contradicts its own timeline (1986 vs 1984)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 144h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 702h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3012h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3108h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3285h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
