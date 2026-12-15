import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import validator from '../scripts/validate-workflow-permissions.cjs';

test('empty permission maps are allowed without losing checks on later jobs or after comments', t => {
  const dir = mkdtempSync(join(tmpdir(), 'actions-permissions-'));
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  const path = join(dir,'workflow.yml');
  const verify = text => {
    writeFileSync(path,text);
    return validator.validateFile(path);
  };
  assert.deepEqual(verify('permissions: {}\njobs:\n  demo:\n    permissions: { } # no access'), []);
  assert.deepEqual(verify('permissions: # restrict\n  contents: read\n  # only read\n  actions: read'), []);
  assert.match(verify('permissions: {}\njobs:\n  demo:\n    permissions:\n      # comment\n      workflows: write')[0],
    /:6: invalid permissions key "workflows"/);
  assert.equal(verify('permissions: {workflows: write}').length,1);
  assert.equal(verify('permissions: {} unexpected').length,1);
});
