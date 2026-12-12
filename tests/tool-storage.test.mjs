import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { createVoteHandler } from '../api/battles/vote.js';
import { createRankingHandler } from '../api/tier-list/index.js';
import { createReadRankingHandler } from '../api/tier-list/[id].js';
import { generateWeeklyBattle, resolveBattle } from '../packages/frontend/data/battles.js';
import { drummers } from '../api/drummers/index.js';
import { response } from './helpers/newsletter-store.mjs';
import { buildSitemapXml } from '../api/sitemap.js';
import { validPoll } from '../lib/tools/persistence.js';

const db = new PGlite();
const connect = async()=>({ query:async(sql,params)=>(await db.query(sql,params)).rows });
const vote = createVoteHandler(connect);
const save = createRankingHandler(connect);
const load = createReadRankingHandler(connect);
before(async()=>{
  process.env.CRON_SECRET = 'test-secret';
  await db.exec('CREATE ROLE metalforge_newsletter_app');
  const sql = await readFile(new URL('../migrations/004-tools.sql',import.meta.url),'utf8');
  await db.exec(sql);
  await db.exec(sql);
  await db.exec('SET ROLE metalforge_newsletter_app');
});
after(async()=>await db.close());
async function call(handler,query,body,ip='192.0.2.1') {
  const res=response();
  const headers={'x-forwarded-for':ip,'user-agent':'Test runner'};
  await handler({method:body?'POST':'GET',headers,body,query},res);
  return res;
}
const xml=buildSitemapXml();
test('every indexed comparison is a valid poll and all eight battles resolve to the requested musicians',()=>{
  const roster=new Map(drummers.map(d=>[d.id,d.name]));
  const battles=Array.from(xml.matchAll(/<loc>https:\/\/metalforge.io\/battles\/([^<]+)<\/loc>/g), m=>m[1]);
  assert.equal(battles.length,8);
  const keys=new Set();
  for(const slug of battles) {
    const match=resolveBattle(slug,drummers);
    const names=[match.drummer1Id,match.drummer2Id].map(id=>roster.get(id).toLowerCase().replaceAll(' ','-'));
    assert.equal(names.join('-vs-'),slug);
    assert.ok(validPoll(match.id));
    keys.add(match.id);
  }
  assert.equal(keys.size,8);
  assert.ok(keys.has(generateWeeklyBattle().id));
  for (const [,slug] of xml.matchAll(/<loc>https:\/\/metalforge.io\/vs\/([^<]+)<\/loc>/g)) assert.ok(validPoll(slug),slug);
});
test('votes are isolated per poll and concurrent repeats count once',async()=>{
  const query={battleId:resolveBattle('lars-ulrich-vs-dave-lombardo',drummers).id};
  assert.equal((await call(vote,query)).body.total,0);
  assert.equal((await call(vote,query,{choice:'invalid'})).code,400);
  assert.equal((await call(vote,{battleId:'unknown'},{choice:'drummer1'})).code,400);
  const requests=await Promise.all([1,2].map(()=>call(vote,query,{choice:'drummer2'})));
  assert.equal(requests.filter(r=>r.body.success).length,1);
  assert.equal((await call(vote,query)).body.choice,'drummer2');
  const more=await call(vote,query,{choice:'drummer1'},'192.0.2.2');
  assert.deepEqual(more.body.votes,{drummer1:1,drummer2:1});
  assert.equal((await call(vote,{battleId:'lars-ulrich-vs-dave-lombardo'})).body.total,0);
  assert.equal((await call(createVoteHandler(async()=>{throw Error('offline');}),query)).code,503);
});
test('rankings round-trip only real roster names, cannot be overwritten and expire',async()=>{
  const id='metalkit', tiers={S:[{id:1,name:'untrusted'}],A:[],B:[],C:[],D:[],F:[]};
  const data={id,tiers,category:'custom'};
  assert.equal((await call(save,{},data)).code,200);
  assert.equal((await call(save,{},data)).code,409);
  assert.equal((await call(save,{},{...data,id:'bad'})).code,400);
  assert.equal((await call(save,{},{...data,tiers:{...tiers,B:[{id:1}]}})).code,400);
  const saved=await call(load,{id});
  assert.equal(saved.body.tiers.S[0].name,'Lars Ulrich');
  assert.equal((await db.query('DELETE FROM metalforge_tools.rankings RETURNING id')).rows.length,0);
  await db.exec("RESET ROLE; UPDATE metalforge_tools.rankings SET expires_at=now()-interval '1 day'; SET ROLE metalforge_newsletter_app");
  assert.equal((await call(load,{id})).code,404);
});
