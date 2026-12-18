import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

// Pure comparison only — requiring the script must not hit the network.
const require = createRequire(import.meta.url);
const { compareTitle, normalizeText, drummerSlugForFile, findLabel, loadAllowlist } =
  require('../scripts/verify-youtube-ids.cjs');

const ROOT = 'api/drummers/index.js';

test('zero token overlap is a mismatch', () => {
  const r = compareTitle({
    id: 'kOIj7AgonHM',
    label: 'Mikkey Dee - Drum Interview & Demo',
    file: ROOT,
    youtubeTitle: 'Astronaut Tips: How to Wash Your Hair in Space',
    channel: 'VideoFromSpace',
    allowlist: {},
  });
  assert.equal(r.status, 'mismatch');
  assert.deepEqual(r.matched, []);
});

test('root record matches on a non-generic label token', () => {
  const r = compareTitle({
    id: 'aaaaaaaaaaa',
    label: 'Full Set Live Drum Cam (2016)',
    file: ROOT,
    youtubeTitle: 'Converge Ben Koller Drum Cam Live 2016 Full Set',
    channel: '',
    allowlist: {},
  });
  assert.equal(r.status, 'match');
  // generic words must not be what carried the match
  for (const t of r.matched) assert.ok(!['live', 'drum', 'cam'].includes(t));
});

test('generic words alone never produce a match', () => {
  const r = compareTitle({
    id: 'aaaaaaaaaaa',
    label: 'Test Drum Cam',
    file: ROOT,
    youtubeTitle: 'Some Other Band - Live Drum Cam Official Video',
    channel: 'Drum Lessons',
  });
  assert.equal(r.status, 'mismatch');
});

test('per-drummer file matches through the slug with diacritic folding', () => {
  const input = {
    id: 'aaaaaaaaaaa',
    label: 'Drum Improv Session',
    youtubeTitle: 'Morgan Ågren drumimpro. 16/03/11',
    channel: '',
    allowlist: {},
  };
  for (const file of ['packages/frontend/data/licks/morgan-agren.js', 'packages/frontend/data/albumArticles/morgan-agren.js']) {
    const r = compareTitle({ ...input, file });
    assert.equal(r.status, 'match');
    assert.ok(r.matched.includes('morgan') && r.matched.includes('agren'));
  }
  // the same label in a root record has no slug to lean on
  assert.equal(compareTitle({ ...input, file: ROOT }).status, 'mismatch');
});

test('channel name counts as evidence', () => {
  const r = compareTitle({
    id: 'aaaaaaaaaaa', label: 'Meinl Cymbals clinic', file: ROOT,
    youtubeTitle: 'Clip 4', channel: 'MEINL Cymbals',
  });
  assert.equal(r.status, 'match');
});

test('allowlisted id passes regardless of titles', () => {
  const r = compareTitle({
    id: 'kOIj7AgonHM',
    label: 'Mikkey Dee - Drum Interview & Demo',
    file: ROOT,
    youtubeTitle: 'Astronaut Tips: How to Wash Your Hair in Space',
    channel: 'VideoFromSpace',
    allowlist: { kOIj7AgonHM: 'uploader title is unrelated; verified by hand' },
  });
  assert.equal(r.status, 'allowlisted');
  assert.match(r.reason, /verified by hand/);
});

test('nothing to compare is skipped, never a mismatch', () => {
  assert.equal(compareTitle({ id: 'a', label: 'Slayer', file: ROOT, youtubeTitle: null, channel: null }).status, 'skipped');
  assert.equal(compareTitle({ id: 'a', label: null, file: ROOT, youtubeTitle: 'Anything', channel: 'x' }).status, 'skipped');
});

test('helpers: normalisation, slug, label lookup, shipped allowlist', () => {
  assert.equal(normalizeText('Motörhead — Ace of Spades (Official)'), 'motorhead ace of spades official');
  assert.equal(drummerSlugForFile('packages/frontend/data/licks/index.js'), null);
  assert.equal(drummerSlugForFile('packages/frontend/data/albumArticles/various.js'), null);
  assert.equal(drummerSlugForFile(ROOT), null);

  const inline = [
    "      { title: 'First', youtubeId: 'aaaaaaaaaaa', year: 1980 },",
    "      { title: 'Second \\'quoted\\'', youtubeId: 'bbbbbbbbbbb' }",
  ];
  assert.equal(findLabel(inline, 1, 'aaaaaaaaaaa'), 'First');
  assert.equal(findLabel(inline, 2, 'bbbbbbbbbbb'), "Second 'quoted'");

  const multi = [
    '      {',
    '        "youtubeId": "aaaaaaaaaaa",',
    '        "title": "Chapel of Ghouls - Live",',
    '        "description": "x"',
    '      },',
    '      {',
    '        "youtubeId": "bbbbbbbbbbb",',
    '        "description": "no title here"',
    '      },',
    '      {',
    '        "title": "Next record",',
  ];
  assert.equal(findLabel(multi, 2, 'aaaaaaaaaaa'), 'Chapel of Ghouls - Live');
  // must not borrow the title of a neighbouring object
  assert.equal(findLabel(multi, 7, 'bbbbbbbbbbb'), null);

  assert.equal(typeof loadAllowlist(), 'object');
});
