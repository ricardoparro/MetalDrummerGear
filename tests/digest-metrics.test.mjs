import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const workflow = readFileSync(new URL('../.github/workflows/daily-digest.yml',import.meta.url),'utf8');
const push = new URL('../.agents/scripts/push-agent-state.sh',import.meta.url);
const metrics = '.agents/ceo/metrics.md';
const archive = '.agents/digest/history/2026-12-17-19.md';

for (const digestFirst of [true,false]) {
  test('digest archives its own report and preserves the exact SEO input, digest ' +
    (digestFirst ? 'first' : 'last'), t => {
    const dir = mkdtempSync(join(tmpdir(),'digest-state-'));
    t.after(() => rmSync(dir,{recursive:true,force:true}));
    // Model two disposable jobs on the same checkout. No network, secrets,
    // service account, model, Telegram call or push to a real repository.
    const env = {PATH:process.env.PATH,HOME:dir,GIT_CONFIG_NOSYSTEM:'1',
      GIT_ALLOW_PROTOCOL:'file',GIT_AUTHOR_NAME:'Test',GIT_COMMITTER_NAME:'Test',
      GIT_AUTHOR_EMAIL:'test@example.invalid',GIT_COMMITTER_EMAIL:'test@example.invalid'};
    const run = (cwd,cmd,args) => execFileSync(cmd,args,{cwd,env,encoding:'utf8',stdio:'pipe'}).trim();
    const git = (cwd,...args) => run(cwd,'git',args);
    const remote = join(dir,'local.git'), seo = join(dir,'seo'), digest = join(dir,'digest');
    git(dir,'init','--bare','--initial-branch=main',remote);
    git(dir,'clone',remote,seo);
    mkdirSync(join(seo,'.agents/ceo'),{recursive:true});
    writeFileSync(join(seo,metrics),'last run 2026-12-17 18:07 UTC');
    git(seo,'add',metrics);
    git(seo,'commit','-m','baseline');
    git(seo,'push','origin','HEAD:main');
    git(dir,'clone',remote,digest);

    const exact = 'last run 2026-12-17 19:01 UTC';
    const newer = 'last run 2026-12-17 19:08 UTC';
    writeFileSync(join(seo,metrics),exact);
    writeFileSync(join(seo,'.agents/seo-plan.md'),'research');
    git(seo,'add','.agents');
    git(seo,'commit','-m','seo: autonomous run state update [skip ci]');
    writeFileSync(join(digest,metrics),newer);
    mkdirSync(join(digest,'.agents/digest/history'),{recursive:true});
    for (const file of ['DIGEST.md',archive]) writeFileSync(join(digest,file),'summary');
    const [report,commit] = workflow.split('      - name: Commit DIGEST.md + archive to main');
    assert.match(report,/run: node \.agents\/scripts\/generate-digest\.cjs/);
    assert.match(commit,/steps\.report\.outputs\.generated == 'true'/);
    const staging = commit.split('if git diff --staged')[0].split('\n')
      .map(line=>line.trim()).filter(line=>line.startsWith('git '));
    assert.deepEqual(staging,[
      'git restore --source=HEAD --staged --worktree -- .agents/ceo/metrics.md',
      'git add -- DIGEST.md .agents/digest/history/',
    ]);
    for (const cmd of staging) git(digest,...cmd.split(' ').slice(1));
    git(digest,'commit','-m','digest: 2026-12-17T19:08Z [skip ci]');
    for (const cwd of digestFirst ? [digest,seo] : [seo,digest]) {
      run(cwd,'bash',[fileURLToPath(push)]);
      assert.equal(git(cwd,'status','--porcelain'),'');
    }
    const show = file => git(remote,'show','main:'+file);
    assert.equal(show(metrics),exact);
    assert.equal(show('DIGEST.md'),'summary');
    assert.equal(show(archive),'summary');
    assert.equal(show('.agents/seo-plan.md'),'research');
    assert.equal(git(remote,'log','-1','--format=%s','main','--',metrics),
      'seo: autonomous run state update [skip ci]');
  });
}
