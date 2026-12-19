import test from 'node:test';
import assert from 'node:assert/strict';
import { watch, run, shift, readDaily } from '../.agents/scripts/seo-alerts.cjs';
import { source, contentLead } from '../.agents/scripts/seo-investigation.cjs';
import { rollouts, updateContext } from '../.agents/scripts/seo-core.cjs';

const drums = 'Drummer profiles';
const guitars = 'Guitarist profiles';
const site = 'https://metalforge.io/';
const artist = 'drummer/tim-yeung';
const guitar = 'guitar/james-hetfield';
const core = { id:'public1234', start:'2026-12-02', end:'2026-12-18' };
const row = (key, impressions, clicks=0, position=8) => ({ keys:[key], impressions, clicks, position });

function snapshot(end='2026-12-17') {
  const daily = Object.fromEntries(watch.map(s => [s.name, new Map()]));
  for (const [name, dates] of Object.entries(daily)) {
    for (let i=0; i<70; i++) dates.set(shift(end,-i), name === 'Sitewide'
      ? {impressions:3000,clicks:100} : {impressions:100,clicks:10});
  }
  return { end, daily };
}

function drop(s, name, impressions=40, clicks=10, days=3) {
  for (let i=0; i<days; i++) s.daily[name].set(shift(s.end,-i), { impressions, clicks });
  return s;
}

function harness({ rows, inspection, feed }={}) {
  const calls = [], inspected = [], sent = [];
  const client = { searchanalytics:{ query:async ({requestBody:b, siteUrl}, options) => {
    calls.push(b);
    assert.equal(b.dataState, 'final');
    assert.equal(b.type, 'web');
    assert.equal(siteUrl, site);
    assert.equal(options.retry, false);
    assert.ok(options.timeout <= 10000);
    if (rows) return {data:{rows:rows(b)}};
    const drumsPage = b.dimensionFilterGroups[0].filters[0].expression.includes('drummer');
    const before = b.startDate === '2026-12-08';
    const term = drumsPage ? 'tim yeung' : 'private-test-sentinel amp pedals';
    const key = b.dimensions[0] === 'page' ? site + (drumsPage ? artist : guitar) : term;
    return { data:{ rows:[row(key, before ? 300 : 120, 30, before ? 8 : 9)] } };
  } } };
  const index = {urlInspection:{index:{inspect:async ({requestBody}) => {
    inspected.push(requestBody.inspectionUrl);
    const status = inspection ? inspection(requestBody.inspectionUrl) :
      {verdict:'PASS',googleCanonical:requestBody.inspectionUrl};
    return {data:{inspectionResult:{indexStatusResult:status}}};
  }}}};
  const services = { ...source(client,index,site), updates:feed || (async () => [core]) };
  // Keep the synthetic results independent of editorial changes to real profiles.
  services.checkContent = async () => null;
  const send = async text => { sent.push(text); };
  const check = (s, prior={}) => run(s,prior.next || {},send,services,prior.review);
  return {services,calls,inspected,sent,check};
}

test('drum and guitar profiles get independent comparisons even while the guitar directory grows', async () => {
  const h = harness();
  const s = drop(drop(drop(snapshot(),drums),guitars),'Guitar',200,15);
  const a = await h.check(s);
  assert.equal(h.sent.length,1);
  assert.equal(h.calls.length,8);
  assert.ok(h.calls.every(r => r.rowLimit===1000 && r.aggregationType==='byPage'));
  assert.deepEqual(new Set(h.calls.map(r=>r.startDate + '/' + r.endDate)), new Set([
    '2026-12-08/2026-12-10', '2026-12-15/2026-12-17',
  ]));
  const g = new RegExp(h.calls.at(-1).dimensionFilterGroups[0].filters[0].expression);
  assert.ok(g.test(site+guitar) && !g.test(site+'guitar') && !g.test(site+guitar+'/amp') && !g.test(site+artist));
  assert.deepEqual(h.inspected.sort(),[site+artist,site+guitar]);
  for (const part of ['Tim Yeung −180','James Hetfield −180','artist names','amps and effects','signal order',
    'Clicks 30 → 30','CTR 10% → 25%','position 1 worse','1/1 confirmed','2026-12-25']) {
    assert.ok(a.message.includes(part), part);
  }
  assert.doesNotMatch(JSON.stringify(a), /private-test-sentinel/);
  assert.deepEqual(a.review,core);
  assert.equal((await h.check(s,a)).message,null);
  assert.equal(h.calls.length,8);
  assert.equal(h.sent.length,1);
});

test('same-day summary-only alert gets one follow-up, two clear dates re-arm it', async () => {
  const h = harness();
  const s = drop(snapshot(),drums);
  const key = drums+'/impressions';
  const a = await h.check(s, {next:{[key]:{level:2}}});
  assert.match(a.message,/SEO follow-up/);
  assert.doesNotMatch(a.message,/impressions down/);
  assert.equal(a.next[key].detail,'sent');
  const b = await h.check(s,a);
  assert.equal(b.message,null);
  const c = await h.check(snapshot('2026-12-18'),b);
  assert.deepEqual((await h.check(snapshot('2026-12-18'),c)).next,c.next);
  const d = await h.check(snapshot('2026-12-19'),c);
  assert.deepEqual(d.next,{});
  assert.equal(h.sent.length,1);
});

test('one investigation for overlapping guitar section and profile clicks and impressions', async () => {
  const h = harness();
  const s = drop(drop(snapshot(),guitars,40,4),'Guitar',40,4);
  const a = await h.check(s);
  assert.equal(h.calls.length,4);
  assert.equal(h.sent.length,1);
  assert.equal(h.inspected.length,1);
  assert.equal(Object.keys(a.next).length,4);
  assert.ok(Object.values(a.next).every(v=>v.detail==='sent'));
});

test('zero traffic in a complete table permits a disappearance check, canonical before content', async () => {
  const h = harness({
    rows:b=>b.startDate==='2026-12-08' ? [row(b.dimensions[0]==='page' ? site+artist : 'PRIVATE',300,30)] : [],
    inspection:()=>({verdict:'NEUTRAL',googleCanonical:'https://example.net/private-key'}),
  });
  const a = await h.check(drop(snapshot(),drums,0,0));
  assert.match(a.message,/Tim Yeung −300/);
  assert.match(a.message,/different canonical/);
  assert.match(a.message,/Insufficient reported searches/);
  assert.doesNotMatch(a.message,/example.net|private-key|PRIVATE/);
});

test('omitted or untrusted page rows do not become zero, fetch targets or Telegram content', async () => {
  const h = harness({rows:b=> b.dimensions[0]==='query' ? [] : b.startDate==='2026-12-08'
    ? [row(site+artist+'?id=private-user',260),row('https://unrelated.example/drummer/tim-yeung',40,30)]
    : [row(site+'drummer/unknown-private-url',10),row(site+'drummer/danny-carey',20)]});
  const a = await h.check(drop(snapshot(),drums));
  assert.match(a.message,/Partial page sample/);
  assert.doesNotMatch(a.message,/private|unrelated|Tim Yeung|unknown-/);
  assert.deepEqual(h.inspected,[]);
});

test('technical findings have priority and delivery failure never consumes a transition', async () => {
  const h = harness({inspection:()=>({indexingState:'BLOCKED_BY_META_TAG'})});
  const state={},review={},s=drop(snapshot(),guitars);
  await assert.rejects(run(s,state,async()=>{throw Error('delivery failed');},h.services,review),/delivery failed/);
  assert.deepEqual(state,{});
  assert.deepEqual(review,{});
  const a = await h.check(s);
  assert.match(a.message,/accidental noindex/);
  assert.doesNotMatch(a.message,/signal order/);
});

test('analytics or feed outages keep the alert and allow a single successful detail retry without secret text', async () => {
  const fail=()=>{throw Error('secret search query https://private.invalid');};
  const h=harness({feed:fail,rows:fail});
  const s=drop(snapshot(),drums);
  const a=await h.check(s);
  assert.match(a.message,/impressions down 60%/);
  assert.match(a.message,/Page data unavailable/);
  assert.match(a.message,/history unavailable/);
  assert.doesNotMatch(JSON.stringify(a),/secret|private.invalid/);
  assert.equal(a.next[drums+'/impressions'].detail,'partial');
  const healthy=harness();
  const b=await healthy.check(s,a);
  assert.match(b.message,/SEO follow-up/);
  assert.match(b.message,/Tim Yeung/);
  assert.equal((await healthy.check(s,b)).message,null);
  const retry=await h.check(s,a);
  assert.equal(retry.message,null);
  assert.equal((await h.check(s,retry)).message,null);
  assert.equal(h.calls.length,8);
});

test('an unchanged alert stays quiet, escalation reruns once, failed inspection stays unknown', async () => {
  const h=harness({inspection:()=>{throw Error('secret');}});
  const s=drop(snapshot(),drums,55);
  const a=await h.check(s);
  assert.match(a.message,/1 unknown/);
  assert.doesNotMatch(a.message,/excluded|noindex|secret/);
  const b=await h.check(s,a);
  assert.equal(b.message,null);
  const worse=await h.check(drop(s,drums,30),b);
  assert.match(worse.message,/70%/);
  assert.equal(h.sent.length,2);
});

test('the 28-day baseline is normalized for pages, terms, clicks and impressions', async () => {
  const s=drop(snapshot('2027-01-03'),drums,60,8,15);
  const h=harness({rows:b=>{
    const prior=b.startDate==='2026-11-13';
    return [row(b.dimensions[0]==='page' ? site+artist : 'private drum kit', prior?2800:420, prior?280:56)];
  }});
  const a=await h.check(s);
  assert.match(a.message,/weekly avg/);
  assert.match(a.message,/Clicks 70 → 56 · impressions 700 → 420/);
  assert.match(a.message,/Tim Yeung −280/);
  assert.match(a.message,/gear 700 → 420/);
  assert.doesNotMatch(a.message,/private/);
});

test('click losses with steady exposure prioritize a snippet check',async()=>{
  const h=harness({rows:b=>[row(b.dimensions[0]==='page'?site+artist:'not shared',300,b.startDate==='2026-12-08'?30:12)]});
  const a=await h.check(drop(snapshot(),drums,100,4));
  assert.match(a.message,/title and snippet/);
  assert.match(a.message,/Tim Yeung −18/);
});

test('existing content checks suggest evidence to verify without prescribing an unverified brand', () => {
  const drummer = {path:'/drummer/artist',name:'Artist'};
  const guitarist = {path:'/guitar/artist',name:'Artist'};
  const flags = new Map([['artist',new Set(['drums','sticks'])]]);
  assert.match(contentLead([drummer],flags,{}),/possible drums\/sticks conflict/);
  assert.match(contentLead([guitarist],flags,{artist:[{}]}),/one documented rig/);
  assert.equal(contentLead([guitarist],flags,{artist:[{},{}]}),undefined);
  assert.equal(contentLead([drummer],null,{}),undefined);
});

test('summary cannot overflow Telegram under multiple simultaneous declines',async()=>{
  const s=snapshot();
  for(const section of watch) drop(s,section.name,40,4);
  const h=harness();
  const a=await h.check(s);
  assert.ok(a.message.length<=4000);
  assert.match(a.message,/Drummer profiles/);
  assert.match(a.message,/Guitarist profiles/);
  assert.equal(h.sent.length,1);
});

test('ignore preannouncements and use effective dates, including retrospective releases and Pacific end dates',async()=>{
  const updates=rollouts([
    {id:'future001',external_desc:'January 2027 core update',begin:'2026-12-16',updates:[{text:'Preannounced the January 2027 core update'}]},
    {id:core.id,external_desc:'December 2026 core update',begin:'2026-11-24',end:'2026-12-19T02:00:00Z',
      updates:[{text:'Preannounced the December update'},{text:'Released the December 2026 core update on December 2, 2026.',when:'2026-12-16'}]},
    {id:'spam09',external_desc:'Spam update',updates:[{text:'Released a spam update'}]},
  ]);
  assert.deepEqual(updates,[core]);
  const ongoing=await updateContext('2026-12-10',true,{},async()=>[{...core,end:null}]);
  const complete=await updateContext('2026-12-18',false,ongoing.review,async()=>updates);
  assert.deepEqual(complete.review,core);
});

test('post-core follow-up waits for finalized days and survives a cleared alert, missing data and failed send',async()=>{
  const h=harness();
  const requests=[];
  h.services.totals=async (section,window)=>{
    requests.push([section.name, window.startDate, window.endDate]);
    return {impressions:130,clicks:10};
  };
  assert.equal((await h.check(snapshot('2026-12-24'),{review:core})).message,null);
  assert.equal(requests.length,0);
  const due=snapshot('2026-12-25');
  await assert.rejects(run(due,{},async()=>{}, {...h.services,totals:async()=>null},core),/comparison unavailable/);
  await assert.rejects(run(due,{},async()=>{throw Error('offline');},h.services,core),/offline/);
  assert.ok(!core.sent);
  requests.length=0;
  const a=await h.check(due,{review:core});
  assert.deepEqual(requests,[[drums,'2026-11-25','2026-12-01'],[drums,'2026-12-19','2026-12-25'],
    [guitars,'2026-12-19','2026-12-25']]);
  assert.match(a.message,/Guitarist profiles · no comparable baseline/);
  assert.ok(a.review.sent);
  assert.equal((await h.check(due,a)).message,null);
  assert.equal(h.sent.length,1);
  assert.deepEqual(a.next,{});
});

test('empty filtered weeks require property coverage and broken responses do not establish zeros',async()=>{
  const window={startDate:'2026-12-19',endDate:'2026-12-25'};
  const h=harness({rows:b=>b.dimensions[0]==='date'? Array.from({length:7},(_,i)=>row(shift(window.startDate,i),10)):[]});
  assert.deepEqual(await h.services.totals(watch.at(-1),window),{clicks:0,impressions:0});
  assert.equal(await harness({rows:()=>[]}).services.totals(watch.at(-1),window),null);
  await assert.rejects(readDaily({searchanalytics:{query:async()=>({data:null})}},site,'2026-12-19'),/Invalid Search/);
});
