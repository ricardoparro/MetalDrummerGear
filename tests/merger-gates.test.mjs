import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = read('.agents/pr-merger/merge.sh');
const budget = 'Bundle budget + homepage request graph';
const rewrite = 'Check vercel.json bot-UA rewrites vs api/meta handlers';
const freshness = 'Regenerate public/llms and diff against committed output';
const ok = name => [name,'completed','success','https://example.test/ci'].join('\t');

test('merger matches all hosted workflow path filters and worker push triggers', () => {
  for (const [prefix,workflow,name] of [['PERF','perf-budget',budget],['REWRITE','check-vercel-rewrites',rewrite],
    ['FRESHNESS','check-llms-freshness',freshness]]) {
    const yaml = read('.github/workflows/' + workflow + '.yml');
    const patterns = script.split(prefix + '_PATHS=(')[1].split('\n)')[0];
    const expected = [...patterns.matchAll(/'([^']+)'/g)].map(m => m[1]).sort();
    assert.ok(expected.length && yaml.includes('name: ' + name));
    for (const event of ['push','pull_request']) {
      const block = yaml.split('\n  ' + event + ':\n')[1].split(/\n  \w|\n\w/)[0];
      if (event === 'push') assert.match(block, /branches: .*'roadie\/\*\*'.*'ralph\/\*\*'/);
      const paths = block.split('    paths:\n')[1].trim().split('\n').map(l => l.trim().match(/^- '([^']+)'$/)[1]);
      assert.deepEqual(paths.sort(),expected);
    }
  }
});

// Only the array declarations and pure gate functions run. A local shell
// function supplies fixed API responses. No checkout, network or credentials.
const definitions = script.slice(script.indexOf('GATE_CHECKS=('),script.indexOf('START=$(')) +
  script.slice(script.indexOf('changed_paths() {'),script.indexOf('hold_gate_failure() {'));
const fixture = `
set -uo pipefail
date() { if [[ "$*" == '+%s' ]]; then echo 1000; else echo 500; fi; }
gh() {
  [[ "$1" == api ]] || return 1
  case "$2" in
    repos/demo/site/commits/head/check-runs*) printf '%s' "$CHECKS" ;;
    repos/demo/site/commits/head) echo '2026-12-14T13:00:00Z' ;;
    repos/demo/site/pulls/42/files*) [[ "$DENY" == no ]] || return 1; printf '%s' "$FILES" ;;
    repos/demo/site/pulls/42) printf '%s' "$SNAPSHOT" ;;
    *) return 1 ;;
  esac
}
gate_state head 42
`;
function gate(files, checks=[], {head='head',count=files.length,deny=false}={}) {
  const rows = files.map(f => JSON.stringify(typeof f === 'string' ? {filename:f,status:'modified'} : f));
  return execFileSync('bash',['-c',definitions+fixture],{encoding:'utf8',timeout:5000,stdio:'pipe',env:{
    PATH:process.env.PATH, REPO:'demo/site', FILES:rows.join('\n'), CHECKS:checks.join('\n'),
    SNAPSHOT:JSON.stringify([head,count]), DENY:deny ? 'yes' : 'no',
  }}).trim();
}

test('an older commit with a zero-job gate must still wait on the affected paths', () => {
  const drums = 'packages/frontend/data/drummerEvolution.js';
  const guitar = 'lib/guitar/catalog.js';
  assert.equal(gate([drums]), 'pending');
  assert.equal(gate([drums],[ok(rewrite)]), 'pending');
  assert.equal(gate([drums],[ok(budget)]), 'pending');
  assert.equal(gate([drums],[ok(budget),ok(freshness)]), 'ok');
  assert.equal(gate([guitar]), 'pending');
  assert.equal(gate([guitar],[ok(rewrite)]), 'ok');
  assert.equal(gate(['packages/frontend/instruments.cjs'],[ok(budget)]), 'pending');
  assert.equal(gate([drums,guitar],[ok(rewrite),ok(budget),ok(freshness)]), 'ok');
  assert.equal(gate(['docs/notes.md']), 'ok');
  assert.equal(gate(['public/guitar.html']), 'pending');
  assert.equal(gate(['public/guitar.foo/page']), 'ok');
  assert.match(gate([drums],[ok(budget).replace('success','skipped')]), /^fail:/);
});

test('a performance pass cannot substitute for generated reference checks', () => {
  const file = 'packages/frontend/data/drummerComparisons.js';
  assert.equal(gate([file],[ok(budget)]),'pending');
  assert.equal(gate([file],[ok(budget),ok(freshness).replace('completed','in_progress')]),'pending');
  assert.match(gate([file],[ok(budget),ok(freshness).replace('success','failure')]),/^fail:Regenerate/);
  for (const path of ['public/llms/vs/one.md','public/llms.txt','public/llms-full.txt',
    'api/drummers/index.js','scripts/generate-llms-drummers.cjs']) {
    assert.equal(gate([path]),'pending');
    assert.equal(gate([path],[ok(freshness)]),'ok');
    assert.equal(gate([{filename:'archive/file',previous_filename:path,status:'renamed'}]),'pending');
  }
  assert.equal(gate(['scripts/generate-llms-old/nested.cjs']),'ok');
  assert.equal(gate(['packages/frontend/components/test.js'],[ok(budget)]),'ok');
  assert.equal(gate(['scripts/generate-llms-vs.cjs'],[ok(rewrite)]),'pending');
  assert.equal(gate(['scripts/build.sh'],[ok(budget)]),'pending');
});

test('incomplete file reads, renamed files and changed heads cannot bypass a check', () => {
  const file = 'docs/example';
  assert.equal(gate([{filename:file,status:'renamed',previous_filename:'api/init/foo.js'}]), 'pending');
  assert.equal(gate([{filename:file,status:'renamed'}]), 'pending');
  assert.equal(gate([file],[],{deny:true}), 'pending');
  assert.equal(gate([file],[],{head:'changed'}), 'pending');
  assert.equal(gate([file],[],{count:2}), 'pending');
  assert.equal(gate([file,file]), 'pending');
  assert.equal(gate([]), 'pending');
  assert.equal(gate(['docs/a\nb']), 'pending');
  assert.equal(gate(['docs/$(false) [*]']), 'ok');
});
