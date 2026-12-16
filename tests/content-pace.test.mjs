import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { canRevisit, logReview, reviewBudget, slotAt, searchGap } from '../.agents/scripts/gear-pace.mjs';
import { drumCatalog, nextReview, proposal, reviewInput } from '../.agents/scripts/rig-editor.mjs';

const read = f => readFileSync(f, 'utf8');
const metrics = `*Auto-refreshed — last run 2026-12-15 01:04 UTC*

## Instrument performance
2026-12-06 – 2026-12-12 vs previous seven days.

| Homepage | 22 | 30 | 14 | 0 | 1 | 50 |
| Drum directory | 3 | 2 | 2 | 0 | 1 | 50 |
| Drummer profiles | 18 | 16 | 10 | 5 | 7 | 900 |
| Guitar | 21 | 0 | 3 | 0 | 0 | 5 |
`;
const morning = new Date('2026-12-15T03:35Z');
const watch = { event:'schedule', head_branch:'main', status:'completed', conclusion:'success',
  updated_at:'2026-12-14T19:19:00Z' };
const budget = overrides => reviewBudget({now:morning, lane:'drums', pace:'adaptive', history:{},
  open:[], filed:[], metrics, alerts:{}, watch, ...overrides});
const issues = (n, ...names) => Array.from({length:n}, () => ({title:'example',labels:names.map(name=>({name}))}));

test('three bounded UTC windows per instrument, including manual retries and closed work', () => {
  const today = '2026-12-15';
  const noon = new Date(today+'T09:35Z');
  const late = new Date(today+'T15:35Z');
  assert.deepEqual([morning,noon,late].map(slotAt),['early','daily','late']);
  assert.equal(budget({}).reason,undefined);
  assert.ok(budget({filed:[{created_at:today+'T03:52:00Z'}]}).reason);
  const history = {a:{date:today,slot:'early'}};
  assert.ok(budget({history}).reason);
  assert.equal(budget({history,now:noon}).reason,undefined);
  history.b = {date:today,slot:'daily'};
  assert.ok(budget({history,now:noon}).reason);
  const afternoon = {history, now:late, metrics:metrics.replace('01:04','13:04'),
    watch:{...watch, updated_at:today+'T08:18:00Z'}};
  assert.equal(budget(afternoon).reason,undefined);
  history.c = {date:today,slot:'late'};
  assert.ok(budget(afternoon).reason);
  assert.ok(budget({history:{a:{date:today}},now:noon}).reason);
  assert.ok(budget({history:{x:{date:'2026-12-16'}}}).reason);
});

test('extras back off on data loss, search declines or work pressure, preserving normal daily checks', () => {
  for (const change of [
    {pace:'daily'}, {pace:'invalid'}, {metrics:''}, {metrics:metrics.replace('01:04','06:04')},
    {metrics:metrics.replace('2026-12-15','2026-12-14')}, {metrics:metrics.replace('2026-12-12','2026-12-01')},
    {metrics:metrics.replace('Guitar | 21','Guitar | —')}, {metrics:metrics+'GSC data unavailable:'},
    {alerts:null}, {alerts:{'Sitewide/clicks':{level:1}}}, {watch:null}, {watch:{...watch,conclusion:'failure'}},
    {watch:{...watch,event:'workflow_dispatch'}}, {watch:{...watch,updated_at:'2026-12-13T23:59Z'}},
    {open:issues(45,'seo-proposal')}, {open:issues(8,'ai-fix')}
  ]) {
    assert.ok(budget(change).reason,JSON.stringify(change));
    assert.equal(budget({...change,now:new Date('2026-12-15T09:35Z')}).reason,undefined);
  }
  assert.equal(budget({open:[...issues(44,'seo-proposal'),...issues(20,'ai-fix','hold'),...issues(7,'ai-fix')]}).reason,undefined);
  assert.ok(budget({now:new Date('2026-12-15T09:35Z'),open:issues(80,'seo-proposal')}).reason);
});

test('a measured CTR gap earns an extra window without repeated refreshes or overriding holds', () => {
  const [a,b] = drumCatalog;
  const gsc = `- GSC · /drummer/${b.slug} · “test” · 100 impressions · 1 clicks · 1.0% CTR · position 9.0`;
  assert.equal(searchGap([gsc]),100);
  assert.equal(searchGap([gsc.replace('100 impressions','50 impressions')]),0);
  assert.equal(searchGap([gsc.replace('100 impressions','49 impressions')]),0);
  const pick = (history={},open=[]) => nextReview(history,open,'2026-12-15',gsc,[a,b],'drums',[],'early')?.slug;
  assert.equal(pick(),b.slug);
  assert.equal(pick({[b.slug]:{date:'2026-12-09'}}),a.slug);
  assert.equal(pick({},[{title:'[Drum review/other] on hold'}]),undefined);
  assert.equal(pick({},[{title:b.name}]),a.slug);
  assert.ok(canRevisit('2026-12-08','2026-12-15','late'));
  assert.ok(!canRevisit('2026-12-15','2026-12-15','daily'));
});

test('activity retains skips, rejects repeats and keeps 28 days of bounded history', () => {
  const entry = {date:'2026-12-15',slot:'daily',lane:'drums',slug:'a',result:'skipped'};
  const rows = logReview([{...entry,date:'2026-11-17'}],entry);
  assert.deepEqual(rows,[entry]);
  assert.throws(()=>logReview(rows,{...entry,slug:'b'}));
  assert.throws(()=>logReview(rows,{...entry,slot:'late'}));
  assert.equal(logReview(rows,{...entry,lane:'guitar'}).length,2);
});

test('gear drafts keep the catalog spelling and only restore an unambiguous final initial', () => {
  const draft = (answer, slug = 'gus-g') => proposal(slug, {
    answer, year:2013, context:'Interview', summary:'Document a rehearsal',
    source:'https://example.org/2013', evidence:'Interview passage one',
    checked:'Compared both timelines', change:'Explain the rehearsal setup',
  }, [], '2026-12-16');
  for (const name of ['Gus G.', 'Gus G']) {
    const issue = draft('In 2013, '+name+' described his rehearsal setup.');
    assert.match(issue.body, /Draft answer — In 2013, Gus G\. described/);
    assert.match(issue.body, /Source — https:\/\/example.org\/2013/);
  }
  assert.match(draft('Gus G’s rehearsal rig in 2013.').body, /Gus G\.’s/);
  assert.match(draft('In 2013, Mårten Hagström explained the rig.'.normalize('NFD'),
    'marten-hagstrom').body, /Mårten Hagström/);
  for (const wrong of ['Gus', 'Gus Guitars', 'Gus G.B.', 'NotGus G', 'Gus G-Smith', 'Jim Root'])
    assert.throws(() => draft('In 2013, '+wrong+' explained the rig.'), /artist name/);
  assert.throws(() => draft('In 2013, Jim Rooted explained the rig.', 'jim-root'), /artist name/);
  assert.throws(() => draft('In 2013, Marten Hagstrom explained the rig.', 'marten-hagstrom'), /artist name/);
  assert.ok(draft('Gus G. 2013 '+ 'note '.repeat(67)).title);
  assert.throws(() => draft('Gus G. 2013 '+ 'note '.repeat(68)), /70 words/);
  assert.throws(() => draft('Gus G. 2013 '+ 'x'.repeat(590)), /600 characters/);
  assert.throws(() => draft('Gus G. in 2012 used the rig.'), /year/);
  assert.throws(() => draft('Gus G. in 2013 used https://example.org'), /link/);
  assert.throws(() => draft('Gus G. in 2013 used [gear](other)'), /link/);
  const input = reviewInput('guitar', {slug:'gus-g'}, {}, []);
  assert.match(input, /In YEAR, Gus G\./);
});

function sandbox(t) {
  const dir = mkdtempSync(join(tmpdir(),'metalforge-model-'));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  writeFileSync(join(dir,'claude'),`#!/bin/bash
input=$(cat)
echo "$* | $input" >> "$TEST_TRACE"
if [[ "$CLAUDE_CODE_OAUTH_TOKEN" == exhausted ]]; then
  echo '{"error":"Fable limit reached"}'
  exit 1
fi
echo '{"skip":"No evidence found today"}'
`,{mode:0o700});
  return { PATH:dir+':'+process.env.PATH, HOME:dir, TEST_TRACE:join(dir,'trace'), CLAUDE_CODE_OAUTH_TOKEN:'fixture',
    CLAUDE_CODE_OAUTH_TOKEN_2:'backup',CLAUDE_MODEL:'claude-fable-5-2' };
}

test('Fable research keeps the web-only boundary and clean JSON after quota fallback', t => {
  const env = {...sandbox(t),CLAUDE_CODE_OAUTH_TOKEN:'exhausted'};
  const run = spawnSync('bash',[resolve('.agents/scripts/run-claude.sh'),'--web-only'],
    {env,cwd:env.HOME,encoding:'utf8',input:'fixture prompt'});
  assert.equal(run.status,0,run.stderr);
  assert.deepEqual(JSON.parse(run.stdout),{skip:'No evidence found today'});
  const calls = read(env.TEST_TRACE).trim().split('\n');
  assert.equal(calls.length,2);
  assert.match(calls[0],/--model claude-fable-5-2 --fallback-model claude-sonnet-5/);
  assert.match(calls[1],/--model claude-sonnet-5/);
  for (const call of calls) assert.match(call,/--tools WebSearch WebFetch --max-turns 24 \| fixture prompt$/);
});

test('roadie assigns Fable to musician and SEO issues only and never executes title text', t => {
  const env = {...sandbox(t), CLAUDE_MODEL:'claude-sonnet-5',CLAUDE_CONTENT_MODEL:'claude-fable-5-2'};
  const script=read('.roadie/drain.sh');
  const select=script.slice(script.indexOf('model_for_issue()'),script.indexOf('elapsed()'));
  const invoke = title => execFileSync('bash',['-c',select+'\nmodel_for_issue "$1"','test',title],{env,encoding:'utf8'});
  for (const prefix of ['[Guitar/a]', '[Rig review/a]', '[Drum review/a]', 'SEO:', 'SEO batch:'])
    assert.equal(invoke(prefix+' $(echo nope)'),env.CLAUDE_CONTENT_MODEL);
  assert.equal(invoke('CI fix'),env.CLAUDE_MODEL);
  assert.match(script,/run_claude .*"\$title"/);
});

test('five content workflows have the exact pin, version and a consistent model override', () => {
  for (const job of ['gear-editor','ceo-agent','seo-agent','roadie','roadie-night-fleet']) {
    const wf = read('.github/workflows/'+job+'.yml');
    assert.match(wf, /claude-code@2\.1\.348/);
    assert.ok(wf.includes("vars.METALFORGE_CONTENT_MODEL || 'claude-fable-5-2'"));
  }
  const editor = read('.github/workflows/gear-editor.yml');
  assert.match(editor,/cron: '35 3,9,15 \* \* \*'/);
  assert.match(editor,/max-parallel: 1/);
  assert.match(editor,/cancel-in-progress: false/);
  assert.match(editor,/gear-activity\.json/);
});

test('serial editor run files sourced drafts once, rechecks alerts, and keeps GitHub out of research', t => {
  const box = sandbox(t);
  const dir = box.HOME;
  const env = {...box, RUNNER_TEMP:dir, GH_TOKEN:'never-share', NOW:morning.toISOString()};
  const file = p => join(dir,p);
  for (const sub of ['.agents/seo','.agents/ceo','.agents/scripts','scripts']) {
    mkdirSync(file(sub),{recursive:true});
  }
  for (const p of ['.agents/scripts/run-claude.sh','.agents/seo/drums-editor.md',
    '.agents/seo/guitar-editor.md','.agents/seo/rig-editor.md']) copyFileSync(p,file(p));
  writeFileSync(file('.agents/ceo/metrics.md'),metrics);
  writeFileSync(file('scripts/verify-gear-consistency.cjs'),"console.log('0 mismatch(es) found')");
  for (const stem of ['drum','rig']) writeFileSync(file('.agents/seo/'+stem+'-reviews.json'),'{}');
  const log = file('.agents/seo/gear-activity.json');
  writeFileSync(log,'[]');
  writeFileSync(file('clock.mjs'),`const Clock = Date;
globalThis.Date = class extends Clock {
  constructor(...args){ super(...(args.length ? args : [process.env.NOW])); }
};`);
  writeFileSync(file('gh'),`#!/bin/bash
case "$1 $2" in
  'issue list'|'api repos/{owner}/{repo}/issues?'*) echo '[]' ;;
  'api '*'/actions/workflows/seo-alerts.yml/'*) echo '${JSON.stringify(watch)}' ;;
  'api '*'/contents/.agents/seo/traffic-alert-state.json?'*)
    if [ -e "$HOME/alert" ]; then echo '{"GSC":1}'; else echo '{}'; fi ;;
  'issue create')
    [ "$GH_TOKEN" = never-share ] || exit 3
    echo "$*" >> "$HOME/filed"
    echo 'https://example.org/issues/1' ;;
  *) exit 4 ;;
esac
`,{mode:0o700});
  writeFileSync(file('claude'),`#!/usr/bin/env node
const fs = require('node:fs');
if (process.env.GH_TOKEN || process.env.CLAUDE_CODE_OAUTH_TOKEN_2) process.exit(5);
const {artist} = JSON.parse(fs.readFileSync(0,'utf8').trim().split('\\n').at(-1));
fs.appendFileSync('called',artist.slug+'\\n');
if (fs.existsSync('trigger')) fs.writeFileSync('alert','active');
const fault = fs.existsSync('invalid') && fs.readFileSync('invalid','utf8');
if (fault === 'json') { console.log('{"a":DRAFT}'); process.exit(0); }
console.log(JSON.stringify({year:2013, context:'Interview', summary:'Document a rehearsal',
  source:fault === 'source' ? 'private fixture' : 'https://example.org/2013',
  answer:artist.name+(fault === 'year' ? ' private fixture 2012' : ' described the 2013 rehearsal setup.'),
  evidence:'Interview passage one',checked:'Compared both timelines',change:'Explain the rehearsal setup'}));
`,{mode:0o700});
  const run = lane => execFileSync(process.execPath,['--import',file('clock.mjs'),
    resolve('.agents/scripts/rig-editor.mjs'),lane],{cwd:dir,env,encoding:'utf8',stdio:'pipe'});
  // A rejected draft must stay eligible and must never leak to the job log.
  const faults = [['year',/selected year/], ['json',/invalid JSON/], ['source',/Invalid source/]];
  for (const [fault,diagnostic] of faults) {
    writeFileSync(file('invalid'),fault);
    assert.throws(() => run('guitar'), error => {
      assert.match(error.stderr,diagnostic);
      assert.doesNotMatch(error.stdout+error.stderr,/private fixture|DRAFT|never-share/);
      return true;
    });
  }
  assert.equal(read(file('called')).trim().split('\n').length,faults.length);
  assert.throws(() => read(file('filed')), {code:'ENOENT'});
  assert.equal(read(log),'[]');
  assert.equal(read(file('.agents/seo/rig-reviews.json')),'{}');
  rmSync(file('invalid'));
  for (const lane of ['drums','guitar']) {
    run(lane);
    assert.match(run(lane),/already recorded/);
  }
  assert.equal(read(file('called')).trim().split('\n').length,faults.length + 2);
  assert.deepEqual(JSON.parse(read(log)).map(r=>[r.lane,r.slot,r.result]),
    [['drums','early','proposed'],['guitar','early','proposed']]);
  const issued = read(file('filed'));
  assert.match(issued,/Drum review\//);
  assert.match(issued,/Rig review\//);
  assert.equal(issued.match(/Draft answer — /g).length,2);
  // A distinct eligible afternoon slot loses clearance during the model call.
  env.NOW = '2026-12-15T15:40:00Z';
  writeFileSync(file('trigger'),'');
  writeFileSync(file('.agents/ceo/metrics.md'),metrics.replace('01:04','13:04'));
  writeFileSync(file('gh'),read(file('gh')).replace(watch.updated_at,'2026-12-15T08:18:00Z'));
  assert.match(run('drums'),/Search decline/);
  assert.equal(read(file('called')).trim().split('\n').length,faults.length + 3);
  assert.equal(JSON.parse(read(log)).length,2);
  assert.equal(read(file('filed')),issued);
});

test('model verification needs a real assistant response, with no secondary model, checkout or publishing', t => {
  const block = read('.github/workflows/gear-editor.yml').split('  verify-model:\n')[1].split('\n  review:\n')[0];
  assert.match(block,/permissions: \{\}/);
  assert.match(block,/github\.ref == 'refs\/heads\/main' && inputs\.verify_model_only/);
  assert.doesNotMatch(block,/--fallback-model|OAUTH_TOKEN_2|checkout|GH_TOKEN/);
  assert.match(block,/--tools "" --strict-mcp-config/);
  const script = block.split('        run: |\n')[1].replace(/^          /gm,'');
  const box = sandbox(t);
  const env = {...box,GITHUB_STEP_SUMMARY:join(box.HOME,'summary')};
  const check = (model, tokens, isError=false) => {
    const payload = [
      {type:'system',model:'claude-fable-5-2'},
      {type:'assistant',message:{model,content:[{type:'text',text:'private fixture'}]}},
      {type:'result',subtype:'success',is_error:isError,usage:{output_tokens:tokens}},
    ];
    writeFileSync(join(box.HOME,'claude'),'#!/bin/bash\nif [[ "$1" == --version ]]; then exit 0; fi\ncat <<\'RESULT\'\n'+
      payload.map(row=>JSON.stringify(row)).join('\n')+'\nRESULT\n',{mode:0o700});
    return spawnSync('bash',['-c',script],{env,encoding:'utf8',cwd:box.HOME});
  };
  assert.notEqual(check('claude-sonnet-5',7).status,0);
  assert.notEqual(check('claude-fable-5-2',0).status,0);
  assert.notEqual(check('claude-fable-5-2',1,true).status,0);
  const good = check('claude-fable-5-2',4);
  assert.equal(good.status,0,good.stderr);
  assert.match(read(env.GITHUB_STEP_SUMMARY),/^Verified assistant model claude-fable-5-2 with 4 output tokens, no fallback\n$/);
});
