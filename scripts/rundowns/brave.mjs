// An operator selects one video in Brave and exports its timed transcript.
// No browser session, cookies, page scraping or YouTube credentials on the runner.
import { gzipSync, gunzipSync } from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { check, matches, metadata, validId, validateTranscript } from './sources.mjs';

const lanes = ['drums', 'guitar'];
const ttl = 24 * 3600000;
const maxBytes = 47000;

export function parseExport(text, id) {
  check(validId(id) && typeof text === 'string' && Buffer.byteLength(text) < 500000);
  const lines = text
    .replace(/^\uFEFF/, '')
    .trim()
    .split(/\r?\n/);
  check(
    lines.length <= 6005 &&
      lines[0] === 'YouTube transcript' &&
      lines[1] === 'Video ID: ' + id &&
      /^Language: [a-zA-Z-]{2,30}$/.test(lines[2]) &&
      /^Captions: [a-zA-Z -]{1,40}$/.test(lines[3]) &&
      !lines[4]
  );
  const cues = [];
  for (const line of lines.slice(5)) {
    const m = /^\[(?:(\d{1,2}):)?(\d{1,2}):([0-5]\d)\] (.+)$/.exec(line);
    check(m && Number(m[2]) < 60);
    const at = Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    const last = cues.at(-1);
    check(!last || at >= last[0]);
    if (last && last[0] === at) {
      last[2] += ' ' + m[4];
    } else {
      // Only start times are exported. Avoid attributing a silence to the previous cue.
      if (last) last[1] = Math.min(at, last[0] + 15);
      cues.push([at, at + 2, m[4]]);
    }
  }
  check(cues.length && cues[0][0] <= 90);
  return validateTranscript({ duration: cues.at(-1)[1], cues }, 'captions');
}

export function packExport(lane, slug, id, text, now = Date.now()) {
  check(lanes.includes(lane) && /^[a-z0-9-]{2,90}$/.test(slug));
  parseExport(text, id);
  const packed = gzipSync(JSON.stringify({ version: 1, lane, slug, id, text, now })).toString('base64');
  check(packed.length <= maxBytes);
  return packed;
}

export function unpackExport(packed, lane, now = Date.now()) {
  try {
    check(lanes.includes(lane) && typeof packed === 'string' && packed.length <= maxBytes);
    const data = JSON.parse(gunzipSync(Buffer.from(packed, 'base64'), { maxOutputLength: 750000 }));
    check(
      data.version === 1 &&
        data.lane === lane &&
        Number.isSafeInteger(data.now) &&
        data.now <= now + 300000 &&
        now - data.now < ttl &&
        typeof data.slug === 'string' &&
        /^[a-z0-9-]{2,90}$/.test(data.slug)
    );
    return { id: data.id, slug: data.slug, transcript: parseExport(data.text, data.id) };
  } catch {
    throw Error('Missing, expired or invalid Brave transcript');
  }
}

// Never echo the packet. Bind the destination and refuse to overwrite another transfer.
async function stage([command, lane, slug, id, path]) {
  check(['--check', '--stage'].includes(command) && lanes.includes(lane) && statSync(path).size < 500000);
  const packet = packExport(lane, slug, id, readFileSync(path, 'utf8'));
  const { transcript } = unpackExport(packet, lane);
  // The editor imports this parser, so the standalone CLI reads the catalog directly.
  const people =
    lane === 'drums'
      ? Object.values((await import('../../packages/frontend/data/drummerEvolution.js')).DRUMMER_EVOLUTION)
      : (await import('../../lib/guitar/catalog.js')).guitarists;
  check(matches(await metadata(id), people).some(p => p.slug === slug));
  console.log('Validated', lane, slug, id, transcript.cues.length, 'timestamps.');
  if (command === '--check') return;
  const name = 'METALFORGE_RUNDOWN_' + lane.toUpperCase();
  const repo = 'ricardoparro/MetalDrummerGear';
  const list = spawnSync('gh', ['secret', 'list', '--repo', repo, '--json', 'name'], { encoding: 'utf8' });
  check(list.status === 0 && !JSON.parse(list.stdout).some(s => s.name === name));
  const result = spawnSync('gh', ['secret', 'set', name, '--repo', repo], {
    input: packet,
    stdio: ['pipe', 'ignore', 'ignore'],
  });
  check(result.status === 0);
  console.log('Staged', name, 'for the next review. Clear this temporary secret after processing.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await stage(process.argv.slice(2));
  } catch {
    console.error('Brave import failed. Check identity, export format, size, repository access and occupied slots.');
    process.exitCode = 1;
  }
}
