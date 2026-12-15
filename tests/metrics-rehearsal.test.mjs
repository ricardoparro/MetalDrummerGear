import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import verifier from '../.agents/scripts/verify-metrics-refresh.cjs';
import instruments from '../.agents/scripts/instrument-metrics.cjs';

const start = Date.parse('2026-12-15T07:45:59Z');
const finish = start+9000;
const ranges = instruments.windows(days => new Date(start-days*86400000).toISOString().slice(0,10));
const ga = {entrances:{}}, search = {};
for (const {name} of instruments.sections) {
  ga[name] = {views:0,previous:1,users:0,top:[]};
  search[name] = {clicks:0,previous:0,impressions:0,top:[]};
}
search.Guitar.top.push({path:'/guitar/example',query:'untrusted $(text)',impressions:1,clicks:0,ctr:0,position:9});
const fresh = `*Auto-refreshed — last run 2026-12-15 07:46 UTC*
## GA4 — Audience
| Active users | 990 |
| Sessions | 1,111 |
| Page views | 1,200 |
## Search Console — Search performance
| Impressions | 19,801 |
| Clicks | 250 |
${instruments.renderSegments(ga,search,ranges)}`;
const prior = fresh.replace('07:46','07:04').replace('1,111','1,102');

test('independent refresh compares the three sections and never outputs search data', () => {
  const compare = (old,report) => verifier.compare(old,report,start,finish);
  assert.deepEqual(compare(prior,fresh),{refreshedAt:'2026-12-15T07:46:00.000Z',
    baselineAvailable:true,sameGA4:false,sameGSC:true,sameInputs:true});
  assert.equal(compare(prior,fresh.replace('untrusted','changed')).sameInputs,false);
  assert.equal(compare(prior,fresh.replace('250 |','270 |')).sameGSC,false);
  assert.equal(compare('',fresh).baselineAvailable,false);
});

test('a stale, partial or incorrectly dated report cannot pass the rehearsal', () => {
  for (const bad of [prior, fresh.replace('07:46','07:47'),fresh.replace('2026-12-06','2026-12-05'),
    fresh.replace('1,200','?'),fresh.replace('1,200','? | 0'),fresh.replace('19,801','—'),
    fresh.replace('Guitar | 0','Guitar | —'),fresh.replace('Drummer profiles | 0','Drummer profiles | —'),
    fresh.replace('Drummer profiles discovery','Missing'),fresh.replace('Homepage selections','Missing'),
    fresh.replace('### Guitar discovery','### Guitar discovery\n### Guitar discovery')])
    assert.throws(() => verifier.compare(prior,bad,start,finish));
  assert.throws(() => verifier.compare(prior,fresh,start,start+9*60000));
});

test('metrics rehearsal is manual, isolated from publishing and limited to the main repository', () => {
  const workflow = readFileSync(new URL('../.github/workflows/metrics-rehearsal.yml',import.meta.url),'utf8');
  for (const s of ['workflow_dispatch:',"github.ref == 'refs/heads/main'","github.actor == 'ricardoparro'",
    "github.repository_id == '1146663723'",'contents: read','persist-credentials: false',
    'npm ci --ignore-scripts','env -i','verify-metrics-refresh.cjs']) assert.ok(workflow.includes(s));
  assert.doesNotMatch(workflow,/schedule:|pull_request:|: write|CLAUDE_|GH_TOKEN|upload-artifact|git push|self-hosted/);
});
