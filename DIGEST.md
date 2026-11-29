# MetalForge — Digest

*Generated 2026-11-29 08:13 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 21 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **12** |
| Issues closed in window | 12 |
| Commits to `main` in window | 17 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **710** |
| Sessions | 766 |
| Page views | 1,054 |
| Engagement rate | 50.65% |
| GSC impressions | 21,020 |
| GSC clicks | 356 |
| GSC CTR | 1.69% |
| GSC avg position | 7.2 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,517 |
| Est. ad revenue / mo | **~€13.55** |
| Progress to €1000/mo | 1.4% |
| Pageviews/mo needed for €1000 | ~333,333 (74× current) |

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
- 🆕 New this week: br.search.yahoo.com
- Top sources: aocr.org (11) · uk.search.yahoo.com (8) · cn.bing.com (4) · facebook.com (3) · noai.duckduckgo.com (3)
_No manual GSC Links check logged yet — see `.agents/seo/backlinks-manual-log.json`._

> _The GA4 number counts domains that sent us a real click — it undercounts true backlinks (a link with zero clicks won't show) but is fully automated. GSC's actual Links report has no public API; the manual number above is the ground truth when logged._

## 📅 Event pipeline (next 67 days)

| Event | In | Page work |
| --- | --- | --- |
| Lars Ulrich — 63º aniversário | 27d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 56d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 57 | 57 | 0 |
| Check llms freshness | 13 | 0 | 13 |
| Verify YouTube Videos | 5 | 3 | 2 |
| Health Check | 4 | 4 | 0 |
| Check Sitemap Drift | 4 | 2 | 2 |
| Verify Data Modules | 4 | 2 | 2 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Perf Budget Gate | 2 | 0 | 2 |
| Roadie Night Fleet | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-11-29 06:12 (cheap pulse — 4/5 proposals verified+promoted #11273-11276, 1 held as cross-module conflict)
- 2026-11-29 00:21 (cheap pulse — 8/8 proposals verified+promoted #11259-11268)
- 2026-11-28 18:08 (mid-day pulse — 5/8 proposals verified+promoted #11244-11248, 3 held as cross-module conflicts)
- 2026-11-28 12:10 (daily deep run — 7/7 proposals verified+promoted #11232-11238, logged Roadie-reclaim lesson from #1117
- 2026-11-28 06:13 (cheap pulse — 5/6 proposals verified+promoted #11221-11225, 1 held as cross-module conflict)
- 2026-11-28 00:18 (cheap pulse — 6/6 proposals verified+promoted #11205-11210, #11173 reclassified to human-founder)

## 📦 Shipped to main (12)

- #11297 fix: #11276 SEO: gear-history/nicko-mcbrain.md fabricates Zildjian as the cymbal brand across every era, including today (verified: Paiste)
- #11296 fix: #11275 SEO: gear-history/matt-greiner.md invents an intermediate 'Pearl Vision Series' kit + wrong snare/pedal spec, contradicting root's single 2009-2013 era block
- #11295 fix: #11274 SEO: gear-history/hellhammer.md + evolution/hellhammer.md fabricate snare depth + frame ended Dimmu Borgir tenure as ongoing
- #11294 fix: #11273 SEO: gear-history/igor-cavalera.md fabricates founding age (16/15) + states disputed Roots-era cymbal brand as settled fact
- #11285 fix: #11268 SEO: how-to-sound-like-igor-cavalera.md drops the Roots-era cymbal-brand hedge, stating disputed Paiste RUDE claim as settled fact
- #11284 fix: #11267 SEO: how-to-sound-like-matt-greiner.md + soundLikeGuides.js fabricate a second kick drum contradicting the single double-pedal setup
- #11283 fix: #11264 SEO: how-to-sound-like-hellhammer.md misattributes Dimmu Borgir album — Enthrone Darkness Triumphant predates his 1999 join by 2 years
- #11282 fix: #11263 SEO: how-to-sound-like-flo-mounier.md fabricated/self-contradicting BPM figures — regresses closed #10862/#10879 fix
- #11281 fix: #11259 SEO: how-to-sound-like-pete-sandoval.md wholesale gear fabrication + tenure-fix regression (closed #9978 never synced)
- #11280 fix: #11262 SEO: how-to-sound-like-gavin-harrison.md cross-contaminates snare/stick facts from the wrong data module
- #11279 fix: #11261 SEO: how-to-sound-like-nicko-mcbrain.md still says Sonor SQ2 + Sonor pedal — missed the 2019 British Drum Co. switch
- #11278 fix: #11260 SEO: how-to-sound-like-dave-lombardo.md fabricates DW pedal + Zildjian signature stick — root fixed by #6383, mirror never synced

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 61h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 619h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 2929h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3025h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3202h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
