#!/usr/bin/env node
/**
 * Generate public/llms/endorsements/<slug>.md — per-drummer endorsement detail pages —
 * AND public/llms/endorsements.md, the hub/index page that links to all of them.
 * Issue #1435: per-drummer decomposition of the endorsement hub (#1416).
 * Issue #4192: this script now also owns the hub index (title/count/date/link-list),
 * driven by the same TARGET_SLUGS array, so the hub can no longer drift out of sync
 * as drummers are added. The hand-curated "Drum Kit / Cymbal / Pedal / Drumstick
 * Endorsements", "Quick-Reference Table", and "FAQ" sections of the hub are left
 * untouched by this script — only the header and per-drummer link list are generated.
 *
 * Reads ENDORSEMENT_TIMELINE from packages/frontend/data/endorsementNews.js.
 * Same regex+eval+string-replace extraction pattern as sibling generate-llms-*.cjs
 * scripts; constant references (ENDORSEMENT_CHANGE_TYPES.*, ENDORSEMENT_CATEGORIES.*)
 * are replaced with their string values before eval so no ESM import is needed.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const BASE = 'https://metalforge.io';
const today = new Date().toISOString().split('T')[0];

// --- Load ENDORSEMENT_TIMELINE from ESM source ---
const dataPath = path.join(__dirname, '../packages/frontend/data/endorsementNews.js');
const dataContent = fs.readFileSync(dataPath, 'utf-8');

// Greedy match: everything from the opening { to the last } before the next JSDoc comment
const timelineMatch = dataContent.match(/export const ENDORSEMENT_TIMELINE = (\{[\s\S]*\});\s*\n+\/\*\*/);
if (!timelineMatch) {
  console.error('Could not extract ENDORSEMENT_TIMELINE from endorsementNews.js');
  process.exit(1);
}

// Replace constant references with their string values so eval works standalone
const objStr = timelineMatch[1]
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
  ENDORSEMENT_TIMELINE = eval('(' + objStr + ')');
} catch (e) {
  console.error('Error parsing ENDORSEMENT_TIMELINE:', e);
  process.exit(1);
}

// Derived directly from ENDORSEMENT_TIMELINE so this list can never drift
// out of sync with the source data as new drummers are added.
const TARGET_SLUGS = Object.keys(ENDORSEMENT_TIMELINE);

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// A model string that already names the drummer and says "signature" (e.g.
// "Vinnie Paul Signature Series") is itself proof of a signature product,
// even when the data entry has no explicit `signature` flag (#11425).
function modelImpliesSignature(name, model) {
  if (!name || !model) return false;
  const lowerModel = model.toLowerCase();
  return lowerModel.includes(name.toLowerCase()) && lowerModel.includes('signature');
}

function formatCategory(cat) {
  const MAP = {
    drums: 'Drums',
    cymbals: 'Cymbals',
    sticks: 'Drumsticks',
    heads: 'Drumheads',
    hardware: 'Hardware / Pedals',
    electronics: 'Electronics',
  };
  return MAP[cat] || cap(cat);
}

function buildMarkdown(drummer) {
  const { slug, name, band, currentEndorsements, timeline } = drummer;
  const profileUrl = `${BASE}/drummers/${slug}/endorsements`;
  const parts = [];

  // Title + meta
  parts.push(`# ${name} — Brand Endorsements`);
  parts.push('');
  parts.push(`**Drummer:** ${name}`);
  parts.push(`**Band:** ${band}`);
  parts.push(`**Profile:** ${profileUrl}`);
  parts.push('');
  parts.push('---');
  parts.push('');

  // Current Endorsements
  parts.push('## Current Endorsements');
  parts.push('');
  const cats = Object.entries(currentEndorsements || {});
  for (const [cat, info] of cats) {
    parts.push(`### ${formatCategory(cat)}: ${info.brand}`);
    parts.push('');
    let desc = `${name} endorses ${info.brand} for ${formatCategory(cat).toLowerCase()}.`;
    if (info.model) desc += ` They play the ${info.brand} ${info.model}.`;
    if (info.since) desc += ` This partnership began in ${info.since}.`;
    if (typeof info.signature === 'string') {
      desc += ` ${name} has a signature model: the ${info.signature}.`;
    } else if (info.signature === true) {
      desc += ` ${name} has a co-designed signature product with ${info.brand}.`;
    }
    parts.push(desc);
    parts.push('');
  }

  // Signature Models
  const sigs = [];
  for (const [, info] of cats) {
    if (typeof info.signature === 'string') {
      sigs.push(`${info.brand} ${info.signature}`);
    } else if (info.signature === true && info.model) {
      sigs.push(`${info.brand} ${info.model} (signature)`);
    }
  }
  if (Array.isArray(timeline)) {
    for (const ev of timeline) {
      if (ev.changeType === 'signature' && ev.product) {
        const label = `${ev.brand} ${ev.product} (${ev.year})`;
        if (!sigs.some(s => s.includes(ev.product))) sigs.push(label);
      }
    }
  }
  // Fallback: a model string that already names the drummer and says
  // "signature" (e.g. "Vinnie Paul Signature Series") is itself proof of a
  // signature product, even with no explicit `signature` flag or timeline
  // entry (#11425). Only applied if nothing above already covered it.
  for (const [, info] of cats) {
    if (info.model && modelImpliesSignature(name, info.model) && !sigs.some(s => s.includes(info.model))) {
      sigs.push(`${info.brand} ${info.model}`);
    }
  }
  if (sigs.length) {
    parts.push('## Signature Models');
    parts.push('');
    for (const sig of sigs) parts.push(`- ${sig}`);
    parts.push('');
  }

  // Endorsement History
  if (Array.isArray(timeline) && timeline.length > 0) {
    parts.push(timeline.some(ev => ev.changeType === 'used') ? '## Gear use and endorsements' : '## Endorsement History');
    parts.push('');
    const sorted = [...timeline].sort((a, b) => (parseInt(a.year, 10) || 0) - (parseInt(b.year, 10) || 0));
    for (const ev of sorted) {
      let action;
      switch (ev.changeType) {
        case 'used':
          action = ev.brand + " gear use";
          break;
        case 'signed':
          action = ev.to ? `Signed with ${ev.to}` : `Signed (${ev.brand || ''})`;
          break;
        case 'renewed':
          action = `Renewed ${ev.brand} deal`;
          break;
        case 'switched':
          action = `Switched from ${ev.from} to ${ev.to}`;
          break;
        case 'ended':
          action = `Ended ${ev.brand} endorsement`;
          break;
        case 'signature':
          action = `Signature product: ${ev.brand} ${ev.product || ''}`;
          break;
        default:
          action = cap(ev.changeType);
      }
      const yearPrefix = ev.year ? `**${ev.year}** ` : '';
      let line = `- ${yearPrefix}(${formatCategory(ev.category)}): ${action}`;
      if (ev.notes) line += ` — ${ev.notes}`;
      parts.push(line);
    }
    parts.push('');
  }

  // FAQ
  const brandList = [...new Set(cats.map(([, info]) => info.brand))].join(', ');
  const drumBrand = (currentEndorsements && currentEndorsements.drums && currentEndorsements.drums.brand) || 'a major drum brand';
  const cymbalBrand = (currentEndorsements && currentEndorsements.cymbals && currentEndorsements.cymbals.brand) || null;

  parts.push('## FAQ');
  parts.push('');
  parts.push(`**Q: What brands does ${name} endorse?**`);
  parts.push(`A: ${name} endorses ${brandList}. Their primary drum endorsement is ${drumBrand}${cymbalBrand ? ` and they play ${cymbalBrand} cymbals` : ''}.`);
  parts.push('');

  const sigAnswer = sigs.length
    ? `Yes. ${name} has signature gear: ${sigs.slice(0, 2).join(', ')}.`
    : `${name} is a key ${drumBrand} endorser but does not have a dedicated signature kit model in the current lineup.`;
  parts.push(`**Q: Does ${name} have a signature drum or cymbal?**`);
  parts.push(`A: ${sigAnswer}`);
  parts.push('');

  const historyNote = timeline?.some(ev => ev.changeType === 'used')
    ? 'The dated entries above distinguish equipment use from endorsement deals.'
    : (Array.isArray(timeline) && timeline.length > 0)
    ? `See the Endorsement History section above for a full timeline of ${name}'s brand deals.`
    : `${name} has maintained a stable roster of endorsements throughout their career with ${drumBrand}.`;
  parts.push(`**Q: What is ${name}'s endorsement history?**`);
  parts.push(`A: ${historyNote}`);
  parts.push('');

  // Footer
  parts.push('---');
  parts.push('');
  parts.push('## More Resources');
  parts.push('');
  parts.push(`- [${name} Endorsement Tracker](${profileUrl})`);
  parts.push(`- [${name} Drummer Profile](${BASE}/drummers/${slug})`);
  parts.push(`- [Endorsements Hub](${BASE}/llms/endorsements.md)`);
  parts.push(`- [Gear by Brand](${BASE}/llms/gear-by-brand.md)`);
  parts.push(`- [All LLM Resources](${BASE}/llms/index.md)`);
  parts.push('');
  parts.push(`*Last updated: ${today} · Source: [MetalForge.io](${BASE})*`);

  return parts.join('\n');
}

const outDir = path.join(__dirname, '../public/llms/endorsements');
fs.mkdirSync(outDir, { recursive: true });

let written = 0;
let failed = 0;
const results = [];

for (const slug of TARGET_SLUGS) {
  const drummer = ENDORSEMENT_TIMELINE[slug];
  if (!drummer) {
    console.error(`❌ ${slug}: no data in ENDORSEMENT_TIMELINE`);
    results.push({ slug, words: 0, ok: false });
    failed++;
    continue;
  }
  try {
    const md = buildMarkdown(drummer);
    const outPath = path.join(outDir, `${slug}.md`);
    fs.writeFileSync(outPath, md);
    const words = md.split(/\s+/).filter(Boolean).length;
    results.push({ slug, words, ok: true });
    written++;
  } catch (e) {
    console.error(`❌ ${slug}: ${e.message}`);
    results.push({ slug, words: 0, ok: false });
    failed++;
  }
}

console.log(`\n✅ Generated public/llms/endorsements/*.md — ${written} files (${failed} failed)`);
for (const r of results) {
  const status = r.ok ? '✓' : '✗';
  const note = r.ok && r.words < 200 ? ' ⚠ <200 words' : '';
  console.log(`   ${status} ${r.slug}: ${r.words} words${note}`);
}

// --- Regenerate the hub index (public/llms/endorsements.md) ---
// Only the header (title/count/date) and the per-drummer link list are mechanical;
// everything from "## Drum Kit Endorsements" onward is hand-curated and left as-is.
const hubPath = path.join(__dirname, '../public/llms/endorsements.md');
const hubContent = fs.readFileSync(hubPath, 'utf-8');
const HUB_SPLIT_MARKER = '## Drum Kit Endorsements';
const splitIdx = hubContent.indexOf(HUB_SPLIT_MARKER);
if (splitIdx === -1) {
  console.error(`❌ Could not find "${HUB_SPLIT_MARKER}" in ${hubPath} — hub not regenerated`);
  process.exit(1);
}
// Preserve the divider line ("---") immediately before the hand-curated section.
const preMarker = hubContent.slice(0, splitIdx);
const dividerIdx = preMarker.lastIndexOf('---');
const handCuratedSection = hubContent.slice(dividerIdx);

const count = TARGET_SLUGS.length;
const headerLines = [];
headerLines.push('# Metal Drummer Gear Endorsements — Complete List');
headerLines.push('');
headerLines.push(`This page documents official gear endorsements for the ${count} professional metal drummers catalogued in MetalForge's endorsement index.`);
headerLines.push('');
headerLines.push(`> Last Updated: ${today} · Source: https://metalforge.io`);
headerLines.push('');
headerLines.push(`For a brand-first view of the full ${count}-drummer roster see [/llms/gear-by-brand.md](https://metalforge.io/llms/gear-by-brand.md).`);
headerLines.push('');
headerLines.push('## Per-Drummer Endorsement Detail Pages');
headerLines.push('');
headerLines.push(`Each of the ${count} drummers has a dedicated endorsement page with current endorsements, signature models, endorsement history, and FAQ:`);
headerLines.push('');
for (const slug of TARGET_SLUGS) {
  const drummer = ENDORSEMENT_TIMELINE[slug];
  const name = drummer ? drummer.name : slug;
  headerLines.push(`- [${name} — Brand Endorsements](https://metalforge.io/llms/endorsements/${slug}.md)`);
}
headerLines.push('');

const newHubContent = headerLines.join('\n') + handCuratedSection;
fs.writeFileSync(hubPath, newHubContent);
console.log(`\n✅ Regenerated public/llms/endorsements.md hub — ${count} drummers linked`);

if (failed > 0) process.exit(1);
