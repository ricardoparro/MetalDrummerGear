# MetalForge — Digest

*Generated 2026-12-08 19:08 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **21** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 1 |
| PRs merged in window | **1** |
| Issues closed in window | 1 |
| Commits to `main` in window | 7 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **828** |
| Sessions | 898 |
| Page views | 1,190 |
| Engagement rate | 44.43% |
| GSC impressions | 23,038 |
| GSC clicks | 355 |
| GSC CTR | 1.54% |
| GSC avg position | 7.9 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,100 |
| Est. ad revenue / mo | **~€15.30** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (65× current) |

## 🔬 Improvement loops — are the KPIs moving?

| Loop | Now | Trend |
| --- | --- | --- |
| **L1 organic** (GSC, 1251 tracked queries) | 51 clicks · 6653 impr · CTR 0.8% · avg pos 10.0 | clicks (+7) · impr (−756) · pos (+0.2) _(pos ↓ = better)_ |
| **L2 AI citations** (#2211) | **23/100** queries cite metalforge.io | _refreshed weekly_ |
| **L3 indexation** | sentinels (fixed top-250, trend-comparable): 221/250 indexed (−1) · rotating sample: 185/250 indexed · **full site: 2301 of 3159 sitemap URLs earned impressions (90d)** | 63 rejected-quality · 8 never-crawled |
| **L4 performance** (6 URLs, live site) | homepage 73 perf · TBT 1601ms · **worst: Album article (Sacrament drum setup) — 49 perf, LCP 10.7s** · 2/6 URLs chronically slow (score < 60 or LCP > 4s) | homepage score (−3) · TBT (+413)ms · chronic (±0) _(TBT/chronic ↓ = better)_ |

> _L1/L3 are week-over-week and L4 is fortnight-over-fortnight, all from committed verifier snapshots; L2 is the weekly citation umbrella. Rising clicks / falling avg position / more indexed / higher perf score = the loops are working._

## 🔗 Backlink signal

**Referring domains (GA4 signal, 90d, clicked links only):** 18 (−2)
- Top sources: aocr.org (11) · uk.search.yahoo.com (8) · cn.bing.com (4) · ca.search.yahoo.com (3) · facebook.com (3)
_No manual GSC Links check logged yet — see `.agents/seo/backlinks-manual-log.json`._

> _The GA4 number counts domains that sent us a real click — it undercounts true backlinks (a link with zero clicks won't show) but is fully automated. GSC's actual Links report has no public API; the manual number above is the ground truth when logged._

## 📅 Event pipeline (next 67 days)

| Event | In | Page work |
| --- | --- | --- |
| Lars Ulrich — 63º aniversário | 18d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 47d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 51 | 51 | 0 |
| Verify Data Modules | 6 | 3 | 2 |
| Verify YouTube Videos | 6 | 3 | 2 |
| Check Sitemap Drift | 6 | 3 | 2 |
| Roadie (Watcher + Implementer) | 6 | 6 | 0 |
| Check llms freshness | 4 | 0 | 3 |
| Health Check | 4 | 4 | 0 |
| Perf Budget Gate | 3 | 0 | 2 |
| Daily Digest | 2 | 1 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 1 | 1 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-08 18:09 (mid-day pulse — 1/1 proposal verified+promoted #11637)
- 2026-12-08 12:10 (daily deep run — 1/1 proposal verified+promoted #11636)
- 2026-12-08 06:12 (state-confirm — anti-noise hold)
- 2026-12-08 00:18 (cheap pulse — 1/1 proposal verified+promoted #11631)
- 2026-12-07 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11625-11626)
- 2026-12-07 12:11 (daily deep run — L1/L2/L3 close-the-loop + 2/2 proposals promoted #11620-11621 + 1 L3 regression filed

## 📦 Shipped to main (1)

- #11638 fix: #11636 SEO: soundLikeGuides.js — 15 broken relatedArticles slugs causing live /articles/ 404s across 10 guide pages

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 288h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 846h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3156h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3252h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3429h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
