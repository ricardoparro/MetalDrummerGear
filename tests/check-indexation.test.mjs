import test from 'node:test';
import assert from 'node:assert/strict';
import { selectUrls, isCorePath, pathOf } from '../.agents/scripts/check-indexation.cjs';

const BASE = 'https://example.com';

function fixture() {
  return [
    { url: `${BASE}/`, priority: 1.0 },
    { url: `${BASE}/drummer/a`, priority: 0.95 },
    { url: `${BASE}/drummers`, priority: 0.9 },
    { url: `${BASE}/guitar`, priority: 0.9 },
    { url: `${BASE}/guides/1`, priority: 0.8 },
    { url: `${BASE}/guides/2`, priority: 0.8 },
    { url: `${BASE}/guides/3`, priority: 0.8 },
    { url: `${BASE}/drummer/b`, priority: 0.3 },
    { url: `${BASE}/drummer/c`, priority: 0.3 },
    { url: `${BASE}/guitar/x`, priority: 0.3 },
    { url: `${BASE}/guitar/y`, priority: 0.3 },
    { url: `${BASE}/other/1`, priority: 0.1 },
    { url: `${BASE}/other/2`, priority: 0.1 },
    { url: `${BASE}/other/3`, priority: 0.1 },
    { url: `${BASE}/other/4`, priority: 0.1 },
    { url: `${BASE}/other/5`, priority: 0.1 },
  ];
}

function oldSentinelSelect(urls, sentinelCount, maxUrls) {
  const sorted = urls.slice().sort((a, b) => b.priority - a.priority || a.url.localeCompare(b.url));
  return sorted.slice(0, Math.min(sentinelCount, maxUrls));
}

test('sentinels are unchanged versus the old priority-order logic', () => {
  const urls = fixture();
  const { sentinels } = selectUrls({ urls, cursor: 0, maxUrls: 16, sentinelCount: 4 });
  const old = oldSentinelSelect(urls, 4, 16);
  assert.deepEqual(sentinels.map(u => u.url), old.map(u => u.url));
  assert.deepEqual(sentinels.map(u => u.url), [
    `${BASE}/`, `${BASE}/drummer/a`, `${BASE}/drummers`, `${BASE}/guitar`,
  ]);
});

test('every /drummer/<slug> and /guitar/<slug> lands in core', () => {
  const urls = fixture();
  const { coreAll } = selectUrls({ urls, cursor: 0, maxUrls: 16, sentinelCount: 4 });
  const coreUrls = new Set(coreAll.map(u => u.url));
  for (const u of urls) {
    if (/^\/drummer\/[^/]+$/.test(pathOf(u.url)) || /^\/guitar\/[^/]+$/.test(pathOf(u.url))) {
      assert.ok(coreUrls.has(u.url), `${u.url} missing from core`);
    }
  }
  // homepage + directories are core too
  assert.ok(coreUrls.has(`${BASE}/`));
  assert.ok(coreUrls.has(`${BASE}/drummers`));
  assert.ok(coreUrls.has(`${BASE}/guitar`));
});

test('no URL is inspected twice, overlap stays sentinel-only, total stays within cap', () => {
  const urls = fixture();
  const { sentinels, core, rotating } = selectUrls({ urls, cursor: 0, maxUrls: 16, sentinelCount: 4 });

  // The homepage and /drummer/a are both sentinel and core-pattern, but must
  // only appear once across the inspected groups (in `sentinels`, not `core`).
  const coreUrlSet = new Set(core.map(u => u.url));
  assert.ok(!coreUrlSet.has(`${BASE}/`));
  assert.ok(!coreUrlSet.has(`${BASE}/drummer/a`));
  assert.ok(!coreUrlSet.has(`${BASE}/drummers`));
  assert.ok(!coreUrlSet.has(`${BASE}/guitar`));

  const inspected = [...sentinels, ...core, ...rotating].map(u => u.url);
  assert.equal(new Set(inspected).size, inspected.length);
  assert.ok(inspected.length <= 16);
});

test('rotation excludes core URLs and covers every remaining URL over one cycle', () => {
  const urls = fixture();
  const first = selectUrls({ urls, cursor: 0, maxUrls: 16, sentinelCount: 4 });
  for (const u of first.rotating) assert.equal(isCorePath(pathOf(u.url)), false);

  // rest.length=8, rotating budget=4 (16 - 4 sentinels - 8 coreAll) -> 2-run cycle.
  assert.equal(first.rest.length, 8);
  assert.equal(first.rotating.length, 4);
  assert.equal(first.cycleRuns, 2);

  const second = selectUrls({ urls, cursor: first.nextCursor, maxUrls: 16, sentinelCount: 4 });
  const covered = new Set([...first.rotating, ...second.rotating].map(u => u.url));
  const expected = new Set(first.rest.map(u => u.url));
  assert.deepEqual(covered, expected);
});
