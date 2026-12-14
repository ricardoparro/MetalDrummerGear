import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import sender from '../.agents/scripts/telegram.cjs';
import watchdog from '../.agents/scripts/watchdog.cjs';

const env = { TELEGRAM_BOT_TOKEN:'test-token', TELEGRAM_CHAT_ID:'121212' };
const success = { ok:true, result:{ message_id:7 } };
const failure = code => Object.assign(new Error('private data in transport error'), { code });

function fixture(...events) {
  const calls = [], writes = [], logs = [];
  function request(options, onResponse) {
    calls.push(options);
    const event = events.shift();
    const req = new EventEmitter();
    const socket = new EventEmitter();
    req.destroy = () => req.emit('error', failure('ECONNRESET'));
    req.end = raw => {
      writes.push(JSON.parse(raw));
      if (event.lost) return req.destroy();
      if (event.timeout) return;
      const reply = new EventEmitter();
      reply.statusCode = event.status || 200;
      reply.setEncoding = () => {};
      onResponse(reply);
      if (event.aborted) return reply.emit('aborted');
      reply.emit('data', event.raw || JSON.stringify(event.data || success));
      reply.emit('end');
    };
    queueMicrotask(() => {
      req.emit('socket', socket);
      if (event.error) req.emit('error', event.error);
      if (event.silent) return;
      socket.authorized = !event.unverified;
      socket.emit('secureConnect');
    });
    return req;
  }
  const run = (method='sendMessage') => sender.telegram(method,{ text:'fixture', chat_id:'other' },
    { env, request, timeoutMs:40, sleep:async () => {}, log:s => logs.push(s) });
  return { calls, writes, logs, run };
}

test('retry a failed connection before sending once, keeping the configured destination', async () => {
  const aggregate = new AggregateError([failure('ETIMEDOUT'),failure('ENETUNREACH')]);
  for (const event of [{error:aggregate},{error:failure('ECONNRESET')},{silent:true}]) {
    const { run,calls,writes,logs } = fixture(event,{});
    await run();
    assert.equal(calls.length,2);
    assert.equal(calls[0].hostname,'api.telegram.org');
    assert.equal(calls[1].family,4);
    assert.deepEqual(writes, [{ text:'fixture', chat_id:env.TELEGRAM_CHAT_ID }]);
    assert.doesNotMatch(logs.join(''), /121212|private data|test-token|fixture/);
  }
});

test('stop after two pre-send errors and never retry certificate errors', async () => {
  const error = failure('ECONNREFUSED');
  const f = fixture({error},{error});
  await assert.rejects(f.run(),/before sending \(ECONNREFUSED\)/);
  assert.equal(f.calls.length,2);
  assert.equal(f.writes.length,0);
  const cert = fixture({unverified:true});
  await assert.rejects(cert.run(),/before sending/);
  assert.equal(cert.calls.length,1);
  assert.equal(cert.writes.length,0);
});

test('never replay a POST with an ambiguous result or include user data in errors', async () => {
  for (const event of [{lost:true},{timeout:true},{aborted:true},{raw:'invalid private data'},
    {status:500},{data:{ok:false,description:'private data'}},{data:{ok:true,result:{}}}]) {
    const f = fixture(event);
    await assert.rejects(f.run(), error => {
      assert.doesNotMatch(error.message, /121212|private data|test-token|fixture/);
      return true;
    });
    assert.equal(f.calls.length,1);
    assert.equal(f.writes.length,1);
  }
});

test('destination verification uses getChat and cannot be mistaken for a message receipt', async () => {
  const probe = { data:{ok:true,result:{id:121212}} };
  const check = fixture(probe);
  await check.run('getChat');
  assert.ok(check.calls[0].path.endsWith('/getChat'));
  await assert.rejects(fixture(probe).run(),/without confirmation/);
  await assert.rejects(sender.telegram('sendMessage',{}, {env:{}}),/Missing Telegram/);
});

test('the healthy watchdog heartbeat is limited to one scheduled run per week', () => {
  const morning = { WATCHDOG_SCHEDULE:'0 7 * * *', GITHUB_RUN_ATTEMPT:'1' };
  const monday = new Date('2026-12-14T07:20:00Z');
  const workflow = readFileSync(new URL('../.github/workflows/watchdog.yml',import.meta.url),'utf8');
  assert.ok(workflow.includes("cron: '0 7 * * *'") && workflow.includes('github.event.schedule'));
  assert.equal(watchdog.heartbeatDue(monday,morning),true);
  assert.equal(watchdog.heartbeatDue(monday,{...morning,GITHUB_RUN_ATTEMPT:'2'}),false);
  assert.equal(watchdog.heartbeatDue(monday,{...morning,WATCHDOG_SCHEDULE:'0 13,19 * * *'}),false);
  assert.equal(watchdog.heartbeatDue(monday,{}),false);
  assert.equal(watchdog.heartbeatDue(new Date('2026-12-15T07:20:00Z'),morning),false);
  assert.equal(watchdog.heartbeatDue(new Date('2026-12-15T07:20:00Z'),
    {...morning,WATCHDOG_HEARTBEAT_DAY:'Tue'}),true);
});

test('record an incident even if Telegram fails and propagate that failure to Actions', async () => {
  const recorded = [];
  await assert.rejects(watchdog.reportIncident(['unhealthy'],new Date(),
    async () => { throw new Error('unconfirmed'); },
    async alerts => recorded.push(...alerts)), /unconfirmed/);
  assert.deepEqual(recorded,['unhealthy']);
});
