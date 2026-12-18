import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { githubGet } from '../.agents/scripts/generate-digest.cjs';

const path = '/repos/example/site/issues?state=open&labels=ai-fix&per_page=100&page=1';

function fixture(...events) {
  const calls = [], waits = [];
  function request(options, receive) {
    calls.push(options);
    const event = events.shift();
    assert.ok(event, 'unexpected extra request');
    const req = new EventEmitter();
    req.setTimeout = (ms, fn) => { assert.equal(ms, 15000); req.timeout = fn; };
    req.destroy = error => req.emit('error', error);
    req.end = body => {
      assert.equal(body, undefined);
      if (event === 'timeout') return req.timeout();
      if (event.code) return req.destroy(Object.assign(new Error('network'), event));
      const res = new EventEmitter();
      res.statusCode = event.status ?? 200;
      res.headers = event.headers || {};
      res.setEncoding = value => assert.equal(value, 'utf8');
      receive(res);
      res.emit('data', event.body ?? '[1]');
      if (event === 'aborted') {
        res.emit('aborted');
        return res.emit('error', new Error('response lost'));
      }
      res.emit('end');
    };
    return req;
  }
  const run = () => githubGet(path, {
    token: 'fixture', request, sleep: async ms => { waits.push(ms); },
  });
  return { calls, waits, run };
}

test('the first open ai-fix read can recover from 503 without replaying delivery', async () => {
  const f = fixture({status:503, body:'maintenance'}, {status:502}, {body:'[42]'});
  assert.deepEqual(await f.run(), [42]);
  assert.deepEqual(f.waits, [1000, 2000]);
  assert.equal(f.calls.length, 3);
  assert.ok(f.calls.every(r => r.method === 'GET' && r.hostname === 'api.github.com' && r.path === path));
});

test('one bounded read can recover from a timeout, lost response or temporary DNS error', async () => {
  for (const event of ['timeout', 'aborted', {code:'EAI_AGAIN'}, {status:504}]) {
    const f = fixture(event, {});
    assert.deepEqual(await f.run(), [1]);
    assert.deepEqual(f.waits, [1000]);
  }
});

test('persistent outages fail visibly after three attempts without printing GitHub bodies', async () => {
  const f = fixture(...Array(3).fill({status:503, body:'private response'}));
  await assert.rejects(f.run(), e => e.message.endsWith('503') && !e.message.includes('private response'));
  assert.equal(f.calls.length, 3);
  assert.deepEqual(f.waits, [1000, 2000]);
});

test('authorization, rate limits, long server pauses and bad data stop at the first response', async () => {
  for (const event of [{status:401}, {status:403}, {status:404}, {status:429}, {body:'not JSON'},
    {code:'CERT_HAS_EXPIRED'}, {status:503, headers:{'retry-after':'60'}}]) {
    const f = fixture(event);
    await assert.rejects(f.run());
    assert.equal(f.calls.length, 1);
    assert.deepEqual(f.waits, []);
  }
  const f = fixture({status:503, headers:{'retry-after':'4'}}, {});
  await f.run();
  assert.deepEqual(f.waits, [4000]);
});
