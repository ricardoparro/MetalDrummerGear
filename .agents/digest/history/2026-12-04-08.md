# MetalForge — Digest

*Generated 2026-12-04 08:14 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 25 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **6** |
| Issues closed in window | 6 |
| Commits to `main` in window | 10 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **728** |
| Sessions | 783 |
| Page views | 1,111 |
| Engagement rate | 48.79% |
| GSC impressions | 19,096 |
| GSC clicks | 291 |
| GSC CTR | 1.52% |
| GSC avg position | 7.9 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,761 |
| Est. ad revenue / mo | **~€14.28** |
| Progress to €1000/mo | 1.4% |
| Pageviews/mo needed for €1000 | ~333,333 (70× current) |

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
| Lars Ulrich — 63º aniversário | 22d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 51d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 43 | 43 | 0 |
| Verify YouTube Videos | 11 | 6 | 5 |
| Verify Data Modules | 10 | 5 | 5 |
| Check Sitemap Drift | 10 | 5 | 5 |
| Check llms freshness | 7 | 0 | 7 |
| Perf Budget Gate | 5 | 0 | 5 |
| Health Check | 3 | 3 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-04 06:12 (cheap pulse — 4/4 proposals verified+promoted #11533-11536)
- 2026-12-04 00:26 (cheap pulse — 2/2 proposals verified+promoted #11529-11530)
- 2026-12-03 18:11 (mid-day pulse — 2/2 proposals promoted #11523-11524)
- 2026-12-03 12:13 (daily deep run — 4/5 proposals promoted, 1 parked as founder-review)
- 2026-12-03 06:17 — cheap pulse, 3/4 proposals promoted, 1 parked as founder-review
- 2026-12-03 00:26 (cheap pulse — 6/6 proposals verified+promoted #11480-11487)

## 📦 Shipped to main (6)

- #11550 fix: #11536 SEO: Mike Portnoy / Sons of Apollo stale framing survives in 2 guides/*.md mirrors — source genreGearGuides.js was already fixed by closed #10634, mirrors never regenerated
- #11549 fix: #11535 SEO: Jay Weinberg still tagged 'Suicidal Tendencies' (no departure note) across 2 genreGearGuides.js entries + 3 guides/*.md mirrors — left Jan 2026, Xavier Ware now current
- #11548 fix: #11534 SEO: Martin Axenrot — stale 'Opeth' band tag + fabricated Sonor SQ2 dual-bass-drum setup surviving in 2 guides/*.md mirrors (both facts already fixed at root)
- #11547 fix: #11533 SEO: Paul Bostaph 'Slayer/Testament' bare band tag in genreGearGuides.js — both bands have moved on (Slayer disbanded 2019, Testament's current drummer is Chris Dovas since 2023)
- #11538 fix: #11529 SEO: genreGearGuides.js + guides mirrors still credit Shannon Larkin to 'Godsmack' with no departure qualifier (retired 2024)
- #11537 fix: #11530 SEO: genreGearGuides.js — 10 of 11 Mike Mangini 'Godsmack' entries self-contradict explicit Dream Theater-specific prose (incomplete #9609 fix)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 181h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 739h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3049h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3145h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3322h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
