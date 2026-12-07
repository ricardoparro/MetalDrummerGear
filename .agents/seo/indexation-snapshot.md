# Indexation Health — weekly snapshot

*Auto-written by `.github/workflows/check-indexation.yml`. CEO Agent: read this every run when deciding which pages need content expansion or internal-link boosting.*

**Generated:** 2026-12-07T09:29:42.490Z
**Site:** https://metalforge.io/
**Sitemap URLs total:** 3159 · **Inspected this run:** 500 (cap 500)
**Selection:** 250 fixed sentinels (top priority, same every run — trend-comparable) + 250 rotating (full sitemap covered every ~12 runs; cursor now 2338)
**Compared against:** 2026-11-30.json

**Counts:** `indexed`=406 · `duplicate`=10 · `crawled-not-indexed`=63 · `discovered-not-indexed`=8 · `redirect-or-canonical`=8 · `unknown`=2 · `duplicate-google-canonical`=2 · `error-5xx`=1

**Indexed share (this run's sample):** 406 / 500 = **81.2%**
**Sentinel indexed share (week-over-week comparable):** 221 / 250 = **88.4%**
**Full-site proxy:** 2301 of 3159 sitemap URLs earned ≥1 Google impression in the last 90d (a page with impressions is indexed by definition; the inverse is not guaranteed)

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

### `crawled-not-indexed` (63)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guess-the-kit` | Crawled - currently not indexed | 2026-08-17 |  |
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
| `https://metalforge.io/drummer/jocke-wallgren` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/drummer/lars-ulrich` | Crawled - currently not indexed | 2026-06-21 |  |
| `https://metalforge.io/drummer/mike-mangini` | Crawled - currently not indexed | 2026-07-22 |  |
| `https://metalforge.io/drummer/scott-travis` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/drumsticks/brands/ahead` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/brands/meinl` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/drumsticks/brands/vater` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/brands/wincent` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/brands/zildjian` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/signature/aquiles-priester` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/signature/charlie-benante` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/signature/dirk-verbeuren` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/drumsticks/signature/matt-garstka` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/drumsticks/signature/matt-halpern` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/drumsticks/signature/mike-mangini` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/drumsticks/signature/mike-portnoy` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/gear/paiste/rude-2002/drummers-using` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/gear/sabian/aax/drummers-using` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/gear/tama/s-l-p-14x6-5-g-maple/drummers-using` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/gear/tama/starclassic-maple/drummers-using` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/gear/vic-firth/american-classic-5a/drummers-using` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/gear/zildjian/a-custom-k-custom/drummers-using` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/genre/black` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/genre/hardcore` | Crawled - currently not indexed | 2026-07-29 |  |
| `https://metalforge.io/genre/nu-metal` | Crawled - currently not indexed | 2026-06-30 |  |
| `https://metalforge.io/lists/90s-metal-drummers` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/lists/best-side-project-drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/lists/brutal-death-metal-drummers` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/lists/crust-metal-drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/lists/funeral-doom-metal-drummers` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/lists/groove-metal-drummers` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/lists/longest-active-tenure-metal-drummers` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/lists/math-metal-drummers` | Crawled - currently not indexed | 2026-07-03 |  |
| `https://metalforge.io/lists/most-brutal-drum-solos` | Crawled - currently not indexed | 2026-07-29 |  |
| `https://metalforge.io/lists/most-innovative-drummers` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/lists/most-innovative-metal-drummers` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/lists/neo-classical-metal-drummers` | Crawled - currently not indexed | 2026-07-27 |  |
| `https://metalforge.io/lists/slam-death-metal-drummers` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/lists/thrash-metal-drummers` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/pedals/setups/alex-bent` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/pedals/setups/art-cruz` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/pedals/setups/ben-koller` | Crawled - currently not indexed | 2026-07-19 |  |
| `https://metalforge.io/pedals/setups/daray` | Crawled - currently not indexed | 2026-07-17 |  |

### `error-5xx` (1)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/lists/viking-metal-drummers` | Server error (5xx) | 2026-07-30 |  |

### `duplicate` (10)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/bpm` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-cymbals-for-progressive-metal` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-drum-hardware-for-metal` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/drummer/martin-axenrot` | Duplicate without user-selected canonical | 2026-07-05 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/genre/death` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/lists/best-classic-heavy-metal-drummers` | Duplicate without user-selected canonical | 2026-07-05 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/lists/crossover-thrash-drummers` | Duplicate without user-selected canonical | 2026-07-05 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/lists/melodic-black-metal-drummers` | Duplicate without user-selected canonical | 2026-07-08 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/lists/most-decorated-metal-drummers` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/lists/technical-death-metal-drummers` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |

### `duplicate-google-canonical` (2)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/drummer/navene-koperweis` | Duplicate, Google chose different canonical than user | 2026-07-13 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/pedals/setups/dave-lombardo` | Duplicate, Google chose different canonical than user | 2026-11-02 | canonical → https://metalforge.io/drummer/71 |

### `discovered-not-indexed` (8)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-mathcore` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-china-cymbals-for-sludge-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-hardware-for-groove-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-thrones-for-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drumsticks/signature/nicko-mcbrain` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/gear/zildjian/k-custom/drummers-using` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/lists/polyrhythmic-metal-drummers` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/pedals/setups/gene-hoglan` | Discovered - currently not indexed | — |  |

### `indexed` (406)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/beginner-metal-drummer-setup` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-black-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-djent` | Submitted and indexed | 2026-11-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-doom-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-extreme-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-groove-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-mathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metal` | Submitted and indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metalcore` | Submitted and indexed | 2026-12-02 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-nu-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-post-metal` | Submitted and indexed | 2026-12-02 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-progressive-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-symphonic-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-technical-death-metal` | Submitted and indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-thrash-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-black-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-deathcore` | Submitted and indexed | 2026-12-03 |  |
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
| `https://metalforge.io/guides/best-china-cymbals-for-power-metal` | Submitted and indexed | 2026-12-05 |  |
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
| `https://metalforge.io/guides/best-cymbals-for-death-metal` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-cymbals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-cymbals-for-djent` | Submitted and indexed | 2026-12-05 |  |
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
| `https://metalforge.io/guides/best-drum-hardware-for-black-metal` | Submitted and indexed | 2026-12-05 |  |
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
| `https://metalforge.io/guides/best-drum-heads-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| _…and 306 more — see snapshot file_ | | | |

### `redirect-or-canonical` (8)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-pedals-for-black-metal` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |
| `https://metalforge.io/lists/ambient-metal-drummers` | Alternate page with proper canonical tag | 2026-07-06 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/atmospheric-black-metal-drummers` | Alternate page with proper canonical tag | 2026-07-03 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/best-thrash-metal-drummers` | Alternate page with proper canonical tag | 2026-07-05 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/deathcore-drummers` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/deathgrind-drummers` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/most-underrated-metal-drummers` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/lists/technical-thrash-metal-drummers` | Alternate page with proper canonical tag | 2026-07-05 | canonical → https://metalforge.io/lists/groove-metal-drummers |

### `unknown` (2)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-ride-cymbals-for-extreme-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/lists/progressive-metal-drummers` | URL is unknown to Google | — |  |
