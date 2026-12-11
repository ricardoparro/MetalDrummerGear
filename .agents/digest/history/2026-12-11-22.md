# MetalForge — Digest

*Generated 2026-12-11 22:49 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 19 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **2** |
| Issues closed in window | 2 |
| Commits to `main` in window | 9 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **913** |
| Sessions | 991 |
| Page views | 1,257 |
| Engagement rate | 43.39% |
| GSC impressions | 23,933 |
| GSC clicks | 373 |
| GSC CTR | 1.56% |
| GSC avg position | 8.3 |

## Instrument performance
2026-12-02 – 2026-12-08 vs previous seven days. Selected paths only. — means unavailable.

| Section | Views | Prior views | Users | Clicks | Prior clicks | Impressions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 55 | 69 | 43 | 1 | 1 | 17 |
| Drum directory | 31 | 22 | 7 | 0 | 0 | 5 |
| Drummer profiles | 176 | 207 | 134 | 96 | 94 | 5585 |
| Guitar | 0 | 0 | 0 | 0 | 0 | 0 |

Homepage selections • drums 0 • guitar 0

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,387 |
| Est. ad revenue / mo | **~€16.16** |
| Progress to €1000/mo | 1.6% |
| Pageviews/mo needed for €1000 | ~333,333 (62× current) |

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
| Lars Ulrich — 63º aniversário | 15d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 44d | _awaiting scanner run_ |
| Dave Lombardo — 62º aniversário | 67d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 49 | 49 | 0 |
| Verify YouTube Videos | 6 | 4 | 2 |
| Check Sitemap Drift | 4 | 3 | 1 |
| Check Video SEO | 4 | 1 | 3 |
| Health Check | 4 | 4 | 0 |
| Roadie (Watcher + Implementer) | 4 | 4 | 0 |
| Perf Budget Gate | 3 | 1 | 1 |
| Verify Data Modules | 3 | 2 | 1 |
| SEO Agent | 3 | 2 | 0 |
| Verify API Modules | 3 | 2 | 1 |
| Check Vercel Bot Rewrites | 3 | 2 | 1 |
| Daily Digest | 2 | 1 | 0 |
| Deploy to Production (batched) | 2 | 2 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Validate Workflow Permissions | 1 | 1 | 0 |
| Check llms freshness | 1 | 0 | 1 |
| Roadie Night Fleet | 1 | 1 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-10 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11655-11656)
- 2026-12-10 12:12 (daily deep run — 1/1 proposal verified+promoted #11654)
- 2026-12-10 06:15 (cheap pulse — state-confirm anti-noise hold)
- 2026-12-10 00:21 (cheap pulse — state-confirm anti-noise hold)
- 2026-12-11 00:22 (state-confirm — anti-noise hold)
- 2026-12-11 06:15 — Promoted 2 depth proposals

## 📦 Shipped to main (2)

- #11672 fix: #11668 SEO: Chris Adler's Mapex snare materials still say "(Lamb of God)" present-tense — snareBrands.js + 2 derived mirrors contradict the file's own correct drummer table
- #11669 fix: #11664 SEO: /drummer/<slug>/gear-history + /drummer/<slug>/endorsements singular twins emit zero ssrLinks (~142 pages)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 363h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 922h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3231h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3327h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3505h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
