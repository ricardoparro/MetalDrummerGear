import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { guitarists } from '../../lib/guitar/catalog.js';
import { canRevisit, logReview, reviewBudget, searchGap, slotAt } from './gear-pace.mjs';
import { rigs } from '../../lib/guitar/rigs.js';
import { prepare, queueVideo } from '../../scripts/rundowns/loop.mjs';
import { seenSource } from '../../scripts/rundowns/review.mjs';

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

export function nextReview(history, open, today, metrics = '', catalog = guitarists, lane = 'guitar', drift = [], slot = 'daily') {
  const { prefix, path } = lanes[lane];
  if (Object.values(history).some(r => r.date > today ||
      (r.date === today && (r.slot || 'daily') === slot))) return;
  if (open.some(i => i.title.startsWith(prefix))) return;
  // Keep the daily rotation ordered by age. Extra passes can surface a measured
  // search gap sooner, but must wait a week after the last review.
  return catalog.filter(g => canRevisit(history[g.slug]?.date, today, slot) && !open.some(i => {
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
      return { slug: g.slug, gap: searchGap(signals), last: history[g.slug]?.date || g.dateModified || '', conflicts, reviewed: !!history[g.slug], signals, missing,
        years: new Set(entries.map(e => e.year ?? e.startYear)).size };
    }).sort((a,b) => (slot !== 'daily' && b.gap - a.gap) ||
      a.last.localeCompare(b.last) || Number(a.reviewed) - Number(b.reviewed) ||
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

function draftAnswer(value, artist, year) {
  if (!artist) throw Error('Unknown gear review artist');
  if (typeof value !== 'string' || value.trim().length < 8) throw Error('Missing or incomplete editor answer');
  if (value.length > 600) throw Error('Editor answer exceeds 600 characters');
  const text = field(value, 600).normalize('NFC');
  if (/https?:\/\/|\[[^\]]+\]\(/i.test(text)) throw Error('Editor answer contains a link, use the source field');
  if (!new RegExp('\\b' + year + '\\b').test(text)) throw Error('Editor answer is missing the selected year');
  const words = text.split(/\s+/).length;
  if (words > 70) throw Error('Editor answer exceeds 70 words (' + words + ')');

  // Restore only the period of a standalone final initial. Never insert an
  // absent name, fold accents or allow a prefix like "Gus Guitars" to match.
  const initial = /\s\p{Lu}\.$/u.test(artist);
  const stem = initial ? artist.slice(0,-1) : artist;
  let named = false;
  const draft = text.replaceAll(stem, (match, offset) => {
    const after = text.slice(offset + match.length);
    if (/[\p{L}\p{M}\p{N}_-]$/u.test(text.slice(0,offset)) ||
        /^(?:[\p{L}\p{M}\p{N}_-]|\.[\p{L}\p{N}])/u.test(after)) return match;
    named = true;
    return initial && !after.startsWith('.') ? artist : match;
  });
  if (!named) throw Error('Editor answer is missing the exact artist name');
  if (draft.length > 600) throw Error('Editor answer exceeds 600 characters');
  return draft;
}

export function proposal(slug, answer, past, today, lane = 'guitar') {
  const { prefix, path, scope } = lanes[lane];
  if (answer.skip) return { skip: field(answer.skip) };
  const { year, context, source } = answer;
  if (!Number.isInteger(year) || year < 1900 || year > Number(today.slice(0,4)) ||
      !['Studio','Live','Interview'].includes(context)) throw Error('Invalid rig date or context');
  // An appearance on camera does not document the audio recording chain.
  if (context === 'Studio' && /\b(music video|video shoot|promo video|video clip)\b/i.test(
    [answer.summary, answer.evidence, answer.change, answer.answer].join(' ')))
    return { skip: 'Separate video appearance from studio evidence and verify recording use.' };
  const link = field(source, 500);
  if (!URL.canParse(link)) throw Error('Invalid source');
  const url = new URL(link);
  if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password)
    throw Error('Invalid source');
  const artist = lanes[lane].catalog.find(item => item.slug === slug)?.name;
  const draft = draftAnswer(answer.answer, artist, year);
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
    `Draft answer — ${draft}`,
    `Source — ${url.href}`,
    `Audit — ${field(answer.checked)}`,
    `Evidence — ${field(answer.evidence)}`,
    'Verify the draft independently. Keep the answer and source together in the visible timeline. Preserve the canonical URL and other eras.',
    `Suggested revision — ${field(answer.change)}`,
    scope + ' Follow .roadie/AGENT.md including profile, source, sitemap and test checks.',
  ].join('\n\n');
  return { title, body };
}

function queue(lane, today) {
  const open = JSON.parse(gh('issue','list','--state','open','--limit','500','--json','title,labels'));
  if (open.length === 500) throw Error('Incomplete open issue list');
  // Cover issues closed since filing, even after a crash before saving rotation.
  const recent = JSON.parse(gh('api',
    'repos/{owner}/{repo}/issues?state=all&sort=created&direction=desc&per_page=100',
    '--jq','map({created_at,title,pr:has("pull_request")})'));
  if (recent.length === 100 && recent.at(-1).created_at.startsWith(today))
    throw Error('Incomplete issue history for this UTC date');
  const filed = recent.filter(i => !i.pr && i.created_at.startsWith(today) &&
    i.title.startsWith(lanes[lane].prefix));
  return {open, filed};
}

function searchWatch() {
  try {
    const watch = JSON.parse(gh('api',
      'repos/{owner}/{repo}/actions/workflows/seo-alerts.yml/runs?branch=main&event=schedule&per_page=1',
      '--jq','.workflow_runs[0]'));
    // Re-read the live alert state before filing. The checkout can be older
    // than a monitor run that finished during a long research session.
    const alerts = JSON.parse(gh('api', 'repos/{owner}/{repo}/contents/.agents/seo/traffic-alert-state.json?ref=main',
      '-H','Accept: application/vnd.github.raw+json'));
    return {watch, alerts};
  } catch {
    return {}; // Only the original once-daily pass can proceed without this evidence.
  }
}

function driftReport() {
  const check = spawnSync(process.execPath,['scripts/verify-gear-consistency.cjs'],{encoding:'utf8'});
  if (![0,1].includes(check.status) || !check.stdout.includes('mismatch(es) found')) throw Error('Gear audit failed');
  return check.stdout.split('\n').filter(l => l.startsWith('MISMATCH'));
}

export function reviewInput(lane, target, history, past) {
  const { catalog } = lanes[lane];
  const { slug } = target;
  const artist = catalog.find(g => g.slug === slug);
  return read('.agents/seo/' + lane + '-editor.md') + '\n' + read('.agents/seo/rig-editor.md') + '\n' + JSON.stringify({
    target, artist, entries: lane === 'guitar' ? rigs[slug] : undefined,
    previous: history[slug], priorIssues: past.slice(0,10).map(i => i.title),
    answerStart: 'In YEAR, ' + artist.name + ' ',
  });
}

function webResearch(input) {
  // Only the deterministic parent can access GitHub. Start research outside the checkout.
  const { PATH, HOME, RUNNER_TEMP, CLAUDE_CODE_OAUTH_TOKEN, CLAUDE_CODE_OAUTH_TOKEN_2 } = process.env;
  const raw = execFileSync('bash',[resolve('.agents/scripts/run-claude.sh'),'--web-only'], {
    input, encoding: 'utf8', cwd: RUNNER_TEMP, timeout: 600000,
    env: { PATH, HOME, CLAUDE_CODE_OAUTH_TOKEN, CLAUDE_CODE_OAUTH_TOKEN_2, CLAUDE_MODEL: process.env.CLAUDE_MODEL || 'claude-fable-5-2' },
  });
  try {
    return JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1));
  } catch {
    // Node's parser includes fragments of the untrusted response in its exception.
    throw Error('Gear editor returned invalid JSON');
  }
}

async function run(lane) {
  const { catalog, prefix, stateFile } = lanes[lane];
  const activityFile = '.agents/seo/gear-activity.json';
  const activity = JSON.parse(read(activityFile));
  const history = JSON.parse(read(stateFile));
  const metrics = read('.agents/ceo/metrics.md');
  const drift = lane === 'drums' ? driftReport() : [];
  const started = new Date();
  const today = started.toISOString().slice(0,10);
  const slot = slotAt(started);
  const pace = process.env.GEAR_PACE || 'adaptive';
  const pick = (now,shortlist) => {
    if (slotAt(now) !== slot || now.toISOString().slice(0,10) !== today) return;
    const {open, filed} = queue(lane, today);
    const {watch, alerts} = slot === 'daily' ? {} : searchWatch();
    const budget = reviewBudget({now, lane, history, open, filed, metrics, alerts, watch, pace});
    if (budget.reason) {
      console.log(slot, budget.reason);
      return;
    }
    const available = catalog.filter(g => (!shortlist || shortlist.includes(g.slug)) &&
      !filed.some(i => i.title.startsWith(prefix + g.slug + ']')));
    return nextReview(history, open, today, metrics, available, lane, drift, slot);
  };
  const priorFor = slug => {
    const past = JSON.parse(gh('issue','list','--state','all','--search',`"${prefix}${slug}]" in:title`,
      '--limit','100','--json','title,body,createdAt'));
    if (past.length === 100) throw Error('Incomplete prior review history');
    return past.filter(i => i.title.startsWith(prefix + slug + ']'));
  };
  let video;
  if (process.env.RUNDOWN_RESEARCH === '1') {
    video = await prepare({
      lane, people:catalog, today, slot, choose:slugs => pick(new Date(),slugs), history:priorFor,
      summary:process.env.GITHUB_STEP_SUMMARY,
      entriesFor:g => lane === 'guitar' ? rigs[g.slug] : g.eras,
    });
  }
  const target = video?.target || pick(new Date());
  if (!target) return console.log('No review due or queue at capacity.');
  const { slug } = target;
  const prior = priorFor(slug);
  if (video && seenSource(video.row.id,prior)) {
    video.close('duplicate');
    return console.log('Source already filed, dropping duplicate.');
  }
  if (prior.some(i => i.createdAt.startsWith(today))) return console.log('Already filed today.');
  console.log('Reviewing', slug, 'with', target.years, 'documented years.');
  const answer = video?.review.proposal || webResearch(reviewInput(lane, target, history, prior));
  const defer = !video && process.env.RUNDOWN_RESEARCH === '1' &&
    queueVideo(answer.source,lane,slug,today);
  const result = defer ? {skip:'YouTube evidence needs transcript review.'} :
    proposal(slug, answer, prior, today, lane);
  if (video && !result.skip) result.body += '\n\n' + video.review.locator;
  if (pick(new Date(),video ? [slug] : undefined)?.slug !== slug)
    return console.log('Queue changed, holding this review.');
  const updated = logReview(activity, {date:today, lane, slot, slug,
    result:result.skip ? 'skipped' : 'proposed'});
  const outcome = result.skip || gh('issue','create','--label','seo-proposal,seo',
    '--title',result.title,'--body',result.body);
  video?.close(result.skip ? 'duplicate' : 'proposed');
  history[slug] = { date: today, slot, outcome };
  writeFileSync(activityFile, JSON.stringify(updated,null,2) + '\n');
  writeFileSync(stateFile, JSON.stringify(history,null,2) + '\n');
  console.log(slug, result.skip ? 'No new verified evidence. Recorded review.' : outcome);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run(process.argv[2]);
