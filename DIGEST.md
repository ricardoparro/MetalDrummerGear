# MetalForge — Digest

*Generated 2026-12-11 19:10 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **21** |
| Open `seo-proposal` issues | 20 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 1 |
| PRs merged in window | **3** |
| Issues closed in window | 3 |
| Commits to `main` in window | 8 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **890** |
| Sessions | 964 |
| Page views | 1,228 |
| Engagement rate | 43.46% |
| GSC impressions | 23,933 |
| GSC clicks | 373 |
| GSC CTR | 1.56% |
| GSC avg position | 8.3 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,263 |
| Est. ad revenue / mo | **~€15.79** |
| Progress to €1000/mo | 1.6% |
| Pageviews/mo needed for €1000 | ~333,333 (63× current) |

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
| PR Merger | 50 | 50 | 0 |
| Verify YouTube Videos | 7 | 3 | 3 |
| Check Vercel Bot Rewrites | 6 | 3 | 3 |
| Verify API Modules | 6 | 3 | 3 |
| Roadie (Watcher + Implementer) | 5 | 5 | 0 |
| Check Video SEO | 5 | 0 | 5 |
| Health Check | 4 | 4 | 0 |
| Daily Digest | 2 | 1 | 0 |
| Check llms freshness | 2 | 0 | 1 |
| Verify Data Modules | 2 | 1 | 0 |
| Check Sitemap Drift | 2 | 1 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Perf Budget Gate | 1 | 0 | 0 |
| Roadie Night Fleet | 1 | 1 | 0 |
| X Agent | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-10 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11655-11656)
- 2026-12-10 12:12 (daily deep run — 1/1 proposal verified+promoted #11654)
- 2026-12-10 06:15 (cheap pulse — state-confirm anti-noise hold)
- 2026-12-10 00:21 (cheap pulse — state-confirm anti-noise hold)
- 2026-12-11 00:22 (state-confirm — anti-noise hold)
- 2026-12-11 06:15 — Promoted 2 depth proposals

## 📦 Shipped to main (3)

- #11669 fix: #11664 SEO: /drummer/<slug>/gear-history + /drummer/<slug>/endorsements singular twins emit zero ssrLinks (~142 pages)
- #11666 fix: #11663 SEO: /drummers/<slug>/endorsements (71 pages) render single-answer FAQ shell — ENDORSEMENT_TIMELINE narrative never reaches bot-facing body
- #11665 fix: #11662 SEO: /drummers/<slug>/evolution (72 pages) + /drummer/<slug>/evolution (singular) render FAQ-only shell — era narrative never reaches bot-facing body

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 360h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 918h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3228h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3324h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3501h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
