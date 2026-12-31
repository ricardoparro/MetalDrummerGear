import test from 'node:test';
import assert from 'node:assert/strict';
import { explicitShellCounts } from '../scripts/explicit-shell-counts.cjs';
import { drummers } from '../api/drummers/index.js';

test('shell counts respect separate pairs, unquoted sizes and dates in kit descriptions', () => {
  for (const [name, bassCount, tomCount] of [
    ['Eloy Casagrande', 4, 5],
    ['Mario Duplantier', 2, 3],
    ['Tomas Haake', 1, 5],
    ['Ryan Van Poederooyen', 2, 5],
    ['Sean Reinert', 1, 4],
  ]) {
    const { gear } = drummers.find(d => d.name === name);
    assert.deepEqual(explicitShellCounts(gear.drums), { bassCount, tomCount }, name);
  }
});

test('incomplete or ambiguous lists are excluded from the shell study', () => {
  for (const raw of ['Sonor', '(bass and toms in 2006)', '(22x18 bass drum and toms)',
    '(22" bass drum, 14" snare and 10" tom)', '(two 20" bass drums x2 and 10" tom)']) {
    assert.equal(explicitShellCounts(raw), null, raw);
  }
});
