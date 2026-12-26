import test from 'node:test';
import assert from 'node:assert/strict';
import { drummers } from '../api/drummers/index.js';
import { TOP_10_LISTS } from '../packages/frontend/data/top10Lists.js';

// Regression guard for #12133: list pages and their Markdown mirrors take the
// name, band and profile link from the roster id, and the write-up from the
// ranking entry. A wrong id therefore prints one drummer's name above another
// drummer's career.

const nameById = new Map(drummers.map(d => [d.id, d.name]));

// Ids used by a list that are not on the roster (api/drummers/index.js).
// Tracked in #12134 (removal of the non-roster entries, not a re-key).
// Empty this allow-list when #12134 ships.
const NON_ROSTER_ALLOWED = new Set([
  'post-black-metal-drummers:73',
]);

const lists = Object.entries(TOP_10_LISTS);

test('every rankings key and drummerIds value is a roster id', () => {
  const unknown = [];
  for (const [slug, list] of lists) {
    const ids = new Set([
      ...(list.drummerIds || []),
      ...Object.keys(list.rankings || {}).map(Number),
    ]);
    for (const id of ids) {
      if (!nameById.has(id) && !NON_ROSTER_ALLOWED.has(`${slug}:${id}`)) unknown.push(`${slug}:${id}`);
    }
  }
  assert.deepEqual(unknown, []);
});

test('the non-roster allow-list carries no stale entries', () => {
  for (const key of NON_ROSTER_ALLOWED) {
    const [slug, id] = key.split(':');
    const list = TOP_10_LISTS[slug];
    const used = list && ((list.drummerIds || []).includes(Number(id)) || Object.hasOwn(list.rankings || {}, id));
    assert.ok(used && !nameById.has(Number(id)), `${key} no longer needs allow-listing`);
  }
});

test('no list contains the same drummer id twice', () => {
  for (const [slug, list] of lists) {
    const ids = list.drummerIds || [];
    assert.equal(new Set(ids).size, ids.length, slug);
  }
});

// A floor, not proof: an entry that names nobody passes.
test('an entry that does not name its own drummer names no other roster drummer', () => {
  const wrong = [];
  for (const [slug, list] of lists) {
    for (const [key, entry] of Object.entries(list.rankings || {})) {
      const own = nameById.get(Number(key));
      if (!own) continue;
      const text = `${entry.highlight || ''} ${entry.reason || ''}`;
      if (text.includes(own)) continue;
      const others = drummers.filter(d => d.name !== own && text.includes(d.name)).map(d => d.name);
      if (others.length) wrong.push(`${slug}:${key} shows ${own}, text names ${others.join(', ')}`);
    }
  }
  assert.deepEqual(wrong, []);
});
