# Indexation Health — weekly snapshot

*Auto-written by `.github/workflows/check-indexation.yml`. CEO Agent: read this every run when deciding which pages need content expansion or internal-link boosting.*

**Generated:** 2026-12-28T09:28:39.410Z
**Site:** https://metalforge.io/
**Sitemap URLs total:** 3132 · **Inspected this run:** 500 (cap 500)
**Selection:** 250 fixed sentinels (top priority, same every run — trend-comparable) + 250 rotating (full sitemap covered every ~12 runs; cursor now 206)
**Compared against:** 2026-12-21.json

**Counts:** `indexed`=399 · `crawled-not-indexed`=68 · `discovered-not-indexed`=7 · `duplicate`=17 · `redirect-or-canonical`=6 · `unknown`=2 · `duplicate-google-canonical`=1

**Indexed share (this run's sample):** 399 / 500 = **79.8%**
**Sentinel indexed share (week-over-week comparable):** 226 / 250 = **90.4%**
**Full-site proxy:** 2317 of 3132 sitemap URLs earned ≥1 Google impression in the last 90d (a page with impressions is indexed by definition; the inverse is not guaranteed)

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

### `crawled-not-indexed` (68)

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
| `https://metalforge.io/guides/best-drum-modules-for-metal` | Crawled - currently not indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-groove-metal` | Crawled - currently not indexed | 2026-08-19 |  |
| `https://metalforge.io/guides/best-drum-pedals-for-symphonic-metal` | Crawled - currently not indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-drumsticks-for-groove-metal` | Crawled - currently not indexed | 2026-11-01 |  |
| `https://metalforge.io/guides/best-drumsticks-for-progressive-metal` | Crawled - currently not indexed | 2026-08-16 |  |
| `https://metalforge.io/guides/best-drumsticks-for-thrash-metal` | Crawled - currently not indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-hi-hats-for-post-metal` | Crawled - currently not indexed | 2026-08-21 |  |
| `https://metalforge.io/guides/best-hi-hats-for-power-metal` | Crawled - currently not indexed | 2026-10-31 |  |
| `https://metalforge.io/vs/mario-duplantier-vs-shannon-larkin` | Crawled - currently not indexed | 2026-08-19 |  |
| `https://metalforge.io/vs/matt-greiner-vs-mike-portnoy` | Crawled - currently not indexed | 2026-07-15 |  |
| `https://metalforge.io/vs/matt-greiner-vs-nick-augusto` | Crawled - currently not indexed | 2026-08-17 |  |
| `https://metalforge.io/vs/matt-greiner-vs-tomas-haake` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/mike-portnoy-vs-nick-augusto` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/mike-portnoy-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/navene-koperweis-vs-matt-garstka` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/nick-augusto-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-08-10 |  |
| `https://metalforge.io/vs/nick-augusto-vs-ray-luzier` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/nick-augusto-vs-shannon-larkin` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/nick-menza-vs-nicko-mcbrain` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/vs/nicko-mcbrain-vs-tomas-haake` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/ray-luzier-vs-tomas-haake` | Crawled - currently not indexed | 2026-06-27 |  |
| `https://metalforge.io/vs/richard-christy-vs-derek-roddy` | Crawled - currently not indexed | 2026-08-06 |  |
| `https://metalforge.io/vs/sean-reinert-vs-martin-lopez` | Crawled - currently not indexed | 2026-08-03 |  |
| `https://metalforge.io/vs/shannon-larkin-vs-tomas-haake` | Crawled - currently not indexed | 2026-07-30 |  |
| `https://metalforge.io/cards` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/guides/budget-metal-drum-setup-2000` | Crawled - currently not indexed | 2026-06-28 |  |
| `https://metalforge.io/articles` | Crawled - currently not indexed | 2026-08-16 |  |
| `https://metalforge.io/articles/alaska-drum-setup` | Crawled - currently not indexed | 2026-08-17 |  |
| `https://metalforge.io/articles/altars-of-madness-drum-setup` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/articles/anthems-of-rebellion-drum-setup` | Crawled - currently not indexed | 2026-08-18 |  |
| `https://metalforge.io/articles/as-the-palaces-burn-drum-setup` | Crawled - currently not indexed | 2026-08-09 |  |
| `https://metalforge.io/articles/at-the-gate-of-sethu-drum-setup` | Crawled - currently not indexed | 2026-07-13 |  |
| `https://metalforge.io/articles/bastards-drum-setup` | Crawled - currently not indexed | 2026-08-10 |  |
| `https://metalforge.io/articles/blackwater-park-drum-setup` | Crawled - currently not indexed | 2026-08-01 |  |
| `https://metalforge.io/articles/bloodmoon-i-drum-setup` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/articles/breakdown-beat-guide` | Crawled - currently not indexed | 2026-10-26 |  |
| `https://metalforge.io/articles/chaos-ad-drum-setup` | Crawled - currently not indexed | 2026-07-18 |  |
| `https://metalforge.io/articles/charlie-benante-among-the-living-drum-setup` | Crawled - currently not indexed | 2026-08-08 |  |
| `https://metalforge.io/articles/city-drum-setup` | Crawled - currently not indexed | 2026-08-18 |  |
| `https://metalforge.io/articles/coma-ecliptic-drum-setup` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/articles/countdown-to-extinction-drum-setup` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/articles/crack-the-skye-drum-setup` | Crawled - currently not indexed | 2026-08-07 |  |
| `https://metalforge.io/articles/death-below-drum-setup` | Crawled - currently not indexed | 2026-08-18 |  |
| `https://metalforge.io/articles/diabolus-in-musica-drum-setup` | Crawled - currently not indexed | 2026-08-29 |  |
| `https://metalforge.io/articles/digimortal-drum-setup` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/articles/dream-theater-self-titled-drum-setup` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/articles/epitaph-drum-setup` | Crawled - currently not indexed | 2026-07-26 |  |
| `https://metalforge.io/articles/esoteric-warfare-drum-setup` | Crawled - currently not indexed | 2026-07-12 |  |
| `https://metalforge.io/articles/evangelion-drum-setup` | Crawled - currently not indexed | 2026-07-16 |  |
| `https://metalforge.io/articles/evisceration-plague-drum-setup` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/articles/fear-of-a-blank-planet-drum-setup` | Crawled - currently not indexed | 2026-07-19 |  |
| `https://metalforge.io/articles/fear-of-the-dark-drum-setup` | Crawled - currently not indexed | 2026-08-17 |  |
| `https://metalforge.io/articles/fortitude-drum-setup` | Crawled - currently not indexed | 2026-07-27 |  |
| `https://metalforge.io/articles/frost-satyricon-drum-setup` | Crawled - currently not indexed | 2026-08-10 |  |
| `https://metalforge.io/articles/gallery-of-suicide-drum-setup` | Crawled - currently not indexed | 2026-08-17 |  |
| `https://metalforge.io/articles/gore-obsessed-drum-setup` | Crawled - currently not indexed | 2026-07-02 |  |
| `https://metalforge.io/articles/guardians-drum-setup` | Crawled - currently not indexed | 2026-07-07 |  |
| `https://metalforge.io/articles/hannes-grossmann-drum-setup` | Crawled - currently not indexed | 2026-08-09 |  |
| `https://metalforge.io/articles/hatebreeder-drum-setup` | Crawled - currently not indexed | 2026-07-27 |  |
| `https://metalforge.io/articles/how-to-play-polyrhythm-drums` | Crawled - currently not indexed | 2026-10-24 |  |

### `duplicate` (17)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-cymbals-for-progressive-metal` | Duplicate without user-selected canonical | 2026-07-04 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/guides/best-drum-hardware-for-metal` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/melodic-black-metal-drummers |
| `https://metalforge.io/vs/matt-greiner-vs-nicko-mcbrain` | Duplicate without user-selected canonical | 2026-07-08 | canonical → https://metalforge.io/lists/melodic-black-metal-drummers |
| `https://metalforge.io/articles/are-you-dead-yet-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/lists/melodic-black-metal-drummers |
| `https://metalforge.io/articles/blood-mountain-drum-setup` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/brave-new-world-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/brotherhood-of-the-snake-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 |  |
| `https://metalforge.io/articles/butchered-at-birth-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/chocolate-starfish-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/constellations-drum-setup` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/deceivers-drum-setup` | Duplicate without user-selected canonical | 2026-07-03 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/deftones-self-titled-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/falling-into-infinity-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/focus-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/godsmack-1000hp-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/hail-to-the-king-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |
| `https://metalforge.io/articles/hushed-and-grim-drum-setup` | Duplicate without user-selected canonical | 2026-07-02 | canonical → https://metalforge.io/drummer/navene-koperweis |

### `duplicate-google-canonical` (1)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/budget-metal-drum-setup-1000` | Duplicate, Google chose different canonical than user | 2026-08-17 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |

### `discovered-not-indexed` (7)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-china-cymbals-for-mathcore` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-china-cymbals-for-sludge-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-hardware-for-groove-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-drum-thrones-for-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/guides/best-snare-drums-for-technical-death-metal` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/articles/a-dramatic-turn-of-events-drum-setup` | Discovered - currently not indexed | — |  |
| `https://metalforge.io/articles/angel-of-retribution-drum-setup` | Discovered - currently not indexed | — |  |

### `indexed` (399)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/bpm` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/beginner-metal-drummer-setup` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-black-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-deathcore` | Submitted and indexed | 2026-12-23 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-djent` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-doom-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-extreme-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-groove-metal` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-mathcore` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metal` | Submitted and indexed | 2026-10-10 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-metalcore` | Submitted and indexed | 2026-12-02 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-nu-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-post-metal` | Submitted and indexed | 2026-12-02 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-power-metal` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-progressive-metal` | Submitted and indexed | 2026-10-25 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-sludge-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-symphonic-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-technical-death-metal` | Submitted and indexed | 2026-12-22 |  |
| `https://metalforge.io/guides/best-bass-drum-pedals-for-thrash-metal` | Submitted and indexed | 2026-12-27 |  |
| `https://metalforge.io/guides/best-bass-drums-for-black-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-bass-drums-for-deathcore` | Submitted and indexed | 2026-12-25 |  |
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
| `https://metalforge.io/guides/best-bass-drums-for-thrash-metal` | Submitted and indexed | 2026-12-23 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-black-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-death-metal` | Submitted and indexed | 2026-12-27 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-deathcore` | Submitted and indexed | 2026-12-17 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-djent` | Submitted and indexed | 2026-12-10 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-extreme-metal` | Submitted and indexed | 2026-12-25 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metal` | Submitted and indexed | 2026-12-17 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-metalcore` | Submitted and indexed | 2026-12-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-nu-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-power-metal` | Submitted and indexed | 2026-12-05 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-progressive-metal` | Submitted and indexed | 2026-12-15 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-12-25 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-12-27 |  |
| `https://metalforge.io/guides/best-china-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-09 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-black-metal` | Submitted and indexed | 2026-10-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-death-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-deathcore` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-djent` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-doom-metal` | Submitted and indexed | 2026-10-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-extreme-metal` | Submitted and indexed | 2026-12-25 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-groove-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-mathcore` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metal` | Submitted and indexed | 2026-12-23 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-metalcore` | Submitted and indexed | 2026-12-07 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-nu-metal` | Submitted and indexed | 2026-12-26 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-post-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-power-metal` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-progressive-metal` | Submitted and indexed | 2026-12-22 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-sludge-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-symphonic-metal` | Submitted and indexed | 2026-12-21 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-technical-death-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-crash-cymbals-for-thrash-metal` | Submitted and indexed | 2026-12-11 |  |
| `https://metalforge.io/guides/best-cymbals-for-black-metal` | Submitted and indexed | 2026-12-16 |  |
| `https://metalforge.io/guides/best-cymbals-for-death-metal` | Submitted and indexed | 2026-12-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-deathcore` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-djent` | Submitted and indexed | 2026-12-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-doom-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-cymbals-for-extreme-metal` | Submitted and indexed | 2026-10-20 |  |
| `https://metalforge.io/guides/best-cymbals-for-groove-metal` | Submitted and indexed | 2026-10-24 |  |
| `https://metalforge.io/guides/best-cymbals-for-mathcore` | Submitted and indexed | 2026-10-31 |  |
| `https://metalforge.io/guides/best-cymbals-for-metal` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-cymbals-for-metalcore` | Submitted and indexed | 2026-12-19 |  |
| `https://metalforge.io/guides/best-cymbals-for-nu-metal` | Submitted and indexed | 2026-12-22 |  |
| `https://metalforge.io/guides/best-cymbals-for-post-metal` | Submitted and indexed | 2026-12-21 |  |
| `https://metalforge.io/guides/best-cymbals-for-power-metal` | Submitted and indexed | 2026-12-27 |  |
| `https://metalforge.io/guides/best-cymbals-for-sludge-metal` | Submitted and indexed | 2026-12-24 |  |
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
| `https://metalforge.io/guides/best-drum-heads-for-black-metal` | Submitted and indexed | 2026-12-26 |  |
| _…and 299 more — see snapshot file_ | | | |

### `redirect-or-canonical` (6)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-drum-pedals-for-black-metal` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/guides/best-snares-for-doom-metal |
| `https://metalforge.io/articles/beacon-drum-setup` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/articles/book-of-souls-drum-setup` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/articles/de-mysteriis-dom-sathanas-drum-setup` | Alternate page with proper canonical tag | 2026-07-02 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/articles/divine-intervention-drum-setup` | Alternate page with proper canonical tag | 2026-07-03 | canonical → https://metalforge.io/lists/groove-metal-drummers |
| `https://metalforge.io/articles/hellhammer-drum-setup` | Alternate page with proper canonical tag | 2026-06-20 | canonical → https://metalforge.io/lists/groove-metal-drummers |

### `unknown` (2)

| URL | Coverage state | Last crawl | Notes |
| --- | --- | --- | --- |
| `https://metalforge.io/guides/best-ride-cymbals-for-extreme-metal` | URL is unknown to Google | — |  |
| `https://metalforge.io/tools/compare` | URL is unknown to Google | — |  |
