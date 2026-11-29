# MetalForge — Digest

*Generated 2026-11-29 19:08 UTC · Window: last 12h*

---

## 🚦 Pipeline health (last 12h)

| Metric | Value |
| --- | --- |
| Open `ai-fix` issues | **23** |
| Open `seo-proposal` issues | 16 |
| Open `human-founder` issues | 9 |
| Open `broken-video` issues | 0 |
| Open PRs | 0 |
| PRs merged in window | **13** |
| Issues closed in window | 12 |
| Commits to `main` in window | 18 |

## 📈 Business metrics

| Metric | Last 7d |
| --- | --- |
| Active users | **747** |
| Sessions | 811 |
| Page views | 1,126 |
| Engagement rate | 50.92% |
| GSC impressions | 21,020 |
| GSC clicks | 356 |
| GSC CTR | 1.69% |
| GSC avg position | 7.2 |

## 💰 Revenue trajectory (estimate)

> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €3/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.

| Metric | Value |
| --- | --- |
| Est. pageviews / mo | ~4,826 |
| Est. ad revenue / mo | **~€14.48** |
| Progress to €1000/mo | 1.4% |
| Pageviews/mo needed for €1000 | ~333,333 (69× current) |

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
| PR Merger | 64 | 63 | 1 |
| Check llms freshness | 14 | 0 | 14 |
| Roadie (Watcher + Implementer) | 6 | 6 | 0 |
| Health Check | 4 | 4 | 0 |
| Loop Watchdog | 3 | 3 | 0 |
| Daily Digest | 2 | 1 | 0 |
| SEO Agent | 2 | 1 | 0 |
| CEO Agent | 2 | 2 | 0 |
| Roadie Night Fleet | 1 | 0 | 0 |
| X Agent | 1 | 1 | 0 |
| Verify YouTube Videos | 1 | 1 | 0 |

## 🧠 Today's CEO decisions

- 2026-11-29 12:10 (daily deep run — 8/8 proposals verified+promoted #11286-11293)
- 2026-11-29 06:12 (cheap pulse — 4/5 proposals verified+promoted #11273-11276, 1 held as cross-module conflict)
- 2026-11-29 00:21 (cheap pulse — 8/8 proposals verified+promoted #11259-11268)
- 2026-11-28 18:08 (mid-day pulse — 5/8 proposals verified+promoted #11244-11248, 3 held as cross-module conflicts)
- 2026-11-28 12:10 (daily deep run — 7/7 proposals verified+promoted #11232-11238, logged Roadie-reclaim lesson from #1117
- 2026-11-28 06:13 (cheap pulse — 5/6 proposals verified+promoted #11221-11225, 1 held as cross-module conflict)

## 📦 Shipped to main (13)

- #11309 fix: #11287 SEO: gear-history/george-kollias.md fabricates cymbal brand pre-Nile + overclaims unverified snare/sticks as settled
- #11306 fix: #11292 SEO: gear-history/jimmy-degrasso.md fabricates JD1455 snare specs for 2001 era + wrong snare model/cost
- #11308 fix: #11293 SEO: gear-history/alex-rudinger.md header misattributes primary band as Trivium — verified primary band is The Faceless
- #11307 fix: #11293 SEO: gear-history/alex-rudinger.md header misattributes primary band as Trivium — verified primary band is The Faceless
- #11305 fix: #11291 SEO: gear-history/jocke-wallgren.md overclaims unverified snare, invents standalone 2019 era, and fabricates cost figures
- #11304 fix: #11290 SEO: gear-history/vinnie-paul.md overclaims unverified cymbal/stick models as confirmed facts
- #11303 fix: #11289 SEO: gear-history/abe-cunningham.md fabricates Pro-Mark sticks across 4 eras + wrong White Pony pedal
- #11302 fix: #11288 SEO: gear-history/gavin-harrison.md invents a fake pre-2007 'no cymbal brand' era — root has one continuous 2002-2010 era
- #11301 fix: #11286 SEO: gear-history/eloy-casagrande.md has age error, self-contradicting costs, wrong kick sizes, and false 'unchanged' cymbal claim
- #11297 fix: #11276 SEO: gear-history/nicko-mcbrain.md fabricates Zildjian as the cymbal brand across every era, including today (verified: Paiste)
- #11296 fix: #11275 SEO: gear-history/matt-greiner.md invents an intermediate 'Pearl Vision Series' kit + wrong snare/pedal spec, contradicting root's single 2009-2013 era block
- #11295 fix: #11274 SEO: gear-history/hellhammer.md + evolution/hellhammer.md fabricate snare depth + frame ended Dimmu Borgir tenure as ongoing
- #11294 fix: #11273 SEO: gear-history/igor-cavalera.md fabricates founding age (16/15) + states disputed Roots-era cymbal brand as settled fact

## 🔴 Needs attention

- 🧑 Issue #11173 — SEO: api/quotes-data.js + public/llms/quotes.md — entire /quotes feature (35 quotes, 12 drummers) carries unsourced, likely-fabricated attributed quotes _(open 72h)_
- 🧑 Issue #10174 — 🧑 Decide: should check-llms-freshness self-heal via direct-to-main commits? (split 2/2 of #10162) _(open 630h)_
- 🧑 Issue #5141 — 🧑 Backlink outreach for the 4 shipped /studies pages — the one lever agents can't pull _(open 2940h)_
- 🧑 Issue #5100 — 🧑 L2 recovery items #3/#4/#5 — need founder go (docs/seo-l2-l3-recovery.md) _(open 3036h)_
- 🧑 Issue #4892 — 🧑 Claude subscription capacity: backup token hit its WEEKLY limit (resets Jul 23) — pipeline has no failover until then _(open 3213h)_

---

_Next refresh: 08:00 UTC_
_Source: `.agents/scripts/generate-digest.cjs` · History: `.agents/digest/history/`_
