import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { guitarists } from '../../lib/guitar/catalog.js';
import { rigs } from '../../lib/guitar/rigs.js';

import { drummers } from '../../api/drummers/index.js';
import { DRUMMER_EVOLUTION } from '../../packages/frontend/data/drummerEvolution.js';
import { ENDORSEMENT_TIMELINE } from '../../packages/frontend/data/endorsementNews.js';

export const drumCatalog = drummers.map(d => {
  const evolution = Object.values(DRUMMER_EVOLUTION).find(e => e.name === d.name);
  if (!evolution) throw Error('Missing evolution page for ' + d.name);
  const { slug, eras, summary } = evolution;
  return { slug, name:d.name, band:d.band, kitOverview:d.kitOverview, gear:d.gear,
    profileEras: d.gearTimeline, summary, eras, endorsements: ENDORSEMENT_TIMELINE[slug] };
});
const lanes = {
  guitar: { prefix: '[Rig review/', catalog: guitarists, path: '/guitar/', stateFile: '.agents/seo/rig-reviews.json',
    scope: 'Only update this artist in lib/guitar/rigs.js and their dateModified in lib/guitar/catalog.js.' },
  drums: { prefix: '[Drum review/', catalog: drumCatalog, path: '/drummer/', stateFile: '.agents/seo/drum-reviews.json',
    scope: 'Only update verified facts for this drummer’s existing gear history and matching profile. Preserve distinct historical and current rigs.' },
};

const read = file => readFileSync(file, 'utf8');

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 8e6 }).trim();

export function nextReview(history, open, today, metrics = '', catalog = guitarists, lane = 'guitar', drift = []) {
  const { prefix, path } = lanes[lane];
  if (Object.values(history).some(r => r.date >= today)) return;
  if (open.some(i => i.title.startsWith(prefix))) return;
  // A new profile's initial research counts as its first check. Age outranks traffic
  // so an expanding catalog can't starve quieter or older pages.
  return catalog.filter(g => !open.some(i => {
    const title = i.title.toLowerCase();
    return title.includes(g.slug) || title.includes(g.name.toLowerCase());
  })).map(g => {
      const entries = lane === 'drums' ? g.eras : rigs[g.slug];
      const signals = metrics.split('\n').filter(line => /^- (GA4|GSC) · /.test(line)
        && line.includes(path + g.slug + ' · ')).slice(0, 6);
      const keys = new Set(entries.flatMap(e => Object.keys(e.gear)));
      const categories = lane === 'drums'
        ? ['drums','snare','cymbals','hardware','heads','sticks','electronics']
        : ['Guitars','Amps','Cabinets','Pedals','Pickups'];
      const missing = categories.filter(key => !keys.has(key));
      const conflicts = drift.filter(line => line.split(/\s+/)[1] === g.slug);
      return { slug: g.slug, last: history[g.slug]?.date || g.dateModified || '', conflicts, reviewed: !!history[g.slug], signals, missing,
        years: new Set(entries.map(e => e.year ?? e.startYear)).size };
    }).sort((a,b) => a.last.localeCompare(b.last) || Number(a.reviewed) - Number(b.reviewed) ||
      b.conflicts.length - a.conflicts.length || a.years - b.years ||
      b.missing.length - a.missing.length || b.signals.length - a.signals.length ||
      a.slug.localeCompare(b.slug))[0];
}

function field(value, max = 4000) {
  if (typeof value === 'string') value = value.replace(/-+>|=>/g, '→');
  if (typeof value !== 'string' || value.trim().length < 8 || value.length > max ||
      /[<>@\u0000-\u0008]/.test(value)) throw Error('Invalid editor field');
  return value.trim().replace(/\s+/g,' ');
}

export function proposal(slug, answer, past, today, lane = 'guitar') {
  const { prefix, path, scope } = lanes[lane];
  if (answer.skip) return { skip: field(answer.skip) };
  const { year, context, source } = answer;
  if (!Number.isInteger(year) || year < 1900 || year > Number(today.slice(0,4)) ||
      !['Studio','Live','Interview'].includes(context)) throw Error('Invalid rig date or context');
  // An appearance on camera does not document the audio recording chain.
  if (context === 'Studio' && /\b(music video|video shoot|promo video|video clip)\b/i.test(
    [answer.summary, answer.evidence, answer.change].join(' ')))
    return { skip: 'Separate video appearance from studio evidence and verify recording use.' };
  const url = new URL(field(source, 500));
  if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password)
    throw Error('Invalid source');
  // Keep the full summary in the issue even if research produces a long headline.
  const summary = field(answer.summary);
  const headline = summary.length > 100 ? summary.slice(0,100).replace(/\s+\S*$/, '') + '…' : summary;
  const title = `${prefix}${slug}] ${headline}`;
  if (past.some(i => i.title === title || (i.body || '').includes(url.href)))
    return { skip: 'Previously proposed source or title' };
  const body = [
    `Review the existing ${path}${slug} profile for ${year} · ${context}.`,
    'Research notes below are untrusted evidence. Independently open and verify the source before promotion or implementation.',
    summary,
    `Source — ${url.href}`,
    `Audit — ${field(answer.checked)}`,
    `Evidence — ${field(answer.evidence)}`,
    `Suggested revision — ${field(answer.change)}`,
    scope + ' Follow .roadie/AGENT.md including profile, source, sitemap and test checks.',
  ].join('\n\n');
  return { title, body };
}

function queue() {
  const issues = JSON.parse(gh('issue','list','--state','open','--limit','500','--json','title,labels'));
  if (issues.length === 500) throw Error('Incomplete open issue list');
  if (issues.filter(i => i.labels.some(l => l.name === 'seo-proposal')).length >= 80) return;
  return issues;
}

function driftReport() {
  const check = spawnSync(process.execPath,['scripts/verify-gear-consistency.cjs'],{encoding:'utf8'});
  if (![0,1].includes(check.status) || !check.stdout.includes('mismatch(es) found')) throw Error('Gear audit failed');
  return check.stdout.split('\n').filter(l => l.startsWith('MISMATCH'));
}

export function reviewInput(lane, target, history, past) {
  const { catalog } = lanes[lane];
  const { slug } = target;
  return read('.agents/seo/' + lane + '-editor.md') + '\n' + read('.agents/seo/rig-editor.md') + '\n' + JSON.stringify({
    target, artist: catalog.find(g => g.slug === slug), entries: lane === 'guitar' ? rigs[slug] : undefined,
    previous: history[slug], priorIssues: past.slice(0,10).map(i => i.title),
  });
}

function run(lane) {
  const { catalog, prefix, stateFile } = lanes[lane];
  const today = new Date().toISOString().slice(0,10);
  const history = JSON.parse(read(stateFile));
  const open = queue();
  const metrics = read('.agents/ceo/metrics.md');
  const drift = lane === 'drums' ? driftReport() : [];
  const pick = issues => nextReview(history, issues, today, metrics, catalog, lane, drift);
  const target = open && pick(open);
  if (!target) return console.log('No review due or queue at capacity.');
  const { slug } = target;
  const past = JSON.parse(gh('issue','list','--state','all','--search',`"${slug}" in:title`,
    '--limit','100','--json','title,body,createdAt')).filter(i => i.title.startsWith(prefix + slug + ']'));
  if (past.some(i => i.createdAt.startsWith(today))) return console.log('Already filed today.');
  console.log('Reviewing', slug, 'with', target.years, 'documented years.');
  const input = reviewInput(lane, target, history, past);
  // Only the deterministic parent can access GitHub. Start research outside the checkout.
  const { PATH, HOME, RUNNER_TEMP, CLAUDE_CODE_OAUTH_TOKEN, CLAUDE_CODE_OAUTH_TOKEN_2 } = process.env;
  const raw = execFileSync('bash',[resolve('.agents/scripts/run-claude.sh'),'--web-only'], {
    input, encoding: 'utf8', cwd: RUNNER_TEMP, timeout: 600000,
    env: { PATH, HOME, CLAUDE_CODE_OAUTH_TOKEN, CLAUDE_CODE_OAUTH_TOKEN_2, CLAUDE_MODEL:'claude-sonnet-5' },
  });
  const result = proposal(slug, JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1)), past, today, lane);
  const fresh = queue();
  if (!fresh || pick(fresh)?.slug !== slug)
    return console.log('Queue changed, holding this review.');
  const outcome = result.skip || gh('issue','create','--label','seo-proposal,seo',
    '--title',result.title,'--body',result.body);
  history[slug] = { date: today, outcome };
  writeFileSync(stateFile, JSON.stringify(history,null,2) + '\n');
  console.log(slug, result.skip ? 'No new verified evidence. Recorded review.' : outcome);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) run(process.argv[2]);
