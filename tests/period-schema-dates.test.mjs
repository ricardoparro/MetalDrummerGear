// Issue #12177: /bands MusicGroup JSON-LD emitted non-date startDate/endDate
// for multi-stint and qualified `period` strings (naive `period.split('-')`).
// periodToSchemaDates() is the single shared helper used at all three call
// sites (App.js client schema, api/meta/[...path].js members + drummerHistory).
import test from 'node:test';
import assert from 'node:assert/strict';
import { bands, periodToSchemaDates } from '../packages/frontend/data/bands.js';

const YEAR_RE = /^\d{4}$/;

function assertValid(result, period) {
  if ('startDate' in result) {
    assert.match(result.startDate, YEAR_RE, `startDate for "${period}" is not a plain year: ${result.startDate}`);
  }
  if ('endDate' in result) {
    assert.match(result.endDate, YEAR_RE, `endDate for "${period}" is not a plain year: ${result.endDate}`);
  }
}

test('periodToSchemaDates: every drummerHistory and members period in bands.js emits only plain years', () => {
  let checked = 0;
  for (const band of Object.values(bands)) {
    for (const h of band.drummerHistory || []) {
      assertValid(periodToSchemaDates(h.period), h.period);
      checked++;
    }
    for (const m of band.members || []) {
      if (m.period) {
        assertValid(periodToSchemaDates(m.period), m.period);
        checked++;
      }
    }
  }
  assert.ok(checked > 0, 'expected to check at least one period');
});

test('periodToSchemaDates: explicit cases from issue #12177', () => {
  // Multi-stint with trailing qualified reunion range -> first/last year.
  assert.deepEqual(
    periodToSchemaDates('1992-1996, 1997-2001, 2013-2019; reunion shows 2024-2025'),
    { startDate: '1992', endDate: '2025' }
  );
  // Multi-stint -> first/last year.
  assert.deepEqual(
    periodToSchemaDates('1981-1986, 1987-1992, 2001-2013'),
    { startDate: '1981', endDate: '2013' }
  );
  // Multi-stint with a bare trailing year -> first/last year.
  assert.deepEqual(
    periodToSchemaDates('1989-1998, 2004'),
    { startDate: '1989', endDate: '2004' }
  );
  // Single qualified year -> same year for both start and end.
  assert.deepEqual(
    periodToSchemaDates('2018 (touring fill-in)'),
    { startDate: '2018', endDate: '2018' }
  );
  // Decade-approximate start + present -> both omitted.
  assert.deepEqual(
    periodToSchemaDates('early 2000s-present'),
    {}
  );
  // Ambiguous slash-joined start -> startDate omitted, endDate kept.
  assert.deepEqual(
    periodToSchemaDates('1989/1990-2006'),
    { endDate: '2006' }
  );
  // Plain start + present -> endDate omitted, startDate kept.
  assert.deepEqual(
    periodToSchemaDates('1997-1999, 2000-present'),
    { startDate: '1997' }
  );
  // No period data -> both omitted.
  assert.deepEqual(periodToSchemaDates(''), {});
  assert.deepEqual(periodToSchemaDates(undefined), {});
});

test('App.js and api/meta/[...path].js no longer split period on "-" inside MusicGroup schema', async () => {
  const { readFileSync } = await import('node:fs');
  const appSource = readFileSync(new URL('../packages/frontend/App.js', import.meta.url), 'utf8');
  const metaSource = readFileSync(new URL('../api/meta/[...path].js', import.meta.url), 'utf8');
  assert.ok(!/h\.period\.split\('-'\)/.test(appSource), 'App.js MusicGroup schema still splits h.period');
  assert.ok(!/m\.period\.split\('-'\)/.test(metaSource), 'api/meta still splits m.period');
  assert.ok(!/h\.period\.split\('-'\)/.test(metaSource), 'api/meta still splits h.period');
});
