# Indexation Health — weekly snapshot

*Auto-written by `.github/workflows/check-indexation.yml`. CEO Agent: read this every run when deciding which pages need content expansion or internal-link boosting.*

**Generated:** 2026-12-14T09:32:26.144Z
**Site:** https://metalforge.io/
**Sitemap URLs total:** 3128 · **Inspected this run:** 500 (cap 500)
**Selection:** 250 fixed sentinels (top priority, same every run — trend-comparable) + 250 rotating (full sitemap covered every ~12 runs; cursor now 2588)
**Compared against:** 2026-12-07.json

**Counts:** `indexed`=403 · `duplicate`=4 · `crawled-not-indexed`=75 · `unknown`=11 · `redirect-or-canonical`=1 · `discovered-not-indexed`=6

**Indexed share (this run's sample):** 403 / 500 = **80.6%**
**Sentinel indexed share (week-over-week comparable):** 222 / 250 = **88.8%**
**Full-site proxy:** 2295 of 3128 sitemap URLs earned ≥1 Google impression in the last 90d (a page with impressions is indexed by definition; the inverse is not guaranteed)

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

### `crawled-not-indexed` (75)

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
| `https://metalforge.io/pedals/setups/travis-orbin` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/snares/brands/mapex` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/snares/brands/sonor` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/snares/signature/chris-adler` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/snares/signature/lars-ulrich` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/snares/signature/mikkey-dee` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/snares/signature/tomas-haake` | Crawled - currently not indexed | 2026-07-14 |  |
| `https://metalforge.io/technique/double-paradiddle/drummers` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/technique/double-stroke-roll/drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/technique/drag/drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/technique/fill-techniques/drummers` | Crawled - currently not indexed | 2026-08-30 |  |
| `https://metalforge.io/technique/ghost-notes/drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/technique/rudiments/drummers` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/techniques/triggered-drums` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/drummer/alex-rudinger/bio` | Crawled - currently not indexed | 2026-11-11 |  |
| `https://metalforge.io/drummer/aquiles-priester/bio` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/drummer/bill-ward/bio` | Crawled - currently not indexed | 2026-09-14 |  |
| `https://metalforge.io/drummer/brann-dailor/bio` | Crawled - currently not indexed | 2026-10-10 |  |
| `https://metalforge.io/drummer/chris-adler/bio` | Crawled - currently not indexed | 2026-09-13 |  |
| `https://metalforge.io/drummer/daniel-erlandsson/bio` | Crawled - currently not indexed | 2026-10-05 |  |
| `https://metalforge.io/drummer/danny-carey/bio` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/drummer/eloy-casagrande/bio` | Crawled - currently not indexed | 2026-11-07 |  |
| `https://metalforge.io/drummer/flo-mounier/bio` | Crawled - currently not indexed | 2026-07-29 |  |
| `https://metalforge.io/drummer/frost/bio` | Crawled - currently not indexed | 2026-07-17 |  |
| `https://metalforge.io/drummer/gene-hoglan/bio` | Crawled - currently not indexed | 2026-07-28 |  |
| `https://metalforge.io/drummer/george-kollias/bio` | Crawled - currently not indexed | 2026-09-01 |  |
| `https://metalforge.io/drummer/inferno/bio` | Crawled - currently not indexed | 2026-11-06 |  |
| `https://metalforge.io/drummer/jaska-raatikainen/bio` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/drummer/john-otto/bio` | Crawled - currently not indexed | 2026-07-14 |  |
| `https://metalforge.io/drummer/matt-greiner/bio` | Crawled - currently not indexed | 2026-07-23 |  |
| `https://metalforge.io/drummer/matt-halpern/bio` | Crawled - currently not indexed | 2026-11-07 |  |
| `https://metalforge.io/drummer/mike-mangini/bio` | Crawled - currently not indexed | 2026-07-28 |  |
| `https://metalforge.io/drummer/morgan-agren/bio` | Crawled - currently not indexed | 2026-07-29 |  |
| `https://metalforge.io/drummer/paul-mazurkiewicz/bio` | Crawled - currently not indexed | 2026-11-06 |  |
| `https://metalforge.io/drummer/ray-luzier/bio` | Crawled - currently not indexed | 2026-07-29 |  |
| `https://metalforge.io/drummer/scott-travis/bio` | Crawled - currently not indexed | 2026-07-28 |  |
| `https://metalforge.io/drummer/shannon-larkin/bio` | Crawled - currently not indexed | 2026-07-28 |  |
| `https://metalforge.io/drummer/tomas-haake/bio` | Crawled - currently not indexed | 2026-09-24 |  |
| `https://metalforge.io/drummer/travis-orbin/bio` | Crawled - currently not indexed | 2026-09-24 |  |
| `https://metalforge.io/songs/backbone` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/colony-of-birchmen` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/songs/i-monarch` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/master-of-puppets` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/physical-education` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/songs/slit-your-guts` | Crawled - currently not indexed | 2026-08-02 |  |
| `https://metalforge.io/songs/the-light-that-blinds` | Crawled - currently not indexed | 2026-07-23 |  |
| `https://metalforge.io/gear/item/meinl-byzance-series-cymbals` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/gear/item/tama-starclassic-walnut-birch-drums` | Crawled - currently not indexed | 2026-07-01 |  |
| `https://metalforge.io/songs/drummer/brann-dailor` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/drummer/igor-cavalera` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/drummer/inferno` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/drummer/mario-duplantier` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/drummer/matt-halpern` | Crawled - currently not indexed | 2026-07-31 |  |
| `https://metalforge.io/songs/drummer/mike-portnoy` | Crawled - currently not indexed | 2026-08-01 |  |
| `https://metalforge.io/songs/drummer/nick-menza` | Crawled - currently not indexed | 2026-08-01 |  |
| `https://metalforge.io/songs/drummer/paul-mazurkiewicz` | Crawled - currently not indexed | 2026-07-31 |  |

### `duplicate` (4)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/bpm` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-cymbals-for-progressive-metal` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/guides/best-drum-hardware-for-metal` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/math-metal-drummers |
| `https://metalforge.io/technique/seven-stroke-roll/drummers` | Duplicate without user-selected canonical | 2026-07-08 | canonical → https://metalforge.io/lists/math-metal-drummers |

### `discovered-not-indexed` (6)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-thrones-for-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/technique/heel-toe-technique/drummers` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drummer/ben-koller/bio` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drummer/joey-jordison/bio` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/drummer/navene-koperweis/bio` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/songs/pull-me-under` | Discovered - currently not indexed | — |  |

### `indexed` (403)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/beginner-metal-drummer-setup` | Submitted and indexed | 2026-12-07 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-black-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-djent` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-doom-metal` | Submitted and indexed | 2026-10-20 |  |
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
| `https://metalforge.io/guides/best-bass-drums-for-metalcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-power-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-bass-drums-for-technical-death-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drums-for-thrash-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-black-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-death-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-deathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-djent` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metalcore` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-power-metal` | Submitted and indexed | 2026-12-05 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-progressive-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-black-metal` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-death-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-deathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-djent` | Submitted and indexed | 2026-11-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-extreme-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-mathcore` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metalcore` | Submitted and indexed | 2026-12-07 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-22 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-power-metal` | Submitted and indexed | 2026-09-25 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-progressive-metal` | Submitted and indexed | 2026-11-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-sludge-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-cymbals-for-black-metal` | Submitted and indexed | 2026-10-17 |  |
| `https://metalforge.io/guides/best-cymbals-for-death-metal` | Submitted and indexed | 2026-12-08 |  |
| `https://metalforge.io/guides/best-cymbals-for-deathcore` | Submitted and indexed | 2026-12-01 |  |
| `https://metalforge.io/guides/best-cymbals-for-djent` | Submitted and indexed | 2026-12-05 |  |
| `https://metalforge.io/guides/best-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-26 |  |
| `https://metalforge.io/guides/best-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-mathcore` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-metal` | Submitted and indexed | 2026-11-03 |  |
| `https://metalforge.io/guides/best-cymbals-for-metalcore` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-cymbals-for-nu-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-cymbals-for-post-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-power-metal` | Submitted and indexed | 2026-11-27 |  |
| `https://metalforge.io/guides/best-cymbals-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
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
| `https://metalforge.io/guides/best-drum-heads-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| _…and 303 more — see snapshot file_ | | | |

### `redirect-or-canonical` (1)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-pedals-for-black-metal` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |

### `unknown` (11)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-mathcore` | URL is unknown to Google | — |  |
| `https://metalforge.io/guides/best-china-cymbals-for-sludge-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/guides/best-drum-hardware-for-groove-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/guides/best-ride-cymbals-for-extreme-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/technique/linear-drumming/drummers` | URL is unknown to Google | — |  |
| `https://metalforge.io/drummer/dirk-verbeuren/bio` | URL is unknown to Google | — |  |
| `https://metalforge.io/drummer/john-longstreth/bio` | URL is unknown to Google | — |  |
| `https://metalforge.io/drummer/raymond-herrera/bio` | URL is unknown to Google | — |  |
| `https://metalforge.io/songs/panic-attack` | URL is unknown to Google | — |  |
| `https://metalforge.io/songs/the-enemy-inside` | URL is unknown to Google | — |  |
| `https://metalforge.io/gear/item/sonor-sq2-heavy-beech-drums` | URL is unknown to Google | — |  |
