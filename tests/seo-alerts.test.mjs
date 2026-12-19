import test from 'node:test';
import assert from 'node:assert/strict';
import { readDaily, evaluate, run, shift, watch } from '../.agents/scripts/seo-alerts.cjs';

function fixture(end = '2026-12-24') {
  const daily = Object.fromEntries(watch.map(({ name }) => [name, new Map()]));
  for (const [name, rows] of Object.entries(daily)) {
    for (let i=0; i<72; i++) {
      rows.set(shift(end, -i), name === 'Sitewide'
        ? { clicks: 50, impressions: 3000 } : { clicks: 10, impressions: 500 });
    }
  }
  return { daily, end };
}

function change(snapshot, name, values, n = 7) {
  const rows = snapshot.daily[name];
  for (let i=0; i<n; i++) {
    const date = shift(snapshot.end, -i);
    rows.set(date, { ...rows.get(date), ...values });
  }
  return snapshot;
}

test('no alert for pre-release dates, unchanged metrics or tiny sample changes', () => {
  const old = change(fixture('2026-12-11'), 'Sitewide', { clicks: 0 });
  assert.equal(evaluate(old).message, null);
  const recent = fixture();
  for (const name of ['Homepage', 'Drum directory', 'Guitar']) recent.daily[name].clear();
  recent.daily.Homepage.set('2026-12-12', { clicks: 1, impressions: 3 });
  assert.equal(evaluate(recent).message, null);
});

test('one combined alert at weekly boundaries, including a disappearing directory', () => {
  const snapshot = change(fixture(), 'Sitewide', { clicks: 40 });
  change(snapshot, 'Drummer profiles', { impressions: 375 });
  snapshot.daily['Drum directory'].clear();
  snapshot.daily['Drum directory'].set('2026-12-12', { clicks: 0, impressions: 5 });
  const result = evaluate(snapshot);
  assert.match(result.message, /Sitewide · clicks down 20% · 350 → 280/);
  assert.match(result.message, /Drummer profiles · impressions down 25%/);
  assert.match(result.message, /Drum directory · impressions down 100%/);
  assert.equal(evaluate(snapshot, result.next).message, null);
});

test('detect sudden 3-day declines and longer declines vs the pre-launch average', () => {
  const snapshot = change(fixture(), 'Guitar', { clicks: 6 }, 3);
  assert.match(evaluate(snapshot).message, /3d vs same weekdays last week/);
  const slow = change(fixture('2027-01-03'), 'Drummer profiles', { clicks: 7 }, 15);
  assert.match(evaluate(slow).message, /pre-launch weekly average/);
  const later = change(fixture('2027-01-25'), 'Drummer profiles', { clicks: 7 }, 15);
  assert.equal(evaluate(later).message, null);
});

test('escalate once at 50%, re-arm only after two distinct healthy dates', () => {
  const snapshot = change(fixture(), 'Guitar', { clicks: 8 });
  const initial = evaluate(snapshot);
  const worse = evaluate(change(snapshot, 'Guitar', { clicks: 5 }), initial.next);
  assert.match(worse.message, /50%/);
  const recovery = evaluate(fixture('2026-12-25'), worse.next);
  const same = evaluate(fixture('2026-12-25'), recovery.next);
  assert.deepEqual(recovery.next, same.next);
  assert.equal(evaluate(snapshot, same.next).message, null);
  const healthy = evaluate(fixture('2026-12-26'), same.next);
  assert.deepEqual(healthy.next, {});
  assert.ok(evaluate(snapshot, healthy.next).message);
});

test('failed delivery leaves retry possible, successful delivery suppresses duplicates', async () => {
  const snapshot = change(fixture(), 'Sitewide', { clicks: 30 });
  const state = {};
  await assert.rejects(run(snapshot, state, async () => { throw Error('rejected'); }), /rejected/);
  assert.deepEqual(state, {});
  const sent = [];
  const { next } = await run(snapshot, state, msg => sent.push(msg));
  await run(snapshot, next, msg => sent.push(msg));
  assert.equal(sent.length, 1);
});

test('fetch only final data, enforce complete property dates, and propagate API failures', async () => {
  const requests = [];
  const rows = Array.from(fixture().daily.Sitewide, ([date, metrics]) => ({ keys: [date], ...metrics }));
  const client = { searchanalytics: { query: async ({ requestBody }) => {
    requests.push(requestBody);
    return { data: { rows: requestBody.aggregationType ? [] : rows } };
  } } };
  const report = await readDaily(client, 'site', '2026-12-27');
  assert.equal(report.end, '2026-12-24');
  assert.equal(requests.length, 6);
  assert.match(requests.at(-1).dimensionFilterGroups[0].filters[0].expression, /guitar\/\[/);
  assert.ok(requests.every(r => r.dataState === 'final' && r.dimensions[0] === 'date'));
  assert.ok(!requests[0].dimensionFilterGroups);
  assert.equal(evaluate(report).message, null);
  await assert.rejects(readDaily(client, 'site', '2027-01-03'), /stale/);
  rows.splice(3, 1);
  await assert.rejects(readDaily(client, 'site', '2026-12-27'), /Incomplete/);
  client.searchanalytics.query = async () => { throw Error('offline'); };
  await assert.rejects(readDaily(client, 'site', '2026-12-27'), /offline/);
});
