# MetalForge — Digest

*Generated 2026-11-30 08:16 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **21** |
| Open `seo-proposal` issues | 20 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **14** |
| Issues closed in window | 14 |
| Commits to `main` in window | 21 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **724** |
| Sessions | 790 |
| Page views | 1,097 |
| Engagement rate | 52.28% |
| GSC impressions | 22,103 |
| GSC clicks | 366 |
| GSC CTR | 1.66% |
| GSC avg position | 7.4 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,701 |
| Est. ad revenue / mo | **~€14.10** |
| Progress to €1000/mo | 1.4% |
| Pageviews/mo needed for €1000 | ~333,333 (71× current) |

## 🔬 Improvement loops — are the KPIs moving?

| Loop | Now | Trend |
| --- | --- | --- |
| **L1 organic** (GSC, 929 tracked queries) | 26 clicks · 4843 impr · CTR 0.5% · avg pos 10.8 | clicks (−12) · impr (−409) · pos (±0) _(pos ↓ = better)_ |
| **L2 AI citations** (#2211) | **31/100** queries cite metalforge.io | _refreshed weekly_ |
| **L3 indexation** | sentinels (fixed top-250, trend-comparable): 222/250 indexed (−4) · rotating sample: 226/250 indexed · **full site: 2282 of 3157 sitemap URLs earned impressions (90d)** | 25 rejected-quality · 12 never-crawled |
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
| PR Merger | 58 | 57 | 1 |
| Check llms freshness | 16 | 0 | 16 |
| Health Check | 4 | 4 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Check GSC watched queries | 1 | 1 | 0 |
| Check backlink signal | 1 | 1 | 0 |
| Check LLM citations | 1 | 1 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Verify YouTube Videos | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Check broken images | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-11-30 00:21 (cheap pulse — 8/8 proposals verified+promoted #11312-11320)
- 2026-11-29 12:10 (daily deep run — 8/8 proposals verified+promoted #11286-11293)
- 2026-11-29 06:12 (cheap pulse — 4/5 proposals verified+promoted #11273-11276, 1 held as cross-module conflict)
- 2026-11-29 00:21 (cheap pulse — 8/8 proposals verified+promoted #11259-11268)
- 2026-11-29 18:08 (cheap pulse — 3/3 proposals verified+promoted #11298-11300)
- 2026-11-30 06:18 (cheap pulse — 5/5 proposals promoted #11321-11325, Daray root-cause sweep filed #11334/#11335)

## 📦 Shipped to main (14)

- #11349 fix: #11335 fix(daray): public/llms mirror files repeat the same Vesania/wrong-date fabrications — split 2/2 (depends on #11334)
- #11347 fix: #11325 SEO: evolution/mike-mangini.md silent on 2026 Godsmack touring role — ends at 2023 Dream Theater exit
- #11346 fix: #11323 SEO: guides/how-to-sound-like-daray.md fabricates 2003 Death Cult Armageddon chair claim, ongoing Vesania membership, and wrong stick/head brands
- #11345 fix: #11324 SEO: guides/how-to-sound-like-brann-dailor.md fabricates 3-rack-tom config — verified 5-tom (8/10/12/14/16) kit
- #11344 fix: #11322 SEO: gear-history/paul-mazurkiewicz.md Kill-era snare depth fabricated as 14x5.5" — verified 14x6.5"
- #11343 fix: #11321 SEO: guides/how-to-sound-like-kevin-talley.md fabricates floor tom dimensions (14x14/16x16 vs verified 16x14/18x16)
- #11333 fix: #11320 SEO: gear-history/mike-mangini.md stale 'Active: 2010-present', missing his real 2021-2023 final Dream Theater era, and silent on his current Godsmack role
- #11332 fix: #11317 SEO: gear-history/daray.md misattributes Pawel Jaroszewicz's Vader album/era (Welcome to the Morbid Reich, 2011) to Daray, plus an unsupported fabricated 'Vesania Era (2003)'
- #11331 fix: #11318 SEO: evolution/brann-dailor.md fabricates 'Meinl Mb20 & Mb8 Series' cymbal model + wrong current snare model
- #11330 fix: #11316 SEO: evolution/morgan-agren.md fabricates a continuous 'Sonor Force Series' kit since 1981 + invented Roland SPD-SX/V-Drums electronics — root says brand unconfirmed pre-2012, no electronics at all
- #11329 fix: #11315 SEO: evolution/aquiles-priester.md fabricates a 2023 Angra reunion — contradicts root's own FAQ saying he has not rejoined
- #11328 fix: #11312 SEO: evolution/kevin-talley.md fabricates an entry-level 1999-2010 Pearl Export/Zildjian/DW era + wrong tenure dates; gear-history.md self-contradicts current snare
- #11327 fix: #11313 SEO: guides/how-to-sound-like-paul-mazurkiewicz.md fabricates Tama drum kit — verified Pearl Reference
- #11326 fix: #11314 SEO: gear-history/danny-carey.md overclaims 'Sonor'/Roland specs for the 2001 Lateralus era (root: unconfirmed) + invents an undocumented 2006 '10,000 Days' era

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 85h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 644h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 2953h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3049h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3226h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
