# MetalForge — Digest

*Generated 2026-11-30 19:08 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **26** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **15** |
| Issues closed in window | 15 |
| Commits to `main` in window | 25 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **752** |
| Sessions | 821 |
| Page views | 1,154 |
| Engagement rate | 52.25% |
| GSC impressions | 22,103 |
| GSC clicks | 366 |
| GSC CTR | 1.66% |
| GSC avg position | 7.4 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,946 |
| Est. ad revenue / mo | **~€14.84** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (67× current) |

## 🔬 Improvement loops — are the KPIs moving?

| Loop | Now | Trend |
| --- | --- | --- |
| **L1 organic** (GSC, 1282 tracked queries) | 44 clicks · 7409 impr · CTR 0.6% · avg pos 9.8 | clicks (+18) · impr (+2566) · pos (−1.0) _(pos ↓ = better)_ |
| **L2 AI citations** (#2211) | **31/100** queries cite metalforge.io | _refreshed weekly_ |
| **L3 indexation** | sentinels (fixed top-250, trend-comparable): 222/250 indexed (±0) · rotating sample: 157/250 indexed · **full site: 2299 of 3158 sitemap URLs earned impressions (90d)** | 84 rejected-quality · 11 never-crawled |
| **L4 performance** (6 URLs, live site) | homepage 76 perf · TBT 1188ms · **worst: Album article (Sacrament drum setup) — 52 perf, LCP 11.0s** · 2/6 URLs chronically slow (score < 60 or LCP > 4s) | homepage score (±0) · TBT (+49)ms · chronic (−2) _(TBT/chronic ↓ = better)_ |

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
| Lars Ulrich — 63º aniversário | 26d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 55d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 56 | 55 | 1 |
| Check llms freshness | 10 | 0 | 10 |
| Roadie (Watcher + Implementer) | 5 | 5 | 0 |
| Health Check | 4 | 4 | 0 |
| Verify YouTube Videos | 4 | 2 | 2 |
| Daily Digest | 2 | 1 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 1 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Verify Data Modules | 2 | 1 | 1 |
| Check Sitemap Drift | 2 | 1 | 1 |
| Roadie Night Fleet | 1 | 0 | 0 |
| X Agent | 1 | 1 | 0 |
| Validate URLs | 1 | 0 | 1 |
| Check structured data | 1 | 1 | 0 |
| Perf Budget Gate | 1 | 0 | 1 |
| Check indexation health | 1 | 1 | 0 |
| Check GSC watched queries | 1 | 1 | 0 |
| Check backlink signal | 1 | 1 | 0 |
| Check LLM citations | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-11-30 00:21 (cheap pulse — 8/8 proposals verified+promoted #11312-11320)
- 2026-11-29 12:10 (daily deep run — 8/8 proposals verified+promoted #11286-11293)
- 2026-11-29 06:12 (cheap pulse — 4/5 proposals verified+promoted #11273-11276, 1 held as cross-module conflict)
- 2026-11-29 00:21 (cheap pulse — 8/8 proposals verified+promoted #11259-11268)
- 2026-11-29 18:08 (cheap pulse — 3/3 proposals verified+promoted #11298-11300)
- 2026-11-30 06:18 (cheap pulse — 5/5 proposals promoted #11321-11325, Daray root-cause sweep filed #11334/#11335)

## 📦 Shipped to main (15)

- #11366 fix: #11351 Dead duplicate data module: packages/backend/src/index.js has absorbed 58 fix-commits with zero production effect (binding rule #1 violation)
- #11365 fix: #11342 SEO: gear-history/nick-augusto.md states unhedged 'Pearl Reference 14x6.5 Brass' snare — root hedges as unverified model
- #11364 fix: #11341 SEO: gear-history/matt-greiner.md splits 2003-2008 era into fabricated sub-eras with wrong cymbals/pedal — verified single Pearl Export/Meinl/Pearl-Eliminator era
- #11363 fix: #11340 SEO: gear-history/richard-christy.md fabricates named Pearl pedal models across all 4 eras — verified Axis A Longboard since 1998
- #11362 fix: #11337 SEO: gear-history/alex-bent.md claims Axis pedal predates Trivium — verified 2021 signing, 4 years into tenure
- #11361 fix: #11339 SEO: gear-history/jocke-wallgren.md fabricates cymbal sizes + invented China cymbal — verified 18"/19" crashes, 21" ride, no China
- #11360 fix: #11338 SEO: gear-history/inferno.md FAQ claims unbroken Behemoth tenure incl. Satanica — verified 1999 departure, 2000 return
- #11358 fix: #11336 SEO: gear-history/ben-koller.md fabricates 1990-1999 founding-member era — verified 1999 join
- #11350 fix: #11334 fix(daray): root-data Vesania fabrication + wrong Vader dates (2006/2016) survive in 5 files — split 1/2
- #11349 fix: #11335 fix(daray): public/llms mirror files repeat the same Vesania/wrong-date fabrications — split 2/2 (depends on #11334)
- #11347 fix: #11325 SEO: evolution/mike-mangini.md silent on 2026 Godsmack touring role — ends at 2023 Dream Theater exit
- #11346 fix: #11323 SEO: guides/how-to-sound-like-daray.md fabricates 2003 Death Cult Armageddon chair claim, ongoing Vesania membership, and wrong stick/head brands
- #11345 fix: #11324 SEO: guides/how-to-sound-like-brann-dailor.md fabricates 3-rack-tom config — verified 5-tom (8/10/12/14/16) kit
- #11344 fix: #11322 SEO: gear-history/paul-mazurkiewicz.md Kill-era snare depth fabricated as 14x5.5" — verified 14x6.5"
- #11343 fix: #11321 SEO: guides/how-to-sound-like-kevin-talley.md fabricates floor tom dimensions (14x14/16x16 vs verified 16x14/18x16)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 96h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 654h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 2964h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3060h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3237h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
