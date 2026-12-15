import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import verifier from '../.agents/scripts/verify-metrics-refresh.cjs';

const file = new URL('../.github/workflows/metrics-fixture.yml', import.meta.url);
const workflow = readFileSync(file, 'utf8');

test('synthetic report is manual, credential-free and isolated from real metrics', () => {
  for (const text of ['workflow_dispatch:', 'permissions: {}', 'runs-on: ubuntu-latest',
    "github.ref == 'refs/heads/main'", "github.repository_id == '1146663723'",
    "github.actor == 'ricardoparro'", 'retention-days: 1', 'if-no-files-found: error',
    'name: ${{ steps.fixture.outputs.artifact }}', 'path: ${{ runner.temp }}/${{ steps.fixture.outputs.file }}'])
    assert.ok(workflow.includes(text));
  assert.doesNotMatch(workflow, /secrets\.|checkout@|schedule:|pull_request:|: write|TOKEN|self-hosted|fetch-metrics/);
  const inputs = workflow.split('    inputs:\n')[1].split('\npermissions:')[0];
  assert.deepEqual([...inputs.matchAll(/^ {6}(\w+):/gm)].map(m=>m[1]),['recipient']);
  assert.deepEqual(workflow.match(/inputs\.\w+/g), ['inputs.recipient']);
  assert.deepEqual([...workflow.matchAll(/uses: (\S+)/g)].map(m => m[1]),
    ['actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f']);
});

function producer(t) {
  const temp = mkdtempSync(join(tmpdir(), 'seo-sample-'));
  t.after(() => rmSync(temp, { recursive:true, force:true }));
  const body = workflow.split("node <<'NODE'\n")[1].split('\n          NODE\n')[0];
  const run = (recipient='',attempt='2') => execFileSync(process.execPath, ['-'], {
    cwd:temp, input:body, timeout:8000, stdio:'pipe',
    env:{ PATH:process.env.PATH, RUNNER_TEMP:temp, GITHUB_RUN_ID:'211', GITHUB_RUN_ATTEMPT:attempt,
      GITHUB_SHA:'a'.repeat(40), RECIPIENT:recipient, GITHUB_OUTPUT:join(temp,'outputs') },
  });
  return {temp,run};
}

test('execute the exact producer without checkout data and validate both instruments', t => {
  const {temp,run} = producer(t);
  const start = Date.now();
  assert.equal(run().length,0);
  assert.deepEqual(readdirSync(temp).sort(), ['outputs','sample.md']);
  assert.equal(readFileSync(join(temp,'outputs'),'utf8'),'artifact=sample-211-2\nfile=sample.md\n');
  const report = readFileSync(join(temp,'sample.md'), 'utf8');
  assert.ok(report.startsWith('Synthetic MetalForge fixture 211/2/' + 'a'.repeat(40) + '\n'));
  assert.doesNotMatch(report, /- GSC|https?:|@/);
  assert.equal(verifier.compare('',report,start,Date.now()).baselineAvailable,false);
});

test('one-use certificate selects only encrypted synthetic output and rejects retries and malformed input', t => {
  const {temp,run} = producer(t);
  const openssl = (args,input) => execFileSync('openssl',args,{cwd:temp,timeout:12000,stdio:'pipe',input});
  const cert = openssl(['req','-x509','-days','1','-newkey','rsa:3072','-nodes',
    '-keyout','disposable.pem','-outform','DER','-subj','/CN=synthetic.invalid']);
  const encoded = cert.toString('base64');
  assert.throws(()=>run(encoded,'2'));
  assert.throws(()=>run(encoded+'!','1'));
  assert.throws(()=>run(Buffer.from('invalid').toString('base64'),'1'));
  assert.deepEqual(readdirSync(temp),['disposable.pem']);
  assert.equal(run(encoded,'1').length,0);
  const hash = createHash('sha256').update(cert).digest('hex');
  assert.deepEqual(readdirSync(temp).sort(),['disposable.pem','outputs','recipient.crt','sample.cms']);
  assert.equal(readFileSync(join(temp,'outputs'),'utf8'),'artifact=sealed-'+hash+'\nfile=sample.cms\n');
  const bytes = readFileSync(join(temp,'sample.cms'));
  assert(!bytes.includes('Synthetic MetalForge'));
  const decrypt = data => openssl(['cms','-decrypt','-binary','-inform','DER','-inkey','disposable.pem'],data);
  assert(decrypt(bytes).toString().startsWith('Synthetic MetalForge fixture 211/1/'+'a'.repeat(40)+'\n'));
  bytes[bytes.length-1] ^= 1;
  assert.throws(()=>decrypt(bytes));
});
