# MetalForge — Digest

*Generated 2026-12-03 08:18 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **20** |
| Open `seo-proposal` issues | 21 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **10** |
| Issues closed in window | 9 |
| Commits to `main` in window | 14 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **712** |
| Sessions | 778 |
| Page views | 1,134 |
| Engagement rate | 50.26% |
| GSC impressions | 23,418 |
| GSC clicks | 361 |
| GSC CTR | 1.54% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,860 |
| Est. ad revenue / mo | **~€14.58** |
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
| Lars Ulrich — 63º aniversário | 23d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 52d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 23 | 23 | 0 |
| Verify YouTube Videos | 16 | 8 | 8 |
| Check Sitemap Drift | 14 | 7 | 7 |
| Verify Data Modules | 14 | 7 | 7 |
| Check llms freshness | 8 | 0 | 8 |
| Perf Budget Gate | 8 | 0 | 8 |
| Check Video SEO | 8 | 0 | 8 |
| Health Check | 2 | 2 | 0 |
| Daily Digest | 1 | 0 | 0 |
| Roadie (Watcher + Implementer) | 1 | 1 | 0 |
| Loop Watchdog | 1 | 1 | 0 |
| SEO Agent | 1 | 1 | 0 |
| Prune Proposals | 1 | 1 | 0 |
| CEO Agent | 1 | 1 | 0 |
| Deploy to Production (batched) | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-03 06:17 — cheap pulse, 3/4 proposals promoted, 1 parked as founder-review
- 2026-12-03 00:26 (cheap pulse — 6/6 proposals verified+promoted #11480-11487)
- 2026-12-02 12:14 (cheap pulse — 6/6 proposals verified+promoted #11449-11456)
- 2026-12-02 06:16 (cheap pulse — 8/8 proposals verified+promoted #11433-11440)
- 2026-12-02 00:23 (cheap pulse — 8/8 proposals verified+promoted #11425-11432)
- 2026-12-02 18:15 (mid-day pulse — 6/7 proposals verified+promoted #11467-11472, 1 closed on verification failure)

## 📦 Shipped to main (10)

- #11522 fix: #11505 SEO: gearPriceHistory.js Dirk Verbeuren snare item name still 'Tama Signature Series Dirk Verbeuren Snare' — verified product is 'Tama S.L.P. Dynamic Bronze'
- #11521 fix: #11504 SEO: drummerEvolution.js Shannon Larkin — 3 era blocks still say Sabian HHX/mixed, verified AAX-only since 2002
- #11520 fix: #11503 SEO: drummerEvolution.js Gene Hoglan 'Death & SYL Founding Era' still says Sabian HH Series — verified AAX since 1991
- #11515 fix: #11487 SEO: licks/raymond-herrera.js characterizes his double-bass technique as constant/relentless 'machine-gun' — root explicitly documents the opposite 'stop-go' signature style
- #11514 fix: #11486 SEO: licks/nick-menza.js fabricates 'Yamaha Double Bass Pedal' in all 6 entries — never attested anywhere, root sources disagree with each other too
- #11513 fix: #11486 SEO: licks/nick-menza.js fabricates 'Yamaha Double Bass Pedal' in all 6 entries — never attested anywhere, root sources disagree with each other too
- #11510 fix: #11484 SEO: licks/chris-adler.js still fabricates 'Mapex Black Panther Kit' + 'Trick Pro1-V Bigfoot Double Pedal' on the 2012/2015 entries — closed #7495 explicitly scoped them out
- #11509 fix: #11481 SEO: metalSongsBpm.js credits Amon Amarth's 'Deceiver of the Gods' (2013) to Jocke Wallgren — recorded by Fredrik Andersson
- #11508 fix: #11482 SEO: gearIndex.js has 2 stale entries never re-synced after api/drummers/index.js verified-gear fixes (Shannon Larkin, Inferno)
- #11507 fix: #11480 SEO: metalSongsBpm.js credits Korn's 'Coming Undone' (2005) to Ray Luzier — recorded by David Silveria

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 157h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 716h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3025h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3121h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3298h)_

---

_Next refresh: 19:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
