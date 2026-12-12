# Discovery and editorial review, 12 December 2026

This pass sampled shared page templates from the sitemap. Chrome loaded 31 representative URLs in a local web build at 390 × 844 in light mode and 1366 × 880 in dark mode. Each visit used `?ci_test=true`, with outbound traffic blocked and the newsletter dismissed. The sample covers each route below and does not establish that every page or external image works.

| Page family | Sample routes | Findings and checks |
| --- | --- | --- |
| Drummers | `/drummer/dave-lombardo`, `/drummer/mikkey-dee`, `/drummer/lars-ulrich/cymbals` | Readable quick facts and biography, stacked on mobile. Check the portrait, equipment headings and source links. |
| Discovery | `/bands`, `/bands/metallica`, `/genres`, `/genre/death`, `/brands`, `/brands/tama` | Fixed empty directories on direct visits and missing current setups on brand pages. Clear an empty search, search for Metallica and open its band page. |
| Gear | `/gear`, `/gear/drums`, `/gear/hardware`, `/gear/item/tama-starclassic-walnut-birch-drums`, `/cymbals`, `/drumsticks`, `/snares`, `/pedals` | Fixed missing labels, inactive filters and stale gear API rewrite. Open drum kits, select Tama, reset to all brands and open the Starclassic product. Four category links lead to the dedicated hubs. |
| Reading | `/articles`, `/articles/jocke-wallgren-drum-setup`, `/lists`, `/lists/fastest-metal-drummers`, `/guides` | Restored the rankings directory at `/lists`. Check searches for Jocke and fastest, then open both details. Long gear descriptions wrap within the article. |
| Songs and techniques | `/songs`, `/songs/fastest-metal-songs`, `/techniques`, `/techniques/blast-beat` | Fixed contrast in both themes and tightened mobile cards. |
| Data and updates | `/studies`, `/studies/most-used-gear-brands-metal`, `/stats`, `/news`, `/gear-news` | Check study headings, tables, feed filters and date labels. Wide tables and source filters scroll inside their own containers. |

The browser checks used local API handlers. After release, verify the production gear rewrite, image proxy and canonical URLs, including cold visits to `/bands`, `/brands`, `/articles`, `/news`, `/gear-news` and `/stats` after the global metadata component has settled. The API regression checks are in `tests/discovery.test.mjs`.

## Combined release checks

The integrated web build was loaded in Chrome on 125 distinct paths at 390 × 820 in light mode and 1280 × 820 in dark mode. This covers shared templates, all 12 editorial equipment comparisons, all ten product pages, instrument landing pages and selected deep links. It is a sample of the rendered site. All 3,166 sitemap paths were also checked through the server metadata resolver. The tap-tempo alias at `/bpm-tap` intentionally points to `/bpm`. A missing shared ranking returns to the tier builder.

- `/tools/compare` lets readers compare players. `/compare` lists equipment guides. Existing player links, query aliases and the three-player view remain usable.
- The budget directory compares setups with all five priced gear groups. A lack of documented gear no longer produces an empty directory or an artificially cheap kit.
- Tool checks cover keyboard and touch controls, reload, browser history, failed requests, budget limits, saved searches and sharing. A temporary database supports vote deduplication and reopening a ranking without generating public votes.
- The generic homepage metadata no longer overwrites the checked directories and editorial links. Comparison scores are editorial. They do not appear as aggregate customer reviews in structured data.
- Product pages link local artist portraits to the correct profiles. They omit generic photos that previously showed a different product. Prices are estimates. Structured data omits unverified stock levels and retailer offers.
- The homepage request check found no duplicate image fetches or early downloads of restricted article and ranking chunks.

The local preview uses isolated storage. External notifications and production subscriptions must be tested separately. The canonical URL scan and rendered layout checks cannot predict future search rankings.
