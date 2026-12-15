import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { dreamingStatus } from '../.agents/scripts/dreaming-status.cjs';
import { overview, markdown } from '../.agents/scripts/project-status.cjs';
import { buildTelegramText } from '../.agents/scripts/generate-digest.cjs';

const now = new Date('2026-12-15T08:03:00Z');
const sample = {
  version: 1, asOf: '2026-12-15T06:42:00.000Z', next: '2026-12-22', phase: 3,
  mornings: 4, ideas: 5, tested: 3, trials: 1, kept: 0, retired: 1,
  active: 2, due: 1, prepared: 1, inProgress: 0,
};
const value = (extra = {}) => JSON.stringify({ ...sample, ...extra });
function render(raw) {
  const gh = { recentlyClosedPRs: [], openPRs: [], openHumanFounder: [], openSeoProposal: [], openAiFix: [] };
  const status = overview(gh, {}, 10, { home: true, drums: 72, ops: false, alerts: 0, runs: [],
    visibility: 'public', dreaming: raw }, now);
  const url = 'https://github.com/acme/demo';
  return [markdown(status, url).join('\n'), buildTelegramText(gh, {}, url + '/blob/main/DIGEST.md', 10, status)];
}

test('the public digest and Telegram agree on activity, confirmed outcomes and current workload', () => {
  for (const rendered of render(value())) {
    assert.match(rendered, /Dreaming · 7 days/);
    assert.match(rendered, /4 mornings · 5 ideas · 3 tested/);
    assert.match(rendered, /1 trial started · 0 kept · 1 retired/);
    assert.match(rendered, /2 active · 1 due for review · 1 awaiting approval · next review 2026-12-22/);
  }
  assert.match(readFileSync(new URL('../.github/workflows/daily-digest.yml',import.meta.url),'utf8'),
    /METALFORGE_DREAMING_V1: \$\{\{ vars\.METALFORGE_DREAMING_V1 \}\}/);
});

test('missing, corrupt and stale snapshots never expose text or pretend nothing happened', () => {
  for (const raw of [undefined, '{', value({version: 2}), value({title:'Private idea'}),
    value({kept: -1}), value({tested: 'Private idea'}), value({next: '<b>Private idea</b>'}),
    value({next:'2026-02-31'}), value({asOf:'2026-12-15T10:00:00.000Z'}), value({active:0})]) {
    for (const rendered of render(raw)) {
      assert.match(rendered, /Update unavailable|No update received/);
      assert.doesNotMatch(rendered,/Private idea|5 ideas|0 tested/);
    }
  }
  for (const rendered of render(value({asOf:'2026-12-14T19:00:00.000Z'}))) {
    assert.match(rendered,/Missing today’s update · last received 2026-12-14/);
    assert.doesNotMatch(rendered,/5 ideas/);
  }
});

test('quiet days, partial runs and Lisbon daylight saving time remain distinguishable', () => {
  const raw = value({phase: 1, mornings: 1, ideas: 0, tested: 0, trials: 0, active: 0,
    next: null, due: 0, retired: 0, prepared: 0, asOf:'2026-07-14T23:15:00.000Z'});
  const text = dreamingStatus(raw, new Date('2026-07-15T08:00:00Z')).join('\n');
  assert.match(text, /1 morning · 0 ideas · 0 tested/);
  assert.match(text, /Latest update after reflection/);
  assert.doesNotMatch(text, /next review|Missing/);
  assert.match(dreamingStatus(value({phase: 2, inProgress: 1}), now).join(' '),/in progress.*after testing/);
});
