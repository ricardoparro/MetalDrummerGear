// Issue #12154: primaryBandSlugFromLabel lives inside packages/frontend/App.js,
// which is JSX and cannot be imported by node:test. Extract the real helper and
// toSlug source from App.js and run them against the real hasBand().
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hasBand } from '../packages/frontend/data/bands.js';
import { drummers } from '../api/drummers/index.js';

const appSource = readFileSync(new URL('../packages/frontend/App.js', import.meta.url), 'utf8');

function extractFunction(name) {
  const match = appSource.match(new RegExp(`^function ${name}\\([^)]*\\) \\{\\n[\\s\\S]*?\\n\\}\\n`, 'm'));
  assert.ok(match, `function ${name} not found in App.js`);
  return match[0];
}

const build = (helperSource) => new Function(
  'hasBand',
  `${extractFunction('toSlug')}\n${helperSource}\nreturn { toSlug, primaryBandSlugFromLabel };`,
)(hasBand);

const { toSlug, primaryBandSlugFromLabel } = build(extractFunction('primaryBandSlugFromLabel'));

// The rule this helper replaced (Issue #1186), kept here only as a baseline.
const legacySlug = (label) => (label
  ? label.split(' / ').map(b => toSlug(b.trim())).find(slug => hasBand(slug)) || null
  : null);

test('primaryBandSlugFromLabel: issue #12154 cases', () => {
  assert.equal(primaryBandSlugFromLabel('ex-Slayer'), 'slayer');
  assert.equal(primaryBandSlugFromLabel('ex-Slipknot / Suicidal Tendencies'), 'suicidal-tendencies');
  assert.equal(primaryBandSlugFromLabel('ex-Slayer / Testament'), 'testament');
  assert.equal(primaryBandSlugFromLabel('ex-Slayer / ex-Testament'), 'slayer');
  assert.equal(primaryBandSlugFromLabel('Soen / ex-Opeth'), 'opeth');
  assert.equal(primaryBandSlugFromLabel('Kublai Khan TX'), legacySlug('Kublai Khan TX'));
  assert.equal(primaryBandSlugFromLabel(''), null);
  assert.equal(primaryBandSlugFromLabel(undefined), null);
});

test('primaryBandSlugFromLabel: roster gains exactly the ten ex-only links, changes none', () => {
  const gained = [];
  for (const d of drummers) {
    const before = legacySlug(d.band);
    const after = primaryBandSlugFromLabel(d.band);
    if (before) {
      assert.equal(after, before, `${d.name}: existing band link changed`);
    } else if (after) {
      gained.push(`${d.name} -> ${after}`);
    }
  }
  assert.deepEqual(gained.sort(), [
    'Chris Adler -> lamb-of-god',
    'Dave Lombardo -> slayer',
    'Gene Hoglan -> death',
    'Jon Dette -> slayer',
    'Martin Axenrot -> opeth',
    'Martin Lopez -> opeth',
    'Richard Christy -> death',
    'Shannon Larkin -> godsmack',
    'Tim Yeung -> morbid-angel',
    'Travis Orbin -> periphery',
  ]);
});

test('App.js: both call sites use the shared helper', () => {
  assert.equal(appSource.match(/split\(' \/ '\)/g).length, 1);
  assert.equal(appSource.match(/primaryBandSlugFromLabel\(drummer\.band\)/g).length, 2);
});
