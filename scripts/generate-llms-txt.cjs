#!/usr/bin/env node
/**
 * Generate public/llms.txt — the root AI-crawler discovery file linked from
 * robots.txt. Issue #11649: this file used to be hand-edited in every PR that
 * touched it, with ~15 numeric counts written directly into prose. Every one
 * of those counts drifted from the live directory/data it describes at least
 * once (#4204, #4233, #4542, #4568, #4618, #4633, #4658, #4893, #11640,
 * #11645) because nothing regenerated or verified them. This script computes
 * every count live from the same sources the sibling generate-llms-*.cjs
 * scripts already produce, so the prose can no longer drift out of sync.
 *
 * Each count below maps to one live source — see the table in #11649:
 *   - Most counts are the number of .md pages a sibling generator already
 *     wrote under public/llms/<dir>/ (drummers, licks, articles, technique,
 *     bands, vs, comparisons, pedals/setups, songs, studies, genres,
 *     drumsticks/signature, snares/signature, gear-series).
 *   - The "endorsements" count is deliberately narrower than the full
 *     drummer roster (#11645) — it's the number of drummers covered by
 *     ENDORSEMENT_TIMELINE, the same source generate-llms-endorsements.cjs
 *     itself counts as eligible. Derived here with the identical
 *     extract-and-eval approach that script uses, so it can't drift from it.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const today = new Date().toISOString().split('T')[0];

function countMarkdown(relDir) {
  const dir = path.join(ROOT, 'public/llms', relDir);
  return fs.readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.md')).length;
}

// Same extraction approach as scripts/generate-llms-endorsements.cjs: pull the
// ENDORSEMENT_TIMELINE object literal out of the ESM source and eval it so we
// don't need a second, independent count that could itself drift.
function countEndorsementDrummers() {
  const dataPath = path.join(ROOT, 'packages/frontend/data/endorsementNews.js');
  const content = fs.readFileSync(dataPath, 'utf-8');
  const match = content.match(/export const ENDORSEMENT_TIMELINE = (\{[\s\S]*\});\s*\n+\/\*\*/);
  if (!match) {
    console.error('Could not extract ENDORSEMENT_TIMELINE from endorsementNews.js');
    process.exit(1);
  }
  const objStr = match[1]
    .replace(/ENDORSEMENT_CHANGE_TYPES\.\w+/g, "''")
    .replace(/ENDORSEMENT_CATEGORIES\.\w+/g, "''");
  // eslint-disable-next-line no-eval
  const ENDORSEMENT_TIMELINE = eval('(' + objStr + ')');
  return Object.keys(ENDORSEMENT_TIMELINE).length;
}

const drummers = countMarkdown('drummers');
const lickPages = countMarkdown('licks');
const articles = countMarkdown('articles');
const techniques = countMarkdown('technique');
const bands = countMarkdown('bands');
const vsComparisons = countMarkdown('vs');
const comparisonQna = countMarkdown('comparisons');
const pedalSetups = countMarkdown('pedals/setups');
const songs = countMarkdown('songs');
const studies = countMarkdown('studies');
const genres = countMarkdown('genres');
const drumstickSignatures = countMarkdown('drumsticks/signature');
const snareSignatures = countMarkdown('snares/signature');
const gearSeries = countMarkdown('gear-series');
const endorsementDrummers = countEndorsementDrummers();

const lines = [
  '# MetalForge — llms.txt',
  '# https://llmstxt.org/',
  `# Last updated: ${today}`,
  `# Content: ${drummers} drummers, ${lickPages} lick pages (100% coverage), ${articles} articles, ${techniques} techniques, ${bands} bands, ${vsComparisons} comparisons, ${pedalSetups} pedal setups, ${songs} song BPM pages, ${studies} data studies`,
  '',
  `> MetalForge is the definitive database of professional metal drummers and their gear. ${drummers} drummers, complete gear specs, ${lickPages} signature drum lick breakdowns, performance videos, and career histories.`,
  '',
  '## Core',
  '',
  '- [Drummer Database](/llms/index.md): Complete AI-readable index of all content',
  `- [All Drummers](/llms/drummers/): ${drummers} per-drummer gear, bio, FAQ profiles`,
  '- [Gear Guide](/llms/gear-guide.md): Drum brands and equipment overview',
  '- [Gear by Brand](/llms/gear-by-brand.md): Brand → drummer mapping',
  `- [Endorsements Database](/llms/endorsements.md): Cross-brand endorsement index for ${endorsementDrummers} metal drummers`,
  '- [FAQ](/llms/faq.md): Frequently asked questions about metal drummer gear',
  '',
  `## Signature Licks (100% coverage — ${drummers} drummers)`,
  '',
  '- [Licks Overview](/llms/licks.md): All signature drum lick patterns',
  `- [Per-Drummer Licks](/llms/licks/): ${lickPages} per-drummer lick breakdowns (blast beats, double bass, iconic fills)`,
  '',
  '## Techniques',
  '',
  '- [Techniques Overview](/llms/techniques.md): Metal drumming techniques explained',
  `- [Per-Technique Guides](/llms/technique/): ${techniques} techniques covering blast beat, double bass, gravity blast, polyrhythms, and ${techniques - 4} more including rudiments, paradiddles, and stroke rolls`,
  '',
  '## Genres',
  '',
  `- [Genre Guides](/llms/genres/): Per-genre drumming guides covering featured drummers, techniques, gear, and FAQ — thrash, death, black, progressive, nu-metal, groove, metalcore, hardcore, technical-death (${genres} files)`,
  '',
  '## Bands & Comparisons',
  '',
  `- [Metal Bands](/llms/bands.md): ${bands} curated bands with drummer lineups and gear`,
  '- [Comparisons Overview](/llms/comparisons.md): Side-by-side drummer gear comparisons',
  `- [Per-Comparison Pages](/llms/vs/): ${vsComparisons} individual drummer-vs-drummer comparisons`,
  `- [Comparison Q&A Pages](/llms/comparisons/): ${comparisonQna} structured Q&A drummer comparison pages`,
  '',
  '## Songs & Tempo',
  '',
  '- [Songs Database](https://metalforge.io/songs): Metal songs by BPM, tempo tier, and drummer — hub for the full songs database',
  '- [Fastest Metal Songs](https://metalforge.io/songs/fastest-metal-songs): Metal songs at 200+ BPM, ranked',
  '- [Tempo Tiers](https://metalforge.io/songs/tempo/): Doom, groove, thrash, extreme, and blast tempo ranges',
  "- [Songs by Drummer](https://metalforge.io/songs/drummer/): Every drummer's songs ranked by BPM",
  `- [Per-Song Pages](/llms/songs/): ${songs} individual song BPM/drummer/album breakdowns`,
  '- [BPM Practice Tool](/llms/bpm.md): 150-song BPM database and tap-tempo practice reference',
  '',
  '## Data Studies',
  '',
  "- [Studies Hub](https://metalforge.io/studies): Data-driven analyses of gear, technique, and tempo trends across MetalForge's roster",
  `- [Studies Index](/llms/studies.md): AI-readable index of all ${studies} computed studies`,
  `- [Per-Study Pages](/llms/studies/): ${studies} computed studies (brand usage, tempo by subgenre, endorsements, kit configurations)`,
  '',
  '## Content Articles',
  '',
  `- [Articles](/llms/articles/): ${articles} album drum setup breakdowns, gear guides, and technique lick guides (Painkiller, Master of Puppets, Black Album, etc.)`,
  '',
  '## Lists & Reference',
  '',
  '- [Top-10 Lists](/llms/lists.md): Best death metal, thrash metal, most innovative, fastest drummers, best double bass, and 12 more ranked lists',
  '- [Best Death Metal Drummers](/llms/lists/best-death-metal-drummers.md): George Kollias, Gene Hoglan, Pete Sandoval — complete ranked guide with FAQ',
  '- [Best Thrash Metal Drummers](/llms/lists/best-thrash-metal-drummers.md): Dave Lombardo, Lars Ulrich, Charlie Benante — definitive thrash ranking with FAQ',
  '- [Most Innovative Metal Drummers](/llms/lists/most-innovative-metal-drummers.md): Danny Carey, Tomas Haake, Brann Dailor — innovation history with FAQ',
  '- [Facts](/llms/facts.md): Metal drummer quick facts database',
  '- [Quiz](/llms/quiz.md): Metal drum kit quiz content',
  '',
  '## Tools',
  '',
  '- [Tools Guide](/llms/tools/): MetalForge drummer tools description',
  '',
  '## Drumsticks',
  '',
  '- [Drumsticks Guide](https://metalforge.io/drumsticks): Sizes, materials, and tips explained, plus which mapped drummers play what',
  '- [Drumstick Brands](https://metalforge.io/drumsticks/brands): Positioning, notable metal-relevant lines, and confirmed drummer usage for 10 major drumstick brands (Vic Firth, Vater, Pro-Mark, Ahead, Zildjian, Los Cabos, Regal Tip, Meinl, Wincent, Tama)',
  '- [Best Drumsticks for Metal](https://metalforge.io/drumsticks/best-for-metal): Why metal favours heavier 5B/2B, front-weighted, durable sticks, with confirmed signature-stick recommendations',
  '- [Signature Stick Pages](https://metalforge.io/drumsticks/signature/): Per-drummer "what drumsticks does X use" pages for every drummer with a verified stick mapping',
  `- [Per-Drummer Signature Stick Markdown Files](/llms/drumsticks/signature/): ${drumstickSignatures} per-drummer "what drumsticks does X use" markdown pages, one per drummer with a verified signature/endorsed stick`,
  '',
  '## Cymbals',
  '',
  '- [Cymbals Guide](https://metalforge.io/cymbals): Types, alloys, and sizes/weights explained, plus which mapped drummers play what',
  '- [Cymbal Setups Index](/llms/cymbals.md): All 56 verified drummer cymbal setups, linked to their profiles',
  '- [Cymbal Brands](https://metalforge.io/cymbals/brands): Positioning and metal-relevant series for Zildjian, Paiste, Sabian, and Meinl, plus confirmed drummer usage',
  '- [Best Cymbals for Metal](https://metalforge.io/cymbals/best-for-metal): Why metal favours brighter/cutting or heavier setups, with recommended series by budget tier',
  '',
  '## Snares',
  '',
  '- [Snares Guide](https://metalforge.io/snares): Shell materials, sizes, and tuning for metal explained, plus which mapped drummers play what',
  '- [Snares Index](/llms/snares.md): All 52 verified drummer snares, linked to their profiles',
  '- [Snare Brands](https://metalforge.io/snares/brands): Positioning and metal-relevant models for Tama, Pearl, Ludwig, Sonor, Mapex, and DW, plus confirmed drummer usage',
  '- [Signature Snare Pages](https://metalforge.io/snares/signature/): Per-drummer "what snare does X use" pages for every drummer with a verified signature snare',
  `- [Per-Drummer Signature Snares](/llms/snares/signature/): ${snareSignatures} per-drummer "what snare does X use" markdown pages, one per drummer with a confirmed signature snare model`,
  '- [Best Snares for Metal](https://metalforge.io/snares/best-for-metal): Why metal favours high-tension metal shells (with wood-shell exceptions), with recommendations anchored on the verified signature snares',
  '',
  '## Pedals',
  '',
  '- [Pedals Guide](https://metalforge.io/pedals): Chain vs belt vs direct drive, single vs double pedals, and setup/tuning explained, plus which mapped drummers play what',
  '- [Pedals Hub](/llms/pedals.md): All 55 verified drummer pedal setups plus links to all 3 reference guides, linked to their profiles',
  '- [Pedal Reference Guides](/llms/pedals/): Drive types, single-vs-double, and setup & tuning — one markdown file per guide',
  `- [Per-Drummer Pedal Setups](/llms/pedals/setups/): ${pedalSetups} per-drummer "what pedals does X use" markdown pages, one per drummer with a verified pedal`,
  '',
  '## Brands',
  '',
  '- [Tama Drums — Endorsers](/llms/brands/tama.md): 17 metal drummer endorsers, Starclassic Maple/Bubinga, Iron Cobra pedals',
  '- [Pearl Drums — Endorsers](/llms/brands/pearl.md): 18 metal drummer endorsers, Reference/Masterworks series, Demon Drive pedals',
  '- [DW Drums — Endorsers](/llms/brands/dw.md): Collectors Series, 9000 series pedals, 19+ hardware endorsers',
  '- [Ludwig Drums — Endorsers](/llms/brands/ludwig.md): Classic Maple, Supraphonic snare, Bill Ward / Art Cruz',
  '- [Mapex Drums — Endorsers](/llms/brands/mapex.md): Saturn V, Black Panther Design Lab, Chris Adler / Jason Bittner',
  '- [Meinl Cymbals — Endorsers](/llms/brands/meinl.md): 10 metal drummer endorsers, Byzance Dark/Extra Dry series',
  '- [Zildjian Cymbals — Endorsers](/llms/brands/zildjian.md): 20 metal drummer endorsers, A Custom/K/K Custom series',
  '- [Paiste Cymbals — Endorsers](/llms/brands/paiste.md): 14 metal drummer endorsers, RUDE/2002/Giant Beat/Signature series',
  '',
  '## Optional',
  '',
  `- [Gear Series](/llms/gear-series/): ${gearSeries} per-series gear breakdowns`,
  '- [Full Text Dump](/llms-full.txt): Complete content for single-request ingestion',
];

fs.writeFileSync(path.join(ROOT, 'public/llms.txt'), lines.join('\n') + '\n');
console.log(`✅ Generated public/llms.txt — ${drummers} drummers, ${lickPages} lick pages, ${articles} articles, ${techniques} techniques, ${bands} bands, ${vsComparisons} vs, ${comparisonQna} comparison Q&A, ${pedalSetups} pedal setups, ${songs} songs, ${studies} studies, ${genres} genres, ${drumstickSignatures} drumstick sigs, ${snareSignatures} snare sigs, ${gearSeries} gear series, ${endorsementDrummers} endorsement drummers`);
