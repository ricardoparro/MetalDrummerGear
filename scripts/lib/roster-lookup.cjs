/**
 * Roster lookup shared by the ranked-list mirror generators (issue #12143).
 *
 * api/drummers/index.js is the ONE roster module. The list generators used to
 * carry a hand-typed id → {name, band, slug} copy that drifted (13 missing ids,
 * 20 stale band labels). They now derive the lookup here at run time.
 *
 * Loading uses the same regex + controlled eval as generate-llms-drummers.cjs,
 * and generateSlug is the function that generator uses for the profile mirrors,
 * so list links and profile mirrors cannot disagree.
 */

const fs = require('fs');
const path = require('path');

const ROSTER_PATH = path.join(__dirname, '../../api/drummers/index.js');

function generateSlug(name) {
  return name.toLowerCase()
    .replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .replace(/é|è|ê|ë/g, 'e').replace(/í|ì|î|ï/g, 'i').replace(/ó|ò|ô/g, 'o')
    .replace(/ú|ù|û/g, 'u').replace(/ñ/g, 'n').replace(/ß/g, 'ss')
    .replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function loadRoster() {
  const source = fs.readFileSync(ROSTER_PATH, 'utf-8');
  const arrayMatch = source.match(/const drummers = (\[[\s\S]*?\]);[\s\S]*?export default function handler/);
  if (!arrayMatch) {
    throw new Error('Could not extract drummers array from api/drummers/index.js');
  }
  return eval(arrayMatch[1]);
}

// id → { name, band, slug } for every roster drummer.
function loadRosterLookup() {
  const lookup = new Map();
  for (const d of loadRoster()) {
    if (!d.name || !d.band) {
      throw new Error(`Roster drummer id ${d.id} is missing a name or band`);
    }
    lookup.set(Number(d.id), { name: d.name, band: d.band, slug: generateSlug(d.name) });
  }
  return lookup;
}

// Every id a list references (rankings keys and drummerIds) that is not on the roster.
function findNonRosterIds(top10Lists, lookup) {
  const missing = [];
  for (const [slug, list] of Object.entries(top10Lists)) {
    const ids = new Set([
      ...Object.keys(list.rankings || {}).map(Number),
      ...(list.drummerIds || []).map(Number),
    ]);
    for (const id of ids) {
      if (!lookup.has(id)) missing.push({ slug, id });
    }
  }
  return missing;
}

/**
 * Build the lookup for a list generator and fail hard on any non-roster id.
 * A mirror must never print a placeholder name or band: the generator exits
 * non-zero, naming the list slug and id, before writing anything.
 */
function createListRoster(top10Lists) {
  let lookup;
  try {
    lookup = loadRosterLookup();
  } catch (e) {
    console.error(`❌ ${e.message}`);
    process.exit(1);
  }

  const missing = findNonRosterIds(top10Lists, lookup);
  if (missing.length > 0) {
    console.error('❌ TOP_10_LISTS references drummer ids that are not in api/drummers/index.js:');
    missing.forEach(({ slug, id }) => console.error(`   list "${slug}": id ${id}`));
    console.error('Fix packages/frontend/data/top10Lists.js; no mirror was written.');
    process.exit(1);
  }

  return function getDrummer(id) {
    const d = lookup.get(Number(id));
    if (!d) {
      console.error(`❌ Drummer id ${id} is not in api/drummers/index.js; refusing to print a placeholder.`);
      process.exit(1);
    }
    return d;
  };
}

module.exports = { generateSlug, loadRoster, loadRosterLookup, findNonRosterIds, createListRoster };
