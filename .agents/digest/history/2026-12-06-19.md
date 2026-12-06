# MetalForge — Digest

*Generated 2026-12-06 19:08 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **22** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 2 |
| PRs merged in window | **3** |
| Issues closed in window | 3 |
| Commits to `main` in window | 7 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **820** |
| Sessions | 887 |
| Page views | 1,223 |
| Engagement rate | 44.42% |
| GSC impressions | 22,954 |
| GSC clicks | 360 |
| GSC CTR | 1.57% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,241 |
| Est. ad revenue / mo | **~€15.72** |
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
| Lars Ulrich — 63º aniversário | 20d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 49d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 51 | 51 | 0 |
| Check Sitemap Drift | 6 | 3 | 1 |
| Verify YouTube Videos | 6 | 3 | 1 |
| Verify Data Modules | 6 | 3 | 1 |
| Check llms freshness | 5 | 0 | 3 |
| Roadie (Watcher + Implementer) | 5 | 5 | 0 |
| Verify API Modules | 4 | 2 | 0 |
| Health Check | 4 | 4 | 0 |
| Perf Budget Gate | 3 | 0 | 1 |
| Daily Digest | 2 | 1 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 1 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 1 | 1 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-05 00:19 (cheap pulse — 2/2 proposals verified+promoted #11562-11563)
- 2026-12-05 06:12 (cheap pulse — 2/2 proposals promoted #11565-11566)
- 2026-12-05 12:10 (cheap pulse — 3/3 proposals verified+promoted #11570-11572)
- 2026-12-05 18:08 (mid-day pulse — 2/2 proposals verified+promoted #11577-11578)
- 2026-12-06 00:20 (cheap pulse — 8/8 proposals verified+promoted #11584-11591)
- 2026-12-06 06:12 (cheap pulse — 1/1 proposal verified+promoted #11592)

## 📦 Shipped to main (3)

- #11608 fix: #11603 SEO: pedalBrands.js + trick.md mirror pair Chris Adler with current 'Lamb of God' (departed 2019)
- #11607 fix: #11602 SEO: how-to-sound-like-shannon-larkin.md mirror has broken grammar from a wrong-file edit (unrelated #11529 fix)
- #11604 fix: #11592 SEO: soundLikeGuides.js — Shannon Larkin & Chris Adler guides frame departed bands as current (2 guides)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 240h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 798h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3108h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3204h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3381h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
