# Indexation Health — weekly snapshot

*Auto-written by `.github/workflows/check-indexation.yml`. CEO Agent: read this every run when deciding which pages need content expansion or internal-link boosting.*

**Generated:** 2026-12-21T09:27:39.572Z
**Site:** https://metalforge.io/
**Sitemap URLs total:** 3125 · **Inspected this run:** 500 (cap 500)
**Selection:** 250 fixed sentinels (top priority, same every run — trend-comparable) + 250 rotating (full sitemap covered every ~12 runs; cursor now 2838)
**Compared against:** 2026-12-14.json

**Counts:** `indexed`=411 · `crawled-not-indexed`=70 · `unknown`=8 · `discovered-not-indexed`=3 · `duplicate`=5 · `error-inspect`=2 · `redirect-or-canonical`=1

**Indexed share (this run's sample):** 411 / 498 = **82.5%**
**Sentinel indexed share (week-over-week comparable):** 225 / 250 = **90.0%**
**Full-site proxy:** 2310 of 3125 sitemap URLs earned ≥1 Google impression in the last 90d (a page with impressions is indexed by definition; the inverse is not guaranteed)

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

### `crawled-not-indexed` (70)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guess-the-kit` | Crawled - currently not indexed | 2026-08-17 |  |
| `https://metalforge.io/guides/best-bass-drums-for-death-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-extreme-metal` | Crawled - currently not indexed | 2026-08-18 |  |
| `https://metalforge.io/guides/best-bass-drums-for-nu-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-progressive-metal` | Crawled - currently not indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-mathcore` | Crawled - currently not indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-technical-death-metal` | Crawled - currently not indexed | 2026-08-13 |  |
| `https://metalforge.io/guides/best-drum-kits-for-post-metal` | Crawled - currently not indexed | 2026-08-26 |  |
| `https://metalforge.io/guides/best-drum-modules-for-metal` | Crawled - currently not indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-groove-metal` | Crawled - currently not indexed | 2026-08-19 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-nu-metal` | Crawled - currently not indexed | 2026-09-13 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-symphonic-metal` | Crawled - currently not indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-drumsticks-for-groove-metal` | Crawled - currently not indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-drumsticks-for-thrash-metal` | Crawled - currently not indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-hi-hats-for-post-metal` | Crawled - currently not indexed | 2026-08-21 |  |
| `https://metalforge.io/guides/best-hi-hats-for-power-metal` | Crawled - currently not indexed | 2026-10-31 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-dirk-verbeuren` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-igor-cavalera` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-jay-weinberg` | Crawled - currently not indexed | 2026-07-18 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-john-otto` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-nick-augusto` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/aquiles-priester-vs-ray-luzier` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/vs/bill-ward-vs-gene-hoglan` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/vs/bill-ward-vs-george-kollias` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/bill-ward-vs-igor-cavalera` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/bill-ward-vs-john-otto` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/bill-ward-vs-mario-duplantier` | Crawled - currently not indexed | 2026-07-18 |  |
| `https://metalforge.io/vs/bill-ward-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-07-23 |  |
| `https://metalforge.io/vs/bill-ward-vs-tomas-haake` | Crawled - currently not indexed | 2026-07-14 |  |
| `https://metalforge.io/vs/danny-carey-vs-dirk-verbeuren` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/vs/danny-carey-vs-igor-cavalera` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/danny-carey-vs-nick-augusto` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/danny-carey-vs-nick-menza` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/danny-carey-vs-ray-luzier` | Crawled - currently not indexed | 2026-07-01 |  |
| `https://metalforge.io/vs/dave-lombardo-vs-mike-portnoy` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/dirk-verbeuren-vs-eloy-casagrande` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/dirk-verbeuren-vs-igor-cavalera` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/dirk-verbeuren-vs-jocke-wallgren` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/dirk-verbeuren-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/dirk-verbeuren-vs-ray-luzier` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/eloy-casagrande-vs-gene-hoglan` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/eloy-casagrande-vs-mario-duplantier` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/eloy-casagrande-vs-matt-greiner` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/gene-hoglan-vs-mario-duplantier` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/vs/gene-hoglan-vs-matt-greiner` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/gene-hoglan-vs-nick-menza` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/gene-hoglan-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/george-kollias-vs-jocke-wallgren` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/vs/george-kollias-vs-john-otto` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/vs/george-kollias-vs-mike-portnoy` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/george-kollias-vs-ray-luzier` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/hellhammer-vs-lars-ulrich` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/hellhammer-vs-matt-greiner` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/hellhammer-vs-mike-portnoy` | Crawled - currently not indexed | 2026-08-10 |  |
| `https://metalforge.io/vs/igor-cavalera-vs-jay-weinberg` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/igor-cavalera-vs-matt-greiner` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/igor-cavalera-vs-nick-augusto` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-jocke-wallgren` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-matt-greiner` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-ray-luzier` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-shannon-larkin` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/jay-weinberg-vs-tomas-haake` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/jocke-wallgren-vs-nick-menza` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/jocke-wallgren-vs-ray-luzier` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/vs/jocke-wallgren-vs-shannon-larkin` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/jocke-wallgren-vs-tomas-haake` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/vs/john-otto-vs-nick-menza` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/john-otto-vs-shannon-larkin` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/lars-ulrich-vs-nick-augusto` | Crawled - currently not indexed | 2026-08-03 |  |

### `duplicate` (5)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-cymbals-for-progressive-metal` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/guides/best-drum-hardware-for-metal` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/melodic-black-metal-drummers |
| `https://metalforge.io/vs/bill-ward-vs-lars-ulrich` | Duplicate without user-selected canonical | 2026-06-27 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/vs/dave-lombardo-vs-tomas-haake` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/vs/jocke-wallgren-vs-john-otto` | Duplicate without user-selected canonical | 2026-06-27 | canonical → https://metalforge.io/vs/john-otto-vs-morgan-agren |

### `discovered-not-indexed` (3)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-sludge-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-hardware-for-groove-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/vs/igor-cavalera-vs-nick-menza` | Discovered - currently not indexed | — |  |

### `indexed` (411)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/bpm` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/beginner-metal-drummer-setup` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-black-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-djent` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-doom-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-extreme-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-groove-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-mathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metal` | Submitted and indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metalcore` | Submitted and indexed | 2026-12-02 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-nu-metal` | Submitted and indexed | 2026-12-11 |  |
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
| `https://metalforge.io/guides/best-bass-drums-for-mathcore` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-bass-drums-for-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-metalcore` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-bass-drums-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-technical-death-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drums-for-thrash-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-black-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-death-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-deathcore` | Submitted and indexed | 2026-12-17 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-djent` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metal` | Submitted and indexed | 2026-12-17 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metalcore` | Submitted and indexed | 2026-12-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-power-metal` | Submitted and indexed | 2026-12-05 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-progressive-metal` | Submitted and indexed | 2026-12-15 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-black-metal` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-death-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-deathcore` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-djent` | Submitted and indexed | 2026-12-15 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-extreme-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-mathcore` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metalcore` | Submitted and indexed | 2026-12-07 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-22 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-power-metal` | Submitted and indexed | 2026-09-25 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-progressive-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-sludge-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-cymbals-for-black-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-cymbals-for-death-metal` | Submitted and indexed | 2026-12-08 |  |
| `https://metalforge.io/guides/best-cymbals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-cymbals-for-djent` | Submitted and indexed | 2026-12-15 |  |
| `https://metalforge.io/guides/best-cymbals-for-doom-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-mathcore` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-cymbals-for-metalcore` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-cymbals-for-nu-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-cymbals-for-post-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-power-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-cymbals-for-sludge-metal` | Submitted and indexed | 2026-12-15 |  |
| `https://metalforge.io/guides/best-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-12-10 |  |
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
| `https://metalforge.io/guides/best-drum-hardware-for-symphonic-metal` | Submitted and indexed | 2026-12-07 |  |
| `https://metalforge.io/guides/best-drum-hardware-for-thrash-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-drum-heads-for-black-metal` | Submitted and indexed | 2026-10-22 |  |
| _…and 311 more — see snapshot file_ | | | |

### `redirect-or-canonical` (1)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-pedals-for-black-metal` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |

### `unknown` (8)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-mathcore` | URL is unknown to Google | — |  |
| `https://metalforge.io/guides/best-drum-thrones-for-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/guides/best-ride-cymbals-for-extreme-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/vs/danny-carey-vs-jay-weinberg` | URL is unknown to Google | — |  |
| `https://metalforge.io/vs/george-kollias-vs-joey-jordison` | URL is unknown to Google | — |  |
| `https://metalforge.io/vs/jocke-wallgren-vs-lars-ulrich` | URL is unknown to Google | — |  |
| `https://metalforge.io/vs/joey-jordison-vs-ray-luzier` | URL is unknown to Google | — |  |
| `https://metalforge.io/vs/john-otto-vs-nick-augusto` | URL is unknown to Google | — |  |
