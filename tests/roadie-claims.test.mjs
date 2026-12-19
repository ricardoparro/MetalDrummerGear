import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const script = readFileSync(new URL('../.roadie/drain.sh', import.meta.url), 'utf8');
const helpers = script.slice(script.indexOf('branch_exists_for()'), script.indexOf('implement_issue() {'));
const iso = age => new Date(Date.now() - 1000 * age).toISOString().replace(/\.\d+Z$/, 'Z');
const labels = (...names) => names.map(name => ({name}));
const open = {number: 42, state: 'OPEN', labels: labels('ai-fix', 'seo-proposal')};
const stale = {...open, labels: labels('in-progress'), updatedAt: iso(7 * 3600)};
const active = {...stale, updatedAt: iso(2)};

// Exercise the real jq filters, shell pipeline failures and edit boundaries.
// No repository, network, token or model access. FD 3 only records fake edits.
function run(action, {list = [stale], view = stale, pulls = [], heads = '', failure = '', worker = 0} = {}) {
  const sh = [
    'set -uo pipefail', 'exec 3>&1', 'REPO=fixture', 'TRIED=()', 'CLAIM_SETTLE_SECS=0',
    'log() { :; }',
    'git() { [[ "$*" == "ls-remote --heads origin" && "$failure" != git ]] || return 2; echo "$fake_heads"; }',
    'gh() {',
    '  [[ "$failure" != "$1 $2" ]] || return 2',
    '  case "$1 $2" in',
    '    "issue list") echo "$list" ;;',
    '    "issue view") echo "$view" ;;',
    '    "issue comment") return 0 ;;',
    '    "issue edit") echo "$3 $6 $7" >&3 ;;',
    '    "pr list") echo "$fake_pulls" ;;',
    '    *) return 2 ;;',
    '  esac',
    '}',
    helpers,
    action, 'echo "rc=$?"',
  ].join('\n');
  return execFileSync('bash', ['-c', sh], {encoding: 'utf8', env: {
    PATH: process.env.PATH, ROADIE_WORKER_OFFSET: String(worker), failure, fake_heads: heads,
    list: JSON.stringify(list), view: JSON.stringify(view), fake_pulls: JSON.stringify(pulls),
  }}).trim();
}

test('late starters leave live, uncertain and blocked claims alone', () => {
  for (const name of ['roadie', 'roadie-night-fleet']) {
    const workflow = readFileSync(new URL('../.github/workflows/' + name + '.yml', import.meta.url), 'utf8');
    assert.match(workflow, /^    timeout-minutes: 350\b/m);
  }
  for (const worker of [0,1,2,3])
    assert.equal(run('reclaim_orphans', {worker, list:[active], view:active}), 'rc=0');
  for (const opts of [
    {worker: 1}, {view: active}, {view: open}, {view: {...stale, state: 'CLOSED'}},
    {view: {...stale, updatedAt: iso(8*3600)}}, {view: {...stale, labels: labels('in-progress', 'hold')}},
    {pulls: [{number: 55}]}, {pulls: null}, {heads: '123 refs/heads/roadie/issue-42-abc'},
    ...['git','pr list','issue list','issue view','issue edit'].map(failure => ({failure})),
  ]) assert.equal(run('reclaim_orphans', opts), 'rc=0');
  for (const updatedAt of [iso(351*60), iso(-60), 'invalid', null, undefined]) {
    const row = {...stale, updatedAt};
    assert.equal(run('reclaim_orphans', {list:[row], view:row}), 'rc=0');
  }
  assert.equal(run('reclaim_orphans'), '42 --remove-label in-progress\nrc=0');
});

test('direct label and claim confirmation precede model work, even on stale search results', () => {
  const comment = {body:'🤖 roadie-claim w0-1-2', id:'b', createdAt:iso(0)};
  const view = {...open, comments:[comment]};
  const claim = opts => run('claim_issue 42 w0-1-2', {view, ...opts});
  for (const name of ['hold','blocked','do-not-merge','pr-opened','needs-human','human','human-founder','in-progress','seo-proposal'])
    assert.equal(claim({view:{...view,labels:labels(name)}}), 'rc=1');
  for (const failure of ['issue view','issue comment','issue edit'])
    assert.notEqual(claim({failure}), '42 --add-label in-progress\nrc=0');
  assert.equal(claim({view:{...view, state:'CLOSED'}}), 'rc=1');
  const sibling = {...comment, id:'a', body:'🤖 roadie-claim w3-3-4'};
  assert.equal(claim({view:{...view, comments:[comment, sibling]}}), 'rc=1');
  assert.equal(claim({view:{...view, comments:[comment, {...sibling,createdAt:iso(20)}]}}), '42 --add-label in-progress\nrc=0');
});

test('search preserves offsets, holds and triage, and reports unknown work separately', () => {
  const list = [open, active, {...open,number:9,labels:labels('seo-proposal')},
    {...open,number:10,labels:labels('hold')}, {...open,number:25,labels:[]}];
  assert.equal(run('next_issue', {list}), '25\nrc=0');
  assert.equal(run('next_issue', {list,worker:1}), '42\nrc=0');
  assert.equal(run('next_issue', {list,worker:2}), 'rc=1');
  for (const failure of ['git','pr list','issue list'])
    assert.equal(run('next_issue', {list,failure}), 'rc=2');
});
