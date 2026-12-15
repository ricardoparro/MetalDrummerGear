import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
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
    'name: sample-${{ github.run_id }}-${{ github.run_attempt }}', 'path: ${{ runner.temp }}/sample.md'])
    assert.ok(workflow.includes(text));
  assert.doesNotMatch(workflow, /secrets\.|checkout@|schedule:|pull_request:|: write|TOKEN|self-hosted|inputs:|fetch-metrics/);
  assert.deepEqual([...workflow.matchAll(/uses: (\S+)/g)].map(m => m[1]),
    ['actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f']);
});

test('execute the exact producer without checkout data and validate both instruments', t => {
  const temp = mkdtempSync(join(tmpdir(), 'seo-sample-'));
  t.after(() => rmSync(temp, { recursive:true, force:true }));
  const body = workflow.split("node <<'NODE'\n")[1].split('\n          NODE\n')[0];
  const start = Date.now();
  const stdout = execFileSync(process.execPath, ['-'], { cwd:temp, input:body, timeout:5000,
    env:{ RUNNER_TEMP:temp, GITHUB_RUN_ID:'211', GITHUB_RUN_ATTEMPT:'2', GITHUB_SHA:'a'.repeat(40) } });
  assert.equal(stdout.length,0);
  assert.deepEqual(readdirSync(temp), ['sample.md']);
  const report = readFileSync(join(temp,'sample.md'), 'utf8');
  assert.ok(report.startsWith('Synthetic MetalForge fixture 211/2/' + 'a'.repeat(40) + '\n'));
  assert.doesNotMatch(report, /- GSC|https?:|@/);
  assert.equal(verifier.compare('',report,start,Date.now()).baselineAvailable,false);
});
