#!/usr/bin/env node
// Scans the repo for YouTube video IDs and reports which are broken.
// Verifies via YouTube's oEmbed endpoint (200 = working, 401 = embedding
// disabled, 404 = removed/private). Run locally or in CI from a host that
// has network egress to youtube.com (the agent sandbox does not).
//
// Usage:
//   node scripts/verify-youtube-ids.cjs            # scan and report (informational, exit 0)
//   node scripts/verify-youtube-ids.cjs --json out.json  # also write JSON
//   node scripts/verify-youtube-ids.cjs --create-issues  # open one GitHub issue per broken video
//   node scripts/verify-youtube-ids.cjs --strict [--base <ref>]  # PRE-MERGE GATE
//   node scripts/verify-youtube-ids.cjs --list-changed [--base <ref>]  # debug: print changed IDs + titles
//   node scripts/verify-youtube-ids.cjs --titles   # whole-repo label-vs-YouTube-title audit (exit 0)
//
// --create-issues requires GITHUB_TOKEN and GITHUB_REPOSITORY (set by Actions).
// Issues are tagged with `broken-video` and an id-specific marker so the script
// is idempotent: re-runs do not create duplicates, and issues for IDs that
// became OK again are closed automatically.
//
// --strict is the pre-merge gate (issue #984). It looks ONLY at YouTube IDs added
// or changed vs the base ref (default: $GITHUB_BASE_REF, else origin/main), verifies
// just those, and exits NON-ZERO if any is a hard-dead `not_found` (oEmbed 404) —
// the failure mode that fabricated/removed IDs produce. Embedding-disabled (401) and
// un-verifiable (network) IDs are warned but never block, to keep the gate from flaking.
// It does NOT open issues. Requires full git history on the base ref (fetch-depth: 0).
//
// --strict also runs an IDENTITY check (issue #11803): oEmbed 200 only proves the id
// exists, not that it is the video our label says it is. For each changed id the gate
// prints file:line, our nearby `title`, YouTube's title and the channel, and fails when
// YouTube's title + channel share NO token (length >= 4, generic words dropped) with
// our label or, for albumArticles/<slug>.js and licks/<slug>.js, the drummer slug.
//
// !! A GREEN IDENTITY CHECK IS NOT PROOF THE LABEL IS RIGHT. The rule is deliberately
// !! loose: it only catches ZERO-overlap cases (an astronaut video labelled as a drum
// !! demo). It does NOT catch right-band-wrong-song, wrong-drummer-same-band, wrong
// !! year, or covers labelled as the original. Read the printed titles yourself.
// It also only looks at ids on added/changed lines: editing just the label of an
// existing id is not re-checked (use --titles for that).
//
// Genuine cases where the uploader's title is unhelpful go in
// scripts/youtube-title-allowlist.json as { "<id>": "<reason>" }.
// Network failures / non-200 never block the identity check.

const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');

const REPO_ROOT = path.resolve(__dirname, '..');
const CONCURRENCY = 8;
const REQUEST_TIMEOUT_MS = 10000;
const PER_ID_RETRIES = 1;

const SCAN_DIRS = [
  'packages/frontend/data',
  'packages/frontend/components',
  'api',
  'packages/backend/src',
];
const EXTRA_FILES = [
  'packages/frontend/App.js',
];

const ID_PATTERNS = [
  /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/g,
  /youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})/g,
  /youtu\.be\/([A-Za-z0-9_-]{11})/g,
  // Optional closing quote covers JSON-style keys ("youtubeId": "…") used by
  // albumArticles/ and licks/ — unquoted-only matching skipped those files.
  /\b(?:youtubeId|videoId|youtube|video)['"]?\s*:\s*['"]([A-Za-z0-9_-]{11})['"]/g,
];

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(js|jsx|cjs|mjs|ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function collectFiles() {
  const files = new Set();
  for (const d of SCAN_DIRS) walk(path.join(REPO_ROOT, d)).forEach(f => files.add(f));
  for (const f of EXTRA_FILES) {
    const p = path.join(REPO_ROOT, f);
    if (fs.existsSync(p)) files.add(p);
  }
  return [...files];
}

function extractIds(files) {
  const idToLocations = new Map();
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    const lines = text.split('\n');
    for (const pattern of ID_PATTERNS) {
      pattern.lastIndex = 0;
      let m;
      while ((m = pattern.exec(text)) !== null) {
        const id = m[1];
        const offset = m.index;
        const line = text.slice(0, offset).split('\n').length;
        const rel = path.relative(REPO_ROOT, file);
        if (!idToLocations.has(id)) idToLocations.set(id, []);
        idToLocations.get(id).push({ file: rel, line, snippet: lines[line - 1].trim().slice(0, 120) });
      }
    }
  }
  return idToLocations;
}

function fetchStatus(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: REQUEST_TIMEOUT_MS, headers: { 'User-Agent': 'metalforge-youtube-verifier/1.0' } }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        resolve({ status: res.statusCode });
        return;
      }
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { body += c; });
      res.on('end', () => resolve({ status: 200, body }));
      res.on('error', () => resolve({ status: 200, body: '' }));
    });
    req.on('error', (err) => resolve({ status: 0, error: err.code || err.message }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, error: 'TIMEOUT' }); });
  });
}

async function checkId(id) {
  const oembed = `https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D${id}&format=json`;
  let last;
  for (let attempt = 0; attempt <= PER_ID_RETRIES; attempt++) {
    last = await fetchStatus(oembed);
    if (last.status !== 0) break;
    await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
  }
  if (last.status === 200) {
    // Keep what the video actually is; null when the body is unreadable (the
    // identity check then skips rather than blocks).
    let title = null;
    let author = null;
    try {
      const json = JSON.parse(last.body);
      if (typeof json.title === 'string') title = json.title;
      if (typeof json.author_name === 'string') author = json.author_name;
    } catch (e) { /* leave null */ }
    return { id, state: 'ok', title, author };
  }
  if (last.status === 401) return { id, state: 'broken', reason: 'embedding_disabled' };
  if (last.status === 404) return { id, state: 'broken', reason: 'not_found' };
  if (last.status === 0) return { id, state: 'unknown', reason: `network:${last.error}` };
  return { id, state: 'unknown', reason: `http:${last.status}` };
}

async function runWithConcurrency(items, worker, concurrency) {
  const results = [];
  let cursor = 0;
  const total = items.length;
  let done = 0;
  async function next() {
    while (cursor < total) {
      const i = cursor++;
      const r = await worker(items[i], i);
      results[i] = r;
      done++;
      if (done % 25 === 0 || done === total) {
        process.stderr.write(`  checked ${done}/${total}\n`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
  return results;
}

function formatReport(idToLocations, results) {
  const byState = { ok: [], broken: [], unknown: [] };
  for (const r of results) byState[r.state].push(r);

  const lines = [];
  lines.push(`# YouTube Video Verification Report`);
  lines.push('');
  lines.push(`- Unique IDs scanned: **${results.length}**`);
  lines.push(`- Working: **${byState.ok.length}**`);
  lines.push(`- Broken: **${byState.broken.length}**`);
  lines.push(`- Unknown (network errors): **${byState.unknown.length}**`);
  lines.push('');

  if (byState.broken.length > 0) {
    lines.push(`## Broken videos (${byState.broken.length})`);
    lines.push('');
    for (const r of byState.broken) {
      const locs = idToLocations.get(r.id) || [];
      lines.push(`### \`${r.id}\` — ${r.reason}`);
      lines.push(`https://www.youtube.com/watch?v=${r.id}`);
      lines.push('');
      for (const l of locs) {
        lines.push(`- \`${l.file}:${l.line}\` — ${'`'}${l.snippet}${'`'}`);
      }
      lines.push('');
    }
  }

  if (byState.unknown.length > 0) {
    lines.push(`## Unknown (could not verify) (${byState.unknown.length})`);
    lines.push('');
    for (const r of byState.unknown.slice(0, 20)) {
      lines.push(`- \`${r.id}\` — ${r.reason}`);
    }
    if (byState.unknown.length > 20) lines.push(`- ... and ${byState.unknown.length - 20} more`);
    lines.push('');
  }

  return { markdown: lines.join('\n'), byState };
}

function ghRequest(method, path, body) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY;
  if (!token || !repo) throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY must be set');
  const data = body ? JSON.stringify(body) : null;
  const opts = {
    method,
    hostname: 'api.github.com',
    path: path.replace('{repo}', repo),
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'metalforge-youtube-verifier/1.0',
    },
  };
  if (data) {
    opts.headers['Content-Type'] = 'application/json';
    opts.headers['Content-Length'] = Buffer.byteLength(data);
  }
  return new Promise((resolve, reject) => {
    const req = https.request(opts, (res) => {
      let chunks = '';
      res.on('data', (c) => chunks += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(chunks ? JSON.parse(chunks) : null);
        } else {
          reject(new Error(`GitHub API ${method} ${path} → ${res.statusCode}: ${chunks.slice(0, 300)}`));
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

function markerFor(id) { return `<!-- broken-video-id:${id} -->`; }
const UMBRELLA_MARKER = '<!-- broken-video-umbrella -->';

async function ensureLabel(name, color, description) {
  try {
    await ghRequest('POST', '/repos/{repo}/labels', { name, color, description });
  } catch (e) {
    // 422 = already exists, that's fine
    if (!String(e.message).includes('422')) throw e;
  }
}

async function findUmbrellaIssue() {
  const repo = process.env.GITHUB_REPOSITORY;
  const q = encodeURIComponent(`repo:${repo} is:issue is:open label:broken-video "${UMBRELLA_MARKER}" in:body`);
  const res = await ghRequest('GET', `/search/issues?q=${q}`);
  return res.items && res.items.length > 0 ? res.items[0] : null;
}

function buildUmbrellaBody(brokenList, idToLocations) {
  const lines = [];
  lines.push(UMBRELLA_MARKER);
  lines.push('');
  lines.push(`**${brokenList.length} YouTube videos** are broken (oEmbed 401/404). Verified by \`.github/workflows/verify-youtube.yml\`.`);
  lines.push('');
  lines.push(`This is an **umbrella issue** — a single PR removing all listed IDs closes it. The verifier re-opens / re-uses this issue on the next run.`);
  lines.push('');
  lines.push(`## Broken IDs`);
  lines.push('');
  lines.push(`| ID | Reason | Locations | Watch URL |`);
  lines.push(`|---|---|---|---|`);
  for (const r of brokenList) {
    const locs = idToLocations.get(r.id) || [];
    const locStr = locs.map(l => `\`${l.file}:${l.line}\``).join('<br>') || '_unknown_';
    const reason = r.reason === 'embedding_disabled' ? 'embedding disabled (401)'
                : r.reason === 'not_found' ? 'not found (404)'
                : r.reason;
    lines.push(`| \`${r.id}\` | ${reason} | ${locStr} | [▶](https://www.youtube.com/watch?v=${r.id}) |`);
  }
  lines.push('');
  lines.push(`## How to fix`);
  lines.push('');
  lines.push(`Same pattern as PR #911 and #944:`);
  lines.push(`1. For each ID in the table, remove the matching \`{ youtubeId: '<id>', ... }\` line in the listed file.`);
  lines.push(`2. \`node --check\` the touched files.`);
  lines.push(`3. Empty \`videos: []\` arrays render-guard themselves — no further work needed.`);
  lines.push(`4. Open one PR with \`Closes #<this-issue>\`.`);
  lines.push('');
  lines.push(`When all IDs in this list start working again, this issue closes automatically.`);
  return lines.join('\n');
}

async function closeStaleIndividualIssues(brokenIds) {
  // Back-compat: close any per-ID broken-video issues created by older script versions.
  // (We no longer create those — only the umbrella.)
  const repo = process.env.GITHUB_REPOSITORY;
  let closed = 0;
  try {
    const q = encodeURIComponent(`repo:${repo} is:issue is:open label:broken-video`);
    const res = await ghRequest('GET', `/search/issues?q=${q}&per_page=100`);
    for (const issue of (res.items || [])) {
      const idMatch = (issue.body || '').match(/<!-- broken-video-id:([A-Za-z0-9_-]{11}) -->/);
      if (!idMatch) continue;
      const id = idMatch[1];
      // Close if the ID is no longer broken (works for old scheme).
      if (!brokenIds.has(id)) {
        await ghRequest('PATCH', `/repos/{repo}/issues/${issue.number}`, {
          state: 'closed',
          state_reason: 'completed',
        });
        await ghRequest('POST', `/repos/{repo}/issues/${issue.number}/comments`, {
          body: `Closing automatically — \`${id}\` is no longer flagged as broken by \`verify-youtube\`.`,
        });
        closed++;
      }
    }
  } catch (e) {
    process.stderr.write(`  close-sweep (individual) failed: ${e.message}\n`);
  }
  return closed;
}

async function syncIssues(idToLocations, results) {
  await ensureLabel('broken-video', 'd73a4a', 'Broken YouTube video reference detected by verify-youtube workflow');
  await ensureLabel('ai-fix', '7057ff', 'Issues Ralph can implement automatically');

  const brokenList = results.filter(r => r.state === 'broken')
    .sort((a, b) => a.id.localeCompare(b.id));
  const brokenIds = new Set(brokenList.map(r => r.id));

  // Sweep legacy per-ID issues regardless of the umbrella outcome.
  const closedIndividual = await closeStaleIndividualIssues(brokenIds);

  const existing = await findUmbrellaIssue();

  if (brokenList.length === 0) {
    if (existing) {
      try {
        await ghRequest('PATCH', `/repos/{repo}/issues/${existing.number}`, {
          state: 'closed',
          state_reason: 'completed',
        });
        await ghRequest('POST', `/repos/{repo}/issues/${existing.number}/comments`, {
          body: `Closing automatically — all previously broken YouTube videos are working again.`,
        });
        process.stderr.write(`Umbrella issue #${existing.number} closed (0 broken)\n`);
      } catch (e) {
        process.stderr.write(`  failed to close umbrella: ${e.message}\n`);
      }
    } else {
      process.stderr.write('No broken videos, no existing umbrella — nothing to do.\n');
    }
    process.stderr.write(`Issues: legacy_closed=${closedIndividual}\n`);
    return { opened: 0, updated: 0, skipped: 0, closed: closedIndividual };
  }

  const body = buildUmbrellaBody(brokenList, idToLocations);
  const title = `${brokenList.length} broken YouTube videos detected`;

  let opened = 0, updated = 0, skipped = 0;
  try {
    if (existing) {
      if (existing.body !== body || existing.title !== title) {
        await ghRequest('PATCH', `/repos/{repo}/issues/${existing.number}`, { title, body });
        updated++;
        process.stderr.write(`Umbrella issue #${existing.number} updated (${brokenList.length} broken)\n`);
      } else {
        skipped++;
        process.stderr.write(`Umbrella issue #${existing.number} unchanged (${brokenList.length} broken)\n`);
      }
    } else {
      const created = await ghRequest('POST', `/repos/{repo}/issues`, {
        title,
        body,
        labels: ['broken-video', 'ai-fix'],
      });
      opened++;
      process.stderr.write(`Umbrella issue #${created.number} created (${brokenList.length} broken)\n`);
    }
  } catch (e) {
    process.stderr.write(`  failed to sync umbrella: ${e.message}\n`);
  }

  process.stderr.write(`Issues: opened=${opened} updated=${updated} skipped=${skipped} legacy_closed=${closedIndividual}\n`);
  return { opened, updated, skipped, closed: closedIndividual };
}

// ---------------------------------------------------------------------------
// Identity check (issue #11803): does YouTube's title look like our label?
// Loose by design — see the header. Zero token overlap is the only failure.
// ---------------------------------------------------------------------------

const ALLOWLIST_PATH = path.join(__dirname, 'youtube-title-allowlist.json');
const IDENTITY_FAIL_HINT = "the id exists but YouTube's title does not match the label; "
  + 'fix the label, remove the entry, or add the id to the allowlist with a reason';
const LABEL_WINDOW = 3;
const MIN_TOKEN_LENGTH = 4;

// Words that appear in almost every drum video title and so identify nothing.
const GENERIC_WORDS = new Set([
  'drum', 'drums', 'drummer', 'drumming', 'drumcam', 'live', 'official', 'video',
  'cam', 'playthrough', 'solo', 'performance', 'lesson', 'cover', 'audio', 'music',
  'with', 'from', 'feat',
]);

// Lowercase, fold diacritics (Ågren → agren, Motörhead → motorhead), turn
// punctuation into spaces.
function normalizeText(s) {
  return String(s == null ? '' : s)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ß/g, 'ss').replace(/đ/g, 'd').replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function tokensOf(s, dropGeneric) {
  return [...new Set(normalizeText(s).split(' '))]
    .filter(t => t.length >= MIN_TOKEN_LENGTH && !(dropGeneric && GENERIC_WORDS.has(t)));
}

// Drummer slug for per-drummer modules only; null for root records and barrels.
function drummerSlugForFile(file) {
  const m = String(file || '').replace(/\\/g, '/').match(/(?:^|\/)(?:albumArticles|licks)\/([^/]+)\.js$/);
  if (!m || m[1] === 'index' || m[1] === 'various') return null;
  return m[1];
}

// Pure comparison. Returns { status: 'match' | 'mismatch' | 'allowlisted' | 'skipped', ... }.
// 'skipped' = nothing to compare (no YouTube title fetched, or neither a label
// nor a slug on our side); callers warn and never block on it.
function compareTitle({ id, label, file, youtubeTitle, channel, allowlist }) {
  if (allowlist && id && Object.prototype.hasOwnProperty.call(allowlist, id)) {
    return { status: 'allowlisted', reason: String(allowlist[id]) };
  }
  if (!youtubeTitle && !channel) return { status: 'skipped', reason: 'no YouTube title available' };
  const slug = drummerSlugForFile(file);
  const tokens = [...new Set([...tokensOf(label, true), ...(slug ? tokensOf(slug, false) : [])])];
  if (tokens.length === 0) return { status: 'skipped', reason: 'no label or drummer slug to compare' };
  const haystack = `${normalizeText(youtubeTitle)} ${normalizeText(channel)}`;
  const matched = tokens.filter(t => haystack.includes(t));
  return matched.length > 0
    ? { status: 'match', matched, tokens }
    : { status: 'mismatch', matched, tokens };
}

function loadAllowlist(file = ALLOWLIST_PATH) {
  if (!fs.existsSync(file)) return {};
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`${path.basename(file)} must be a JSON object of { "<id>": "<reason>" }`);
  }
  return parsed;
}

const TITLE_RE = /(?:^|[\s{,])["']?title["']?\s*:\s*(["'`])((?:\\.|(?!\1).)*)\1/;

function titleIn(text) {
  const m = TITLE_RE.exec(text);
  return m ? m[2].replace(/\\(.)/g, '$1') : null;
}

function braceDelta(line) {
  return (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
}

// Our `title` for the id on 1-based `lineNo` of `lines`: same object, within
// ±LABEL_WINDOW lines. Returns null when there is none.
function findLabel(lines, lineNo, id) {
  const idx = lineNo - 1;
  const here = lines[idx];
  if (here == null) return null;

  // Single-line record: restrict to the { … } that encloses the id.
  const at = id ? here.indexOf(id) : -1;
  if (at >= 0) {
    const open = here.lastIndexOf('{', at);
    const close = here.indexOf('}', at);
    if (open >= 0 && close >= 0) return titleIn(here.slice(open, close + 1));
  }
  const same = titleIn(here);
  if (same != null) return same;

  // Multi-line record: walk outward, stopping at the object's own braces.
  let up = braceDelta(here) <= 0;    // id line doesn't itself open the object
  let down = braceDelta(here) >= 0;  // …or close it
  for (let d = 1; d <= LABEL_WINDOW && (up || down); d++) {
    if (up) {
      const l = lines[idx - d];
      if (l == null || braceDelta(l) < 0) up = false;            // previous sibling
      else {
        const t = titleIn(l);
        if (t != null) return t;
        if (braceDelta(l) > 0) up = false;                         // our opening line
      }
    }
    if (down) {
      const l = lines[idx + d];
      if (l == null || braceDelta(l) > 0) down = false;          // nested child
      else {
        const t = titleIn(l);
        if (t != null) return t;
        if (braceDelta(l) < 0) down = false;                       // our closing line
      }
    }
  }
  return null;
}

// One entry per (id, location): our label next to what YouTube says it is.
function identityRows(idToLocations, results, allowlist) {
  const fileLines = new Map();
  const linesFor = (file) => {
    if (!fileLines.has(file)) {
      let lines = [];
      try { lines = fs.readFileSync(path.join(REPO_ROOT, file), 'utf8').split('\n'); } catch (e) { /* deleted */ }
      fileLines.set(file, lines);
    }
    return fileLines.get(file);
  };
  const rows = [];
  for (const r of results) {
    for (const loc of (idToLocations.get(r.id) || [])) {
      const label = loc.line ? findLabel(linesFor(loc.file), loc.line, r.id) : null;
      const verdict = r.state === 'ok'
        ? compareTitle({ id: r.id, label, file: loc.file, youtubeTitle: r.title, channel: r.author, allowlist })
        : { status: 'skipped', reason: r.reason };
      rows.push({ id: r.id, file: loc.file, line: loc.line, label, youtubeTitle: r.title || null, channel: r.author || null, verdict });
    }
  }
  return rows;
}

function formatRow(row) {
  const q = (v) => (v == null ? '(none)' : JSON.stringify(v));
  const yt = row.verdict.status === 'skipped' && row.youtubeTitle == null
    ? `(not fetched: ${row.verdict.reason})` : q(row.youtubeTitle);
  return `${row.file}:${row.line || '?'}  ${row.id}  label=${q(row.label)}  youtube=${yt}  channel=${q(row.channel)}`;
}

function formatMismatch(row) {
  return [
    `  • ${row.id}  ${row.file}:${row.line || '?'}  https://www.youtube.com/watch?v=${row.id}`,
    `      our label:     ${row.label == null ? '(none)' : row.label}`,
    `      YouTube title: ${row.youtubeTitle == null ? '(none)' : row.youtubeTitle}`,
    `      channel:       ${row.channel == null ? '(none)' : row.channel}`,
  ];
}

// --titles: the same comparison over every id in the repo. Audit only, exit 0.
async function runTitles() {
  const allowlist = loadAllowlist();
  const idToLocations = extractIds(collectFiles());
  const ids = [...idToLocations.keys()];
  process.stderr.write(`Title audit — ${ids.length} unique YouTube IDs (concurrency=${CONCURRENCY})\n`);
  const results = await runWithConcurrency(ids, checkId, CONCURRENCY);
  const rows = identityRows(idToLocations, results, allowlist);
  const count = (s) => rows.filter(r => r.verdict.status === s).length;
  const mismatches = rows.filter(r => r.verdict.status === 'mismatch');

  const out = [];
  out.push(`YouTube title audit: ${rows.length} reference(s) to ${ids.length} id(s) — `
    + `${count('match')} match, ${mismatches.length} mismatch, ${count('allowlisted')} allowlisted, ${count('skipped')} not compared.`);
  if (mismatches.length > 0) {
    out.push('');
    out.push(`Mismatches (${IDENTITY_FAIL_HINT}):`);
    for (const row of mismatches) out.push(...formatMismatch(row));
  }
  out.push('');
  out.push('Note: a match only means at least one token overlaps; it does not prove the label is right.');
  process.stdout.write(out.join('\n') + '\n');
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Strict pre-merge gate (issue #984)
// ---------------------------------------------------------------------------

// Extract YouTube IDs that appear on ADDED lines in the diff of HEAD vs baseRef.
// Returns Map<id, [{ file, line, snippet }]> (line = line number in the new file).
// Only the scanned source dirs/files count.
function changedIds(baseRef) {
  const paths = [...SCAN_DIRS, ...EXTRA_FILES];
  // Three-dot (merge-base) is what this branch *introduced*; fall back to
  // two-dot, then a plain ref, so it works under shallow or detached checkouts.
  const ranges = [`${baseRef}...HEAD`, `${baseRef}..HEAD`, `${baseRef}`];
  let diff;
  let lastErr;
  for (const range of ranges) {
    try {
      diff = execSync(
        `git diff --unified=0 ${range} -- ${paths.map(p => JSON.stringify(p)).join(' ')}`,
        { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }
      );
      break;
    } catch (e) {
      lastErr = e;
    }
  }
  if (diff === undefined) {
    throw new Error(`git diff failed against base '${baseRef}': ${lastErr && lastErr.message}`);
  }

  const idToLoc = new Map();
  let currentFile = null;
  let newLine = 0;
  let inHunk = false;
  for (const raw of diff.split('\n')) {
    if (!inHunk && raw.startsWith('+++ ')) {
      const m = raw.match(/^\+\+\+ b\/(.+)$/);
      currentFile = m ? m[1] : null;
      continue;
    }
    if (raw.startsWith('diff --git ')) { inHunk = false; continue; }
    const hunk = raw.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (hunk) { newLine = parseInt(hunk[1], 10); inHunk = true; continue; }
    if (inHunk && raw.startsWith('+')) {
      const line = newLine++;
      const added = raw.slice(1);
      for (const pattern of ID_PATTERNS) {
        pattern.lastIndex = 0;
        let m;
        while ((m = pattern.exec(added)) !== null) {
          const id = m[1];
          if (!idToLoc.has(id)) idToLoc.set(id, []);
          idToLoc.get(id).push({ file: currentFile || '(changed)', line, snippet: added.trim().slice(0, 120) });
        }
      }
    }
  }
  return idToLoc;
}

async function runStrict(baseRef, listOnly) {
  process.stderr.write(`${listOnly ? 'Listing' : 'Strict gate —'} YouTube IDs added vs '${baseRef}'\n`);
  let changed;
  try {
    changed = changedIds(baseRef);
  } catch (e) {
    process.stderr.write(`ERROR: ${e.message}\n`);
    process.stderr.write('Ensure the base ref is fetched (actions/checkout fetch-depth: 0).\n');
    process.exit(2);
  }

  const ids = [...changed.keys()];
  if (ids.length === 0) {
    process.stdout.write('YouTube gate: no new or changed YouTube IDs in this diff. ✅\n');
    process.exit(0);
  }
  process.stderr.write(`  ${ids.length} new/changed ID(s): ${ids.join(', ')}\n`);

  let allowlist;
  try {
    allowlist = loadAllowlist();
  } catch (e) {
    process.stderr.write(`ERROR: ${e.message}\n`);
    process.exit(2);
  }

  const results = await runWithConcurrency(ids, checkId, CONCURRENCY);
  const rows = identityRows(changed, results, allowlist);
  process.stdout.write('Changed YouTube IDs (file:line, id, our label, YouTube title, channel):\n');
  for (const row of rows) process.stdout.write(`  ${formatRow(row)}\n`);

  if (listOnly) process.exit(0);

  const dead = results.filter(r => r.state === 'broken' && r.reason === 'not_found');
  const embedDisabled = results.filter(r => r.state === 'broken' && r.reason === 'embedding_disabled');
  const unknown = results.filter(r => r.state === 'unknown');

  for (const r of embedDisabled) {
    const where = (changed.get(r.id) || []).map(l => l.file).join(', ');
    process.stderr.write(`  ⚠️  ${r.id} — embedding disabled (401); not blocking. ${where}\n`);
  }
  for (const r of unknown) {
    process.stderr.write(`  ⚠️  ${r.id} — could not verify (${r.reason}); not blocking.\n`);
  }

  if (dead.length > 0) {
    const lines = [];
    lines.push(`❌ YouTube gate FAILED — ${dead.length} dead video ID(s) introduced by this change:`);
    for (const r of dead) {
      lines.push(`  • ${r.id}  (not found / oEmbed 404)  https://www.youtube.com/watch?v=${r.id}`);
      for (const l of (changed.get(r.id) || [])) lines.push(`      ${l.file}: ${l.snippet}`);
    }
    lines.push('');
    lines.push('Remove or replace these IDs with verified, embeddable videos before merging.');
    process.stdout.write(lines.join('\n') + '\n');
  }

  for (const row of rows) {
    if (row.verdict.status === 'allowlisted') {
      process.stderr.write(`  ℹ️  ${row.id} — title check allowlisted: ${row.verdict.reason}\n`);
    } else if (row.verdict.status === 'skipped' && row.youtubeTitle != null) {
      process.stderr.write(`  ⚠️  ${row.id} — title not compared (${row.verdict.reason}); not blocking. ${row.file}:${row.line || '?'}\n`);
    }
  }
  const mismatches = rows.filter(r => r.verdict.status === 'mismatch');
  if (mismatches.length > 0) {
    const lines = [];
    lines.push(`❌ YouTube gate FAILED — ${mismatches.length} reference(s) where ${IDENTITY_FAIL_HINT}:`);
    for (const row of mismatches) lines.push(...formatMismatch(row));
    lines.push('');
    lines.push('Allowlist: scripts/youtube-title-allowlist.json  { "<id>": "<reason>" }');
    process.stdout.write(lines.join('\n') + '\n');
  }

  if (dead.length > 0 || mismatches.length > 0) process.exit(1);

  process.stdout.write(`YouTube gate: all ${ids.length} new/changed ID(s) exist and share at least one token with their label `
    + '(loose check — not proof the label is right). ✅\n');
  process.exit(0);
}

module.exports = { compareTitle, normalizeText, drummerSlugForFile, findLabel, loadAllowlist, GENERIC_WORDS };

if (require.main === module) (async () => {
  const args = process.argv.slice(2);
  const jsonIdx = args.indexOf('--json');
  const jsonOut = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
  const createIssues = args.includes('--create-issues');
  const baseIdx = args.indexOf('--base');
  const baseRef = baseIdx >= 0 ? args[baseIdx + 1]
    : (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main');

  if (args.includes('--strict') || args.includes('--list-changed')) {
    await runStrict(baseRef, args.includes('--list-changed'));
    return;
  }
  if (args.includes('--titles')) {
    await runTitles();
    return;
  }

  process.stderr.write('Scanning files...\n');
  const files = collectFiles();
  process.stderr.write(`  ${files.length} source files\n`);

  const idToLocations = extractIds(files);
  const ids = [...idToLocations.keys()];
  process.stderr.write(`  ${ids.length} unique YouTube IDs\n`);
  process.stderr.write(`Verifying via oEmbed (concurrency=${CONCURRENCY})...\n`);

  const results = await runWithConcurrency(ids, checkId, CONCURRENCY);
  const { markdown, byState } = formatReport(idToLocations, results);

  process.stdout.write(markdown + '\n');

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\n');
  }
  if (jsonOut) {
    const payload = {
      scannedAt: new Date().toISOString(),
      totals: { scanned: results.length, ok: byState.ok.length, broken: byState.broken.length, unknown: byState.unknown.length },
      broken: byState.broken.map(r => ({ id: r.id, reason: r.reason, locations: idToLocations.get(r.id) || [] })),
      unknown: byState.unknown.map(r => ({ id: r.id, reason: r.reason })),
    };
    fs.writeFileSync(jsonOut, JSON.stringify(payload, null, 2));
    process.stderr.write(`Wrote ${jsonOut}\n`);
  }

  if (createIssues) {
    process.stderr.write('Syncing GitHub issues...\n');
    await syncIssues(idToLocations, results);
  }

  // Always exit 0 — this is informational, not a gate.
  process.exit(0);
})();
