# Indexation Health — weekly snapshot

*Auto-written by `.github/workflows/check-indexation.yml`. CEO Agent: read this every run when deciding which pages need content expansion or internal-link boosting.*

**Generated:** 2026-11-30T09:30:37.577Z
**Site:** https://metalforge.io/
**Sitemap URLs total:** 3158 · **Inspected this run:** 500 (cap 500)
**Selection:** 250 fixed sentinels (top priority, same every run — trend-comparable) + 250 rotating (full sitemap covered every ~12 runs; cursor now 2088)
**Compared against:** 2026-11-23.json

**Counts:** `indexed`=379 · `duplicate`=16 · `crawled-not-indexed`=84 · `discovered-not-indexed`=11 · `redirect-or-canonical`=4 · `unknown`=4 · `duplicate-google-canonical`=2

**Indexed share (this run's sample):** 379 / 500 = **75.8%**
**Sentinel indexed share (week-over-week comparable):** 222 / 250 = **88.8%**
**Full-site proxy:** 2299 of 3158 sitemap URLs earned ≥1 Google impression in the last 90d (a page with impressions is indexed by definition; the inverse is not guaranteed)

## Classification map

| Class | What it means | Actionable? |
| --- | --- | --- |
| `indexed` | Submitted and indexed. ✅ | No |
| `indexed-with-issues` | Indexed but PARTIAL verdict (mobile usability, etc.) | Investigate when high-traffic |
| `crawled-not-indexed` | Google saw it, decided not to index it. **Quality issue.** | **YES** — improve content, expand, or remove from sitemap |
| `discovered-not-indexed` | Google found the URL but never crawled it. **Internal-link issue.** | Boost via internal linking, hub pages |
| `excluded-noindex` | Page tells Google not to index (`noindex` meta). | No (intentional) |
| `redirect-or-canonical` | URL redirects or alt-canonical-points-elsewhere. | No |
| `duplicate` | Duplicate without canonical pointer. **Canonical issue.** | Set canonical or merge |
| `error-404`, `error-5xx`, `soft-404` | Broken page. | **YES** — fix or remove from sitemap |
| `blocked-by-robots` | robots.txt forbids crawling. | Investigate if unintentional |
| `unknown` | Could not classify coverage state. | Investigate |

## All inspected URLs, grouped by class

### `crawled-not-indexed` (84)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-bass-drums-for-death-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-extreme-metal` | Crawled - currently not indexed | 2026-08-18 |  |
| `https://metalforge.io/guides/best-bass-drums-for-nu-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-progressive-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-mathcore` | Crawled - currently not indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-nu-metal` | Crawled - currently not indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-technical-death-metal` | Crawled - currently not indexed | 2026-08-13 |  |
| `https://metalforge.io/guides/best-drum-kits-for-black-metal` | Crawled - currently not indexed | 2026-10-09 |  |
| `https://metalforge.io/guides/best-drum-kits-for-nu-metal` | Crawled - currently not indexed | 2026-10-16 |  |
| `https://metalforge.io/guides/best-drum-kits-for-post-metal` | Crawled - currently not indexed | 2026-08-26 |  |
| `https://metalforge.io/guides/best-drum-modules-for-metal` | Crawled - currently not indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-groove-metal` | Crawled - currently not indexed | 2026-08-19 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-nu-metal` | Crawled - currently not indexed | 2026-09-13 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-symphonic-metal` | Crawled - currently not indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-drumsticks-for-groove-metal` | Crawled - currently not indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-drumsticks-for-thrash-metal` | Crawled - currently not indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-hi-hats-for-post-metal` | Crawled - currently not indexed | 2026-08-21 |  |
| `https://metalforge.io/guides/best-hi-hats-for-power-metal` | Crawled - currently not indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-hi-hats-for-thrash-metal` | Crawled - currently not indexed | 2026-11-18 |  |
| `https://metalforge.io/drummers/abe-cunningham/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/arin-ilejay/evolution` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/drummers/bill-ward/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/blake-richardson/evolution` | Crawled - currently not indexed | 2026-07-19 |  |
| `https://metalforge.io/drummers/chris-adler/evolution` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/drummers/derek-roddy/evolution` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/drummers/isaac-lamb/evolution` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/drummers/jason-bittner/evolution` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/drummers/jay-weinberg/evolution` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/drummers/matt-garstka/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/mikkey-dee/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/nicko-mcbrain/evolution` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/drummers/paul-bostaph/evolution` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/drummers/ryan-van-poederooyen/evolution` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/drummers/scott-travis/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/tim-yeung/evolution` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/drummers/tomas-haake/evolution` | Crawled - currently not indexed | 2026-07-27 |  |
| `https://metalforge.io/bands/animals-as-leaders` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/bands/behemoth` | Crawled - currently not indexed | 2026-06-23 |  |
| `https://metalforge.io/bands/death` | Crawled - currently not indexed | 2026-06-29 |  |
| `https://metalforge.io/bands/iron-maiden` | Crawled - currently not indexed | 2026-07-28 |  |
| `https://metalforge.io/bands/korn` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/bands/kublai-khan-tx` | Crawled - currently not indexed | 2026-06-29 |  |
| `https://metalforge.io/bands/limp-bizkit` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/bands/mastodon` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/bands/meshuggah` | Crawled - currently not indexed | 2026-06-21 |  |
| `https://metalforge.io/bands/morbid-angel` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/bands/periphery` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/bands/slayer` | Crawled - currently not indexed | 2026-07-06 |  |
| `https://metalforge.io/bands/slipknot` | Crawled - currently not indexed | 2026-06-21 |  |
| `https://metalforge.io/bands/sons-of-apollo` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/bands/suicidal-tendencies` | Crawled - currently not indexed | 2026-06-30 |  |
| `https://metalforge.io/bands/tool` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/bands/vader` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/ahead` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/axis` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/evans` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/brands/ludwig` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/meinl` | Crawled - currently not indexed | 2026-07-04 |  |
| `https://metalforge.io/brands/pearl` | Crawled - currently not indexed | 2026-07-01 |  |
| `https://metalforge.io/brands/vic-firth` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/wincent` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/brands/zildjian` | Crawled - currently not indexed | 2026-07-01 |  |
| `https://metalforge.io/compare/dw-vs-tama` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/compare/ludwig-vs-dw` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/compare/ludwig-vs-tama` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/compare/mapex-vs-pearl` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/compare/paiste-vs-sabian` | Crawled - currently not indexed | 2026-07-01 |  |
| `https://metalforge.io/compare/sabian-vs-meinl` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/compare/sonor-vs-dw` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/compare/tama-vs-pearl` | Crawled - currently not indexed | 2026-07-18 |  |
| `https://metalforge.io/cymbals/brands/paiste` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/alex-bent` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/cymbals/setups/daniel-erlandsson` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/cymbals/setups/eloy-casagrande` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/frost` | Crawled - currently not indexed | 2026-07-14 |  |
| `https://metalforge.io/cymbals/setups/hannes-grossmann` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/jason-bittner` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/cymbals/setups/jocke-wallgren` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/martin-axenrot` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/cymbals/setups/morgan-agren` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/nick-menza` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/raymond-herrera` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/tim-yeung` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/cymbals/setups/tomas-haake` | Crawled - currently not indexed | 2026-07-13 |  |

### `duplicate` (16)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/bpm` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-cymbals-for-progressive-metal` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-drum-hardware-for-metal` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/danny-carey/evolution` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/dirk-verbeuren/evolution` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/eloy-casagrande/evolution` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/flo-mounier/evolution` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/gene-hoglan/evolution` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/igor-cavalera/evolution` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/martin-axenrot/evolution` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/martin-lopez/evolution` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/matt-greiner/evolution` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/mike-mangini/evolution` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummers/raymond-herrera/evolution` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/bands/murderdolls` | Duplicate without user-selected canonical | 2026-06-13 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/bands/sepultura` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/math-metal-drummers |

### `duplicate-google-canonical` (2)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/bands/between-the-buried-and-me` | Duplicate, Google chose different canonical than user | 2026-07-18 | canonical → https://metalforge.io/gear/bio |
| `https://metalforge.io/bands/lamb-of-god` | Duplicate, Google chose different canonical than user | 2026-07-11 | canonical → https://metalforge.io/drummer/71 |

### `discovered-not-indexed` (11)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-mathcore` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-china-cymbals-for-sludge-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-hardware-for-groove-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-ride-cymbals-for-extreme-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/tools/compare/tomas-haake-vs-matt-halpern` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drummers/joey-jordison/evolution` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/bands/angra` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/cymbals/setups/igor-cavalera` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/cymbals/setups/jon-dette` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/cymbals/setups/richard-christy` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drummer/aquiles-priester` | Discovered - currently not indexed | — |  |

### `indexed` (379)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/` | Submitted and indexed | 2026-11-24 |  |
| `https://metalforge.io/guess-the-kit` | Submitted and indexed | 2026-08-17 |  |
| `https://metalforge.io/guides/beginner-metal-drummer-setup` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-black-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-deathcore` | Submitted and indexed | 2026-10-26 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-djent` | Submitted and indexed | 2026-11-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-doom-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-extreme-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-groove-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-mathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metal` | Submitted and indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metalcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-nu-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-post-metal` | Submitted and indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-progressive-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-symphonic-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-technical-death-metal` | Submitted and indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-thrash-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-black-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-deathcore` | Submitted and indexed | 2026-10-12 |  |
| `https://metalforge.io/guides/best-bass-drums-for-djent` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-doom-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-groove-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drums-for-mathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-metalcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-technical-death-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drums-for-thrash-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-black-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-death-metal` | Submitted and indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-deathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-djent` | Submitted and indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metal` | Submitted and indexed | 2026-11-29 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metalcore` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-power-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-progressive-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-thrash-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-black-metal` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-deathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-djent` | Submitted and indexed | 2026-11-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-mathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metal` | Submitted and indexed | 2026-11-22 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metalcore` | Submitted and indexed | 2026-08-28 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-22 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-power-metal` | Submitted and indexed | 2026-09-25 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-progressive-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-sludge-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-thrash-metal` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-black-metal` | Submitted and indexed | 2026-10-17 |  |
| `https://metalforge.io/guides/best-cymbals-for-death-metal` | Submitted and indexed | 2026-11-12 |  |
| `https://metalforge.io/guides/best-cymbals-for-deathcore` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-djent` | Submitted and indexed | 2026-11-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-26 |  |
| `https://metalforge.io/guides/best-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-mathcore` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-metal` | Submitted and indexed | 2026-11-03 |  |
| `https://metalforge.io/guides/best-cymbals-for-metalcore` | Submitted and indexed | 2026-11-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-nu-metal` | Submitted and indexed | 2026-11-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-post-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-power-metal` | Submitted and indexed | 2026-11-27 |  |
| `https://metalforge.io/guides/best-cymbals-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-thrash-metal` | Submitted and indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-black-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-death-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-deathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-djent` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-metalcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-progressive-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-sludge-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-thrash-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-heads-for-black-metal` | Submitted and indexed | 2026-10-22 |  |
| _…and 279 more — see snapshot file_ | | | |

### `redirect-or-canonical` (4)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-pedals-for-black-metal` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |
| `https://metalforge.io/compare/meinl-vs-zildjian` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/compare |
| `https://metalforge.io/compare/tama-slp-vs-pearl-sensitone` | Alternate page with proper canonical tag | 2026-07-01 | canonical → https://metalforge.io/compare |
| `https://metalforge.io/compare/zildjian-vs-sabian` | Alternate page with proper canonical tag | 2026-06-27 | canonical → https://metalforge.io/compare |

### `unknown` (4)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-thrones-for-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/drummers/adrian-erlandsson/evolution` | URL is unknown to Google | — |  |
| `https://metalforge.io/drummers/morgan-agren/evolution` | URL is unknown to Google | — |  |
| `https://metalforge.io/cymbals/setups/matt-greiner` | URL is unknown to Google | — |  |
