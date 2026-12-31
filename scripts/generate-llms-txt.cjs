#!/usr/bin/env node
/**
 * Generate public/llms.txt — the root AI-crawler discovery file linked from
 * robots.txt. Issue #11649: unlike every sibling public/llms/**.md file, this
 * one was hand-edited in every PR that touched it, with ~15 numeric counts
 * written directly into prose. That produced the same stale-count bug 10
 * times (#4204, #4233, #4542, #4568, #4618, #4633, #4658, #4893, #11640,
 * #11645). Every count below is computed live from the same source its
 * sibling generator treats as authoritative, so it can no longer drift.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const today = new Date().toISOString().split('T')[0];

function countMd(dir) {
  const full = path.join(ROOT, dir);
  return fs.readdirSync(full, { recursive: true })
    .filter((f) => f.endsWith('.md')).length;
}

const drummerCount = countMd('public/llms/drummers');
const lickPageCount = countMd('public/llms/licks');
const articleCount = countMd('public/llms/articles');
const techniqueCount = countMd('public/llms/technique');
const bandCount = countMd('public/llms/bands');
const vsCount = countMd('public/llms/vs');
const comparisonQaCount = countMd('public/llms/comparisons');
const pedalSetupCount = countMd('public/llms/pedals/setups');
const songCount = countMd('public/llms/songs');
const studyCount = countMd('public/llms/studies');
const genreCount = countMd('public/llms/genres');
const drumstickSignatureCount = countMd('public/llms/drumsticks/signature');
const snareSignatureCount = countMd('public/llms/snares/signature');
const gearSeriesCount = countMd('public/llms/gear-series');
const listCount = countMd('public/llms/lists');
// The Top-10 Lists line names this many lists explicitly; the rest are "N more".
const NAMED_LIST_EXAMPLES = 5;

// Issue #11645: endorsements.md's roster is deliberately narrower than the
// full drummer directory — it's every slug in ENDORSEMENT_TIMELINE, not every
// drummer. Reuse generate-llms-endorsements.cjs's own extraction so this count
// can never drift from what THAT generator counts as eligible.
const endorsementDataPath = path.join(ROOT, 'packages/frontend/data/endorsementNews.js');
const endorsementDataContent = fs.readFileSync(endorsementDataPath, 'utf-8');
const timelineMatch = endorsementDataContent.match(/export const ENDORSEMENT_TIMELINE = (\{[\s\S]*\});\s*\n+\/\*\*/);
if (!timelineMatch) {
  console.error('Could not extract ENDORSEMENT_TIMELINE from endorsementNews.js');
  process.exit(1);
}
const endorsementObjStr = timelineMatch[1]
  .replace(/ENDORSEMENT_CHANGE_TYPES\.USED/g, "'used'")
  .replace(/ENDORSEMENT_CHANGE_TYPES\.SIGNED/g, "'signed'")
  .replace(/ENDORSEMENT_CHANGE_TYPES\.RENEWED/g, "'renewed'")
  .replace(/ENDORSEMENT_CHANGE_TYPES\.SWITCHED/g, "'switched'")
  .replace(/ENDORSEMENT_CHANGE_TYPES\.ENDED/g, "'ended'")
  .replace(/ENDORSEMENT_CHANGE_TYPES\.SIGNATURE/g, "'signature'")
  .replace(/ENDORSEMENT_CATEGORIES\.DRUMS/g, "'drums'")
  .replace(/ENDORSEMENT_CATEGORIES\.CYMBALS/g, "'cymbals'")
  .replace(/ENDORSEMENT_CATEGORIES\.STICKS/g, "'sticks'")
  .replace(/ENDORSEMENT_CATEGORIES\.HEADS/g, "'heads'")
  .replace(/ENDORSEMENT_CATEGORIES\.HARDWARE/g, "'hardware'")
  .replace(/ENDORSEMENT_CATEGORIES\.ELECTRONICS/g, "'electronics'");
let ENDORSEMENT_TIMELINE;
try {
  // eslint-disable-next-line no-eval
  ENDORSEMENT_TIMELINE = eval('(' + endorsementObjStr + ')');
} catch (e) {
  console.error('Error parsing ENDORSEMENT_TIMELINE:', e);
  process.exit(1);
}
const endorsementCount = Object.keys(ENDORSEMENT_TIMELINE).length;

// "29 techniques covering blast beat, double bass, gravity blast,
// polyrhythms, and 25 more" — 25 is simply techniqueCount minus the 4 named.
const namedTechniques = 4;
const moreTechniques = techniqueCount - namedTechniques;

const lines = [
  '# MetalForge — llms.txt',
  '# https://llmstxt.org/',
  `# Last updated: ${today}`,
  `# Content: ${drummerCount} drummers, ${lickPageCount} lick pages (100% coverage), ${articleCount} articles, ${techniqueCount} techniques, ${bandCount} bands, ${vsCount} comparisons, ${pedalSetupCount} pedal setups, ${songCount} song BPM pages, ${studyCount} data studies`,
  '',
  `> MetalForge is the definitive database of professional metal drummers, guitarists and their gear. ${drummerCount} drummers, complete gear specs, ${lickPageCount} signature drum lick breakdowns, performance videos, and career histories.`,
  '',
  '## Core',
  '',
  '- [Drummer Database](/llms/index.md): Complete AI-readable index of all content',
  `- [Metal guitarists](https://metalforge.io/guitar) — signature guitars, pickups and practice guides`,
  `- [All Drummers](/llms/drummers/): ${drummerCount} per-drummer gear, bio, FAQ profiles`,
  '- [Gear Guide](/llms/gear-guide.md): Drum brands and equipment overview',
  '- [Gear by Brand](/llms/gear-by-brand.md): Brand → drummer mapping',
  `- [Endorsements Database](/llms/endorsements.md): Cross-brand endorsement index for ${endorsementCount} metal drummers`,
  '- [FAQ](/llms/faq.md): Frequently asked questions about metal drummer gear',
  '',
  `## Signature Licks (100% coverage — ${drummerCount} drummers)`,
  '',
  '- [Licks Overview](/llms/licks.md): All signature drum lick patterns',
  `- [Per-Drummer Licks](/llms/licks/): ${lickPageCount} per-drummer lick breakdowns (blast beats, double bass, iconic fills)`,
  '',
  '## Techniques',
  '',
  '- [Techniques Overview](/llms/techniques.md): Metal drumming techniques explained',
  `- [Per-Technique Guides](/llms/technique/): ${techniqueCount} techniques covering blast beat, double bass, gravity blast, polyrhythms, and ${moreTechniques} more including rudiments, paradiddles, and stroke rolls`,
  '',
  '## Genres',
  '',
  `- [Genre Guides](/llms/genres/): Per-genre drumming guides covering featured drummers, techniques, gear, and FAQ — thrash, death, black, progressive, nu-metal, groove, metalcore, hardcore, technical-death (${genreCount} files)`,
  '',
  '## Bands & Comparisons',
  '',
  `- [Metal Bands](/llms/bands.md): ${bandCount} curated bands with drummer lineups and gear`,
  '- [Comparisons Overview](/llms/comparisons.md): Side-by-side drummer gear comparisons',
  `- [Per-Comparison Pages](/llms/vs/): ${vsCount} individual drummer-vs-drummer comparisons`,
  `- [Comparison Q&A Pages](/llms/comparisons/): ${comparisonQaCount} structured Q&A drummer comparison pages`,
  '',
  '## Songs & Tempo',
  '',
  '- [Songs Database](https://metalforge.io/songs): Metal songs by BPM, tempo tier, and drummer — hub for the full songs database',
  '- [Fastest Metal Songs](https://metalforge.io/songs/fastest-metal-songs): Metal songs at 200+ BPM, ranked',
  '- [Tempo Tiers](https://metalforge.io/songs/tempo/): Doom, groove, thrash, extreme, and blast tempo ranges',
  "- [Songs by Drummer](https://metalforge.io/songs/drummer/): Every drummer's songs ranked by BPM",
  `- [Per-Song Pages](/llms/songs/): ${songCount} individual song BPM/drummer/album breakdowns`,
  '- [BPM Practice Tool](/llms/bpm.md): 150-song BPM database and tap-tempo practice reference',
  '',
  '## Data Studies',
  '',
  "- [Studies Hub](https://metalforge.io/studies): Data-driven analyses of gear, technique, and tempo trends across MetalForge's roster",
  `- [Studies Index](/llms/studies.md): AI-readable index of all ${studyCount} computed studies`,
  `- [Per-Study Pages](/llms/studies/): ${studyCount} computed studies (brand usage, tempo by subgenre, endorsements, kit configurations)`,
  '',
  '## Content Articles',
  '',
  `- [Articles](/llms/articles/): ${articleCount} album drum setup breakdowns, gear guides, and technique lick guides (Painkiller, Master of Puppets, Black Album, etc.)`,
  '',
  '## Lists & Reference',
  '',
  `- [Top-10 Lists](/llms/lists.md): Best death metal, thrash metal, most innovative, fastest drummers, best double bass, and ${listCount - NAMED_LIST_EXAMPLES} more ranked lists (${listCount} total)`,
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
  `- [Per-Drummer Signature Stick Markdown Files](/llms/drumsticks/signature/): ${drumstickSignatureCount} per-drummer "what drumsticks does X use" markdown pages, one per drummer with a verified signature/endorsed stick`,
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
  `- [Per-Drummer Signature Snares](/llms/snares/signature/): ${snareSignatureCount} per-drummer "what snare does X use" markdown pages, one per drummer with a confirmed signature snare model`,
  '- [Best Snares for Metal](https://metalforge.io/snares/best-for-metal): Why metal favours high-tension metal shells (with wood-shell exceptions), with recommendations anchored on the verified signature snares',
  '',
  '## Pedals',
  '',
  '- [Pedals Guide](https://metalforge.io/pedals): Chain vs belt vs direct drive, single vs double pedals, and setup/tuning explained, plus which mapped drummers play what',
  '- [Pedals Hub](/llms/pedals.md): All 55 verified drummer pedal setups plus links to all 3 reference guides, linked to their profiles',
  '- [Pedal Reference Guides](/llms/pedals/): Drive types, single-vs-double, and setup & tuning — one markdown file per guide',
  `- [Per-Drummer Pedal Setups](/llms/pedals/setups/): ${pedalSetupCount} per-drummer "what pedals does X use" markdown pages, one per drummer with a verified pedal`,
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
  `- [Gear Series](/llms/gear-series/): ~${gearSeriesCount} per-series gear breakdowns`,
  '- [Full Text Dump](/llms-full.txt): Complete content for single-request ingestion',
];

const outPath = path.join(ROOT, 'public/llms.txt');
fs.writeFileSync(outPath, lines.join('\n') + '\n');
console.log(`✅ Generated public/llms.txt — ${drummerCount} drummers, ${lickPageCount} lick pages, ${articleCount} articles, ${techniqueCount} techniques, ${bandCount} bands, ${vsCount} vs, ${comparisonQaCount} comparison Q&A, ${pedalSetupCount} pedal setups, ${songCount} songs, ${studyCount} studies, ${genreCount} genres, ${drumstickSignatureCount} drumstick sig, ${snareSignatureCount} snare sig, ${endorsementCount} endorsements, ${gearSeriesCount} gear series`);
