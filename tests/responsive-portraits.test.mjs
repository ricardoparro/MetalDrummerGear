import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateResponsiveImages } from '../scripts/generate-responsive-images.cjs';

test('small portraits keep their original bytes at missing sizes and preserve existing variants', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'metalforge-portraits-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const files = ['bill-ward.webp', 'bill-ward-100w.webp', 'bill-ward-200w.webp',
    'richard-christy.webp', 'richard-christy-100w.webp'];
  const source = file => new URL('../public/images/drummers/' + file, import.meta.url);
  for (const file of files) copyFileSync(source(file), join(dir, file));

  await generateResponsiveImages(dir);
  await generateResponsiveImages(dir);
  for (const file of files) assert.deepEqual(readFileSync(join(dir, file)), readFileSync(source(file)));
  for (const [slug, width] of [['bill-ward', 400], ['richard-christy', 200], ['richard-christy', 400]]) {
    assert.deepEqual(readFileSync(join(dir, slug + '-' + width + 'w.webp')), readFileSync(source(slug + '.webp')));
  }
  assert.equal(readdirSync(dir).length, files.length + 3);
});
