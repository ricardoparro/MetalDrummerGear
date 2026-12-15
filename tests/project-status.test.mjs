import test from 'node:test';
import assert from 'node:assert/strict';
import status from '../.agents/scripts/project-status.cjs';
import digest from '../.agents/scripts/generate-digest.cjs';
import l4 from '../.agents/scripts/check-performance.cjs';

const now = new Date('2026-12-12T10:00:00Z');
const url = 'https://github.com/acme/demo';
const issue = (number, title, ...labels) => ({ number, title, labels: labels.map(name => ({ name })) });
const guitar = issue(42, '[Rig review/player] studio', 'seo-proposal','ai-fix');
const drums = issue(43, '[Drum review/player] tour', 'seo-proposal');
const gh = {
  recentlyClosedPRs: [{number:41}], openPRs: [],
  openSeoProposal: [drums,guitar], openAiFix:[issue(40,'held','hold'),guitar],
  openHumanFounder:[issue(7,'Review <b> & "links"')],
};
const metrics = digest.parseMetricsMd('*last run 2026-12-12 08:00 UTC*\n| Active users | 321 |\n| Clicks | 0 |');
const fake = async path => {
  if (path === 'actions/workflows/pr-merger.yml') return {state:'active'};
  if (!path) return { visibility:'public' };
  if (path.startsWith('issues?')) return [];
  if (path.includes('/jobs')) return {jobs:[{runner_id:1,labels:['ubuntu-latest']}]};
  return { workflow_runs:[{id:100, updated_at:'2026-12-12T09:00:00Z',conclusion:'success'}] };
};
const request = async address => {
  assert.match(address,/\?ci_test=true$/);
  return address.includes('/api/drummers')
    ? Response.json([{id:1,name:'A'},{id:1,name:'A'}])
    : new Response('<title>MetalForge</title><script src="/app.js"></script>');
};
const snap = async () => ({ ...await status.collect(fake,now,request), alerts:0 });

test('a successful pipeline cannot hide a slow site in either digest',async () => {
  const audit = (score, slow) => ({generatedAt: now.toISOString(),
    byUrl: Object.fromEntries(l4.URLS.map(({url},i) => [url, {
      performanceScore: i ? 88 : score, lcp: i < slow ? 9100 : 1400,
    }]))});
  const prev = audit(73,0);
  const l4prev = digest.summarisePerf(prev);
  const warning = (curr) => digest.performanceWarning({l4:digest.summarisePerf(curr,prev), l4prev},now);
  const performance = warning(audit(60,3));
  const view = status.overview(gh,metrics,10,{...await snap(),performance},now);
  for (const text of [status.markdown(view,url).join('\n'),digest.buildTelegramText(gh,metrics,url,10,view)]) {
    assert.match(text,/Check needed/);
    assert.match(text,/9\/9 jobs OK/);
    assert.match(text,/Lighthouse 2026-12-12 · homepage 73 → 60 · 1 regressed · 3\/6 slow pages/);
    assert.doesNotMatch(text,/No urgent intervention/);
  }
  assert.match(warning(audit(73,1)),/1\/6 slow pages/);
  assert.match(warning(audit(65,0)),/1 regressed/);
  assert.equal(warning(audit(89,0)),null);
  assert.match(warning(null),/unavailable/);
  assert.match(warning({...prev,generatedAt:2026}),/incomplete/);
  assert.match(warning({...prev,byUrl:{}}),/incomplete/);
  assert.match(warning({...prev,generatedAt:'2026-10-25'}),/stale/);
  const recheck = {...audit(86,0),runId:223,generatedAt:'2026-12-12T10:35:00Z'};
  const history = [prev,audit(60,3)];
  assert.deepEqual(digest.performancePair(history,recheck).map(r=>r.homepageScore),[60,86]);
  const earlier = {...prev,generatedAt:'2026-12-01T06:00:00Z'};
  const partial = {...audit(64,0),generatedAt:recheck.generatedAt,runId:223,prevHistoryFile:'2026-12-01.json'};
  assert.equal(digest.performancePair([earlier,history[1]],partial)[1].regressions,1);
  assert.deepEqual(digest.performancePair(history,{...recheck,runId:null}).map(r=>r.homepageScore),[73,60]);
  assert.deepEqual(digest.performancePair(history,{...recheck,byUrl:{}}).map(r=>r.homepageScore),[73,60]);
  assert.deepEqual(digest.performancePair(history,{...recheck,generatedAt:'invalid'}).map(r=>r.homepageScore),[73,60]);
  assert.equal(digest.performancePair([null,history[1]],recheck)[1].homepageScore,86);
  const updated = structuredClone(recheck);
  for (const {url} of l4.URLS.slice(1,4)) updated.byUrl[url].performanceScore = 85;
  const [alert,retest] = digest.performancePair(history,updated);
  const verified = digest.verificationNote({l4:retest,l4prev:alert});
  assert.match(verified,/0\/6 slow · 0 regressions vs 2026-12-12 · 3 lower scores/);
  assert.equal(digest.verificationNote({l4:alert}),null);
  const clear = {...gh,openSeoProposal:[],openAiFix:[]};
  const healthy = status.overview(clear,metrics,10,{...await snap(),verified},now);
  for (const text of [status.markdown(healthy,url).join('\n'),digest.buildTelegramText(clear,metrics,url,10,healthy)]) {
    assert.match(text,/Lighthouse recheck .* · homepage 60 → 86/);
    assert.match(text,/Editorial decisions are listed below/);
  }
  const next = {...audit(81,0),generatedAt:'2026-12-15T06:00:00Z'};
  assert.deepEqual(digest.performancePair([history[1],next],recheck).map(r=>r.homepageScore),[60,81]);
});

test('summary separates operational checks, migration, reviews and held work',async () => {
  const view = status.overview(gh,metrics,8,await snap(),now);
  assert.equal(view.drums,1);
  assert.equal(view.actions.length,0);
  assert.match(view.health,/9\/9 jobs OK/);
  assert.match(view.queue,/1 active implementation request/);
  assert.match(view.queue,/1 request on hold/);
  assert.match(view.migration,/0\/5 self-hosted · repo public/);
  assert.doesNotMatch(view.migration,/on Hopper/);
  assert.match(view.pace,/22 more in 30 days/);
  assert.deepEqual(view.reviews.map(r=>r.phase),['awaiting approval','approved']);
  const report = status.markdown(view,url).join('\n');
  assert.ok(report.includes(url + '/actions/runs/100'));
  const message = digest.buildTelegramText(gh,metrics,url+'/blob/main/DIGEST.md',8,view);
  assert.match(message,/Review &lt;b&gt; &amp;/);
  assert.ok(message.includes(url+'/issues/43'));
  assert.ok(message.length < 4096);
});

test('held page requests are distinct from active issues and deployable PRs',async () => {
  const parked = [
    ...Array.from({length:14},(_,i)=>issue(100+i,'feat(roster): add a drummer','seo','ai-fix','hold')),
    ...Array.from({length:6},(_,i)=>issue(200+i,'feat(bands): fill band pages','seo','ai-fix','hold')),
  ];
  const data = {...gh,openAiFix:parked,openSeoProposal:[]};
  const view = status.overview(data,metrics,10,await snap(),now);
  for (const text of [status.markdown(view,url).join('\n'),digest.buildTelegramText(data,metrics,url,10,view)]) {
    assert.match(text,/0 open PRs · 0 active implementation requests · New pages paused · 14 drummer profiles and 6 band batches/);
    assert.doesNotMatch(text,/20 SEO fixes/);
  }
  const mixed = status.overview({...data,openAiFix:[parked[0],issue(1,'feat(bands): edit','ai-fix'),issue(2,'review','human')]},metrics,10,await snap(),now);
  assert.match(mixed.queue,/1 active implementation request.*1 drummer profile.*1 other request/);
  assert.doesNotMatch(mixed.queue,/band batch/);
});

test('missing telemetry, stale jobs and declines force attention without blocking reporting',async () => {
  const get = async path => {
    if (path === 'actions/workflows/pr-merger.yml') return {state:'active'};
    if (path.includes('pr-merger')) return {workflow_runs:[{id:1,conclusion:'failure',updated_at:now.toISOString()}]};
    if (path.includes('gear-editor')) return {workflow_runs:[{id:2,conclusion:'success',updated_at:'2026-12-01'}]};
    if (path.startsWith('issues?')) return [issue(77,'🚨 Loop Watchdog')];
    throw Error('unavailable');
  };
  const observations = await status.collect(get,now,async()=>new Response('outage',{status:503}));
  const view = status.overview(gh,{},null,{...observations,alerts:1},now);
  assert.match(view.headline,/Check needed/);
  const attention = view.actions.join(' ');
  for (const phrase of ['homepage','drummer directory','guitarist directory','PR merger · failure',
    'Day implementation · unknown','Gear reviews · stale','Watchdog issue #77','open search decline','analytics freshness'])
    assert.ok(attention.includes(phrase),phrase);
  assert.match(view.migration,/5 unconfirmed/);
  assert.doesNotMatch(view.migration,/on Hopper/);
});

test('no assignments or mixed jobs never count as a completed migration', () => {
  const assigned = { runner_id:1, labels:['self-hosted','linux'] };
  assert.equal(status.runnerType([assigned]),'self-hosted');
  assert.equal(status.runnerType([{labels:['self-hosted']}]),'unknown');
  assert.equal(status.runnerType([assigned,{runner_id:2,labels:['ubuntu-24.04']}]),'mixed or unknown');
  assert.equal(status.runnerType([]),'unknown');
});

test('launch pace changes at the deadline, includes stale analytics and respects real zero clicks',async () => {
  assert.equal(metrics.clicks,'0');
  assert.equal(status.launchPace(30,now),'30-player goal reached');
  assert.match(status.launchPace(26,new Date('2027-01-11')),/4 still needed today/);
  assert.match(status.launchPace(27,new Date('2027-01-12')),/3 short/);
  const view = status.overview(gh,metrics,8,await snap(),new Date('2027-01-09'));
  assert.ok(view.actions.some(a=>a.includes('at risk')));
  assert.ok(view.actions.some(a=>a.includes('analytics freshness')));
});

test('prelaunch report avoids implying a guitar traffic drop', () => {
  const instruments = '7 days – 2026-12-09 vs previous\n| Guitar | 0 | 0 | 0 | 0 | 0 | 0 |\nHomepage selections • drums 0 • guitar 0';
  const msg = digest.buildTelegramText(gh,{...metrics,instruments},url,8);
  assert.match(msg,/Too early/);
  assert.doesNotMatch(msg,/0 users|Homepage picks/);
  const later = digest.buildTelegramText(gh,{...metrics,instruments:instruments.replace('-09','-15')},url,8);
  assert.match(later,/Guitar · 0 users/);
});

test('the private merger reports to the digest without revealing its repository or run ID', async () => {
  const get = async path => {
    if (path === 'actions/workflows/pr-merger.yml') return {state:'disabled_manually'};
    if (path === 'labels/ops-pr-merger') return {name:'ops-pr-merger',description:'Hopper success 2026-12-12T09:52:00Z'};
    if (path.includes('pr-merger.yml/runs')) throw Error('Must not trust an old hosted run');
    return fake(path);
  };
  const observations = await status.collect(get,now,request);
  const view = status.overview(gh,metrics,8,{...observations,alerts:0},now);
  const merger = view.runs.find(r => r.file==='pr-merger');
  assert.equal(merger.status,'ok');
  assert.equal(merger.runner,'self-hosted');
  assert.equal(merger.id,undefined);
  assert.match(view.migration,/1\/5 self-hosted · repo public · PR merger on Hopper/);
  const text = digest.buildTelegramText(gh,metrics,url+'/blob/main/DIGEST.md',8,view);
  assert.match(text,/1\/5 self-hosted · repo public · PR merger on Hopper/);
  assert.ok(text.length<4096);
});

test('missing, old, invalid and failed merger signals never show a healthy queue', async () => {
  for (const [description, expected] of [
    [null,'unknown'],['waiting','unknown'],['Hopper success 2026-02-31T02:00:00Z','unknown'],
    ['Hopper success 2026-12-12T08:59:00Z','stale'],['Hopper success 2026-12-12T09:00:00Z','ok'],
    ['Hopper success 2026-12-12T10:15:00Z','unknown'],['Hopper success 2026-12-12T01:00:00Z','stale'],
    ['Hopper failure 2026-12-12T09:52:00Z','failure'],['Hopper cancelled 2026-12-12T09:52:00Z','cancelled'],
  ]) {
    const rows = await status.workflowHealth(async path => {
      if (path === 'actions/workflows/pr-merger.yml') return {state:'disabled_manually'};
      if (path === 'labels/ops-pr-merger') {
        if (description === null) throw Error('unavailable');
        return {name:'ops-pr-merger',description};
      }
      return fake(path);
    },now);
    assert.equal(rows.find(r => r.file==='pr-merger').status,expected);
  }
});

test('both digests distinguish checks, filed proposals and evidence skips in the last seven UTC dates',async () => {
  const gear = [
    {date:'2026-12-05',lane:'drums',result:'proposed'},
    {date:'2026-12-06',lane:'drums',result:'proposed'},
    {date:'2026-12-12',lane:'guitar',result:'skipped'},
    {date:'2026-12-13',lane:'drums',result:'proposed'},
  ];
  const view = status.overview(gh,metrics,10,{...await snap(),gear},now);
  for (const text of [status.markdown(view,url).join('\n'),digest.buildTelegramText(gh,metrics,url,10,view)]) {
    assert.match(text,/Drums 1 · Guitar 1 · 1 proposed · 1 skipped/);
  }
  assert.match(status.overview(gh,metrics,10,await snap(),now).gear,/unavailable/);
});
