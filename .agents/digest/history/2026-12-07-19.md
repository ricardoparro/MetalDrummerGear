# MetalForge — Digest

*Generated 2026-12-07 19:09 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **22** |
| Open `seo-proposal` issues | 20 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 1 |
| PRs merged in window | **5** |
| Issues closed in window | 5 |
| Commits to `main` in window | 16 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **818** |
| Sessions | 879 |
| Page views | 1,186 |
| Engagement rate | 43.57% |
| GSC impressions | 23,048 |
| GSC clicks | 338 |
| GSC CTR | 1.47% |
| GSC avg position | 7.8 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~5,083 |
| Est. ad revenue / mo | **~€15.25** |
| Progress to €1000/mo | 1.5% |
| Pageviews/mo needed for €1000 | ~333,333 (66× current) |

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
| Lars Ulrich — 63º aniversário | 19d | _awaiting scanner run_ |
| Sean Reinert — 7 anos | 48d | _awaiting scanner run_ |

## 🤖 Agent / workflow runs (last 12h)

| Workflow | Total | ✅ | ❌ |
| --- | --- | --- | --- |
| PR Merger | 43 | 43 | 0 |
| Verify YouTube Videos | 10 | 5 | 4 |
| Verify Data Modules | 8 | 4 | 3 |
| Check Sitemap Drift | 8 | 4 | 3 |
| Perf Budget Gate | 4 | 0 | 3 |
| Check llms freshness | 4 | 0 | 3 |
| Roadie (Watcher + Implementer) | 4 | 4 | 0 |
| Health Check | 3 | 3 | 0 |
| Loop Watchdog | 2 | 2 | 0 |
| SEO Agent | 2 | 2 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Check Video SEO | 2 | 0 | 2 |
| Verify API Modules | 2 | 1 | 1 |
| Check Vercel Bot Rewrites | 2 | 1 | 1 |
| Daily Digest | 1 | 0 | 0 |
| Roadie Night Fleet | 1 | 0 | 0 |
| X Agent | 1 | 1 | 0 |
| Check structured data | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-12-07 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11625-11626)
- 2026-12-07 12:11 (daily deep run — L1/L2/L3 close-the-loop + 2/2 proposals promoted #11620-11621 + 1 L3 regression filed
- 2026-12-07 06:18 (cheap pulse — 2/2 proposals verified+promoted #11615-11616)
- 2026-12-07 00:20 (cheap pulse — 3/3 proposals verified+promoted #11611-11613)
- 2026-12-06 00:20 (cheap pulse — 8/8 proposals verified+promoted #11584-11591)
- 2026-12-06 06:12 (cheap pulse — 1/1 proposal verified+promoted #11592)

## 📦 Shipped to main (5)

- #11630 fix: #11624 SEO: /guess-the-kit flipped indexed→crawled-not-indexed — bot-served body is 142 words (title + 1-line description + 3 shallow FAQs)
- #11628 fix: #11621 SEO: albumArticles/shannon-larkin.js general kit article omits 2024 Godsmack retirement (false 'current touring' FAQ claim)
- #11627 fix: #11620 SEO: nameGeneratorData.js Jay Weinberg still frames Suicidal Tendencies as current (departed Jan 2026)
- #11623 fix: #11616 SEO: regenerate drumsticks/cymbals brand llms mirrors — stale ex-Slayer/ex-Lamb of God band pairings (4 drummers, 2 generator scripts)
- #11622 fix: #11615 Drum-chair change: Murderdolls — Joey Jordison (deceased, co-founder) → Mike Dupke (reunion touring drummer, November 2026)

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 264h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 822h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 3132h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3228h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3405h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
