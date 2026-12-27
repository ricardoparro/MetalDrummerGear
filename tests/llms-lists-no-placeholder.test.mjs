import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { drummers } from '../api/drummers/index.js';

// Regression guard for #12143: the ranked-list mirrors printed "Drummer #61
// (Unknown)" for 13 roster drummers because both list generators carried a
// hand-typed, drifted copy of the roster. They now derive name, band and slug
// from api/drummers/index.js through scripts/lib/roster-lookup.cjs.

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { loadRosterLookup, findNonRosterIds } = require('../scripts/lib/roster-lookup.cjs');

const listsDir = path.join(ROOT, 'public/llms/lists');
const mirrorFiles = [
  ...fs.readdirSync(listsDir).filter(f => f.endsWith('.md')).map(f => path.join(listsDir, f)),
  path.join(ROOT, 'public/llms/lists.md'),
  path.join(ROOT, 'public/llms-full.txt'),
];

test('no list mirror prints a placeholder drummer name', () => {
  const hits = [];
  for (const file of mirrorFiles) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (/Drummer #\d+/.test(line)) hits.push(`${path.relative(ROOT, file)}:${i + 1}`);
    });
  }
  assert.deepEqual(hits, []);
});

test('no list mirror prints "Unknown" as a band', () => {
  const hits = [];
  for (const file of mirrorFiles.filter(f => !f.endsWith('llms-full.txt'))) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (/\*\*Band:\*\* Unknown\b|\(Unknown\) earns rank/.test(line)) hits.push(`${path.relative(ROOT, file)}:${i + 1}`);
    });
  }
  assert.deepEqual(hits, []);
});

test('the generators\' roster lookup equals the roster, id for id', () => {
  const lookup = loadRosterLookup();
  assert.equal(lookup.size, drummers.length);
  for (const d of drummers) {
    const entry = lookup.get(d.id);
    assert.ok(entry, `id ${d.id} missing from lookup`);
    assert.equal(entry.name, d.name);
    assert.equal(entry.band, d.band);
    assert.match(entry.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `slug for id ${d.id}`);
    assert.ok(fs.existsSync(path.join(ROOT, 'public/llms/drummers', `${entry.slug}.md`)), `no profile mirror for ${entry.slug}`);
  }
});

test('a list id that is not on the roster is reported with its list slug', () => {
  const lookup = loadRosterLookup();
  const missing = findNonRosterIds({ 'some-list': { rankings: { 1: {}, 999: {} }, drummerIds: [1, 998] } }, lookup);
  assert.deepEqual(missing, [{ slug: 'some-list', id: 999 }, { slug: 'some-list', id: 998 }]);
});

test('neither list generator carries its own roster copy', () => {
  for (const name of ['generate-llms-lists.cjs', 'generate-llms-lists-per-slug.cjs']) {
    const src = fs.readFileSync(path.join(ROOT, 'scripts', name), 'utf8');
    assert.doesNotMatch(src, /DRUMMER_MAP/, name);
    assert.match(src, /require\('\.\/lib\/roster-lookup\.cjs'\)/, name);
  }
});
