#!/usr/bin/env node
/**
 * Generate public/llms/signature-gear/<gearSlug>.md — the /llms/ markdown
 * mirror of the 6 live /drummers/<slug>/signature/<gearSlug> Signature Gear
 * Spotlight pages (Issue #11671). api/sitemap.js:357-365 lists all 6 pages;
 * data lives in packages/frontend/data/signatureGear.js (SIGNATURE_GEAR).
 * These Spotlight pages are a different, more structured content type than
 * the generic signature-gear-guide *articles* already mirrored under
 * public/llms/articles/ — specs table, pricing, FAQ, schema-backed Product
 * data — and had zero markdown coverage until this generator.
 *
 * Reads SIGNATURE_GEAR via the same regex+eval extraction pattern used by
 * every sibling generate-llms-*.cjs script (e.g. generate-llms-gear-history.cjs).
 * Content is built directly from the fields SignatureGearSpotlightPage
 * renders, so the two surfaces can never disagree. Only sections backed by
 * data in the source entry are emitted — nothing is fabricated for entries
 * missing a given field (e.g. no `faq` block).
 */

'use strict';
const fs = require('fs');
const path = require('path');

const BASE = 'https://metalforge.io';
const today = new Date().toISOString().split('T')[0];

const dataPath = path.join(__dirname, '../packages/frontend/data/signatureGear.js');
const source = fs.readFileSync(dataPath, 'utf-8');
const gearMatch = source.match(/export const SIGNATURE_GEAR\s*=\s*(\{[\s\S]*?\n\});/);
if (!gearMatch) {
  console.error('Could not extract SIGNATURE_GEAR from packages/frontend/data/signatureGear.js');
  process.exit(1);
}
let SIGNATURE_GEAR;
try {
  // eslint-disable-next-line no-eval
  SIGNATURE_GEAR = eval('(' + gearMatch[1] + ')');
} catch (e) {
  console.error('Error parsing SIGNATURE_GEAR:', e);
  process.exit(1);
}

// Dimension objects aren't a fixed shape across entries (a snare has
// diameter/depth/shell/finish, a drum kit has per-piece sizes, a stick has
// length/diameter/tip/taper) — render whatever keys the entry actually has
// rather than assuming a specific template.
function humanizeKey(key) {
  if (/[A-Z ]/.test(key)) return key; // already human-readable, e.g. "Kick Drum"
  return key.charAt(0).toUpperCase() + key.slice(1);
}

function renderDimensions(dimensions) {
  if (!dimensions || typeof dimensions !== 'object') return null;
  return Object.entries(dimensions)
    .map(([key, value]) => `${humanizeKey(key)}: ${value}`)
    .join(' | ');
}

function buildMarkdown(gear) {
  const { drummerName, drummerSlug, slug, fullName, gearType, brand, model } = gear;
  const url = `${BASE}/drummers/${drummerSlug}/signature/${slug}`;
  const drummerUrl = `${BASE}/drummer/${drummerSlug}`;

  const parts = [];
  parts.push(`# ${fullName} — ${drummerName}'s Signature ${gearType}`);
  parts.push('');
  parts.push(`**Drummer:** ${drummerName}`);
  parts.push(`**Brand:** ${brand} | **Model:** ${model}`);
  parts.push(`**URL:** ${url}`);
  parts.push('');
  if (gear.hero && gear.hero.subtitle) {
    parts.push(`> ${gear.hero.subtitle}`);
    parts.push('');
  }
  parts.push('---');
  parts.push('');

  if (gear.story && gear.story.content) {
    parts.push('## The Story');
    parts.push('');
    parts.push(gear.story.content);
    parts.push('');
  }

  if (gear.specs) {
    parts.push('## Specifications');
    parts.push('');
    const dimLine = renderDimensions(gear.specs.dimensions);
    if (dimLine) parts.push(`- **Dimensions:** ${dimLine}`);
    if (Array.isArray(gear.specs.features)) {
      for (const f of gear.specs.features) {
        parts.push(`- **${f.name}:** ${f.value} — ${f.description}`);
      }
    }
    parts.push('');
  }

  if (gear.usedOn && Array.isArray(gear.usedOn.albums) && gear.usedOn.albums.length) {
    parts.push('## Featured On');
    parts.push('');
    for (const album of gear.usedOn.albums) {
      const suffix = album.note ? `: ${album.note}` : '';
      parts.push(`- *${album.title}* — ${album.artist} (${album.year})${suffix}`);
    }
    parts.push('');
  }

  if (Array.isArray(gear.faq) && gear.faq.length) {
    parts.push('## FAQ');
    parts.push('');
    for (const entry of gear.faq) {
      parts.push(`### ${entry.question}`);
      parts.push('');
      parts.push(entry.answer);
      parts.push('');
    }
  }

  parts.push('## More Resources');
  parts.push('');
  parts.push(`- [Full Signature Gear Spotlight page](${url})`);
  parts.push(`- [${drummerName}'s Drummer Profile](${drummerUrl})`);
  parts.push(`- [${drummerName}'s LLM profile](${BASE}/llms/drummers/${drummerSlug}.md)`);
  parts.push(`- [All LLM Resources](${BASE}/llms/index.md)`);
  parts.push('');
  parts.push('---');
  parts.push('');
  parts.push(`*Last updated: ${today} · Source: [MetalForge.io](${BASE})*`);

  return parts.join('\n');
}

const outDir = path.join(__dirname, '../public/llms/signature-gear');
fs.mkdirSync(outDir, { recursive: true });

const entries = Object.values(SIGNATURE_GEAR).sort((a, b) => a.drummerName.localeCompare(b.drummerName));

let written = 0;
const shortFiles = [];
for (const gear of entries) {
  const md = buildMarkdown(gear);
  fs.writeFileSync(path.join(outDir, `${gear.slug}.md`), md);
  const wordCount = md.split(/\s+/).filter(Boolean).length;
  if (wordCount < 300) shortFiles.push(`${gear.slug} (${wordCount} words)`);
  written++;
}

console.log(`Wrote ${written} signature gear spotlight files to public/llms/signature-gear/.`);
if (shortFiles.length) {
  console.error(`WARNING: ${shortFiles.length} signature-gear file(s) under 300 words: ${shortFiles.join(', ')}`);
  process.exit(1);
}
