// A failed, missing or stale observation must never turn into a green check.
const { hopperResult, HOPPER_MAX_HOURS } = require('./merger-health.cjs');
const { dreamingStatus } = require('./dreaming-status.cjs');
const HOUR = 3600000;
const GOAL = '2027-01-11';
const workflows = [
  // The five candidates for the self-hosted pilot.
  ['pr-merger', 'PR merger', 3, true],
  ['roadie', 'Day implementation', 28, true],
  ['roadie-night-fleet', 'Night implementation', 30, true],
  ['seo-agent', 'SEO research', 14, true],
  ['ceo-agent', 'Editorial approval', 14, true],
  ['gear-editor', 'Gear reviews', 25],
  ['seo-alerts', 'Search alerts', 29],
  ['deploy-prod', 'Deploy trigger', 50],
  ['watchdog', 'Watchdog', 29],
];

function runnerType(jobs) {
  const active = jobs.filter(j => j.runner_id && j.conclusion !== 'skipped');
  if (!active.length) return 'unknown';
  if (active.every(j => j.labels?.includes('self-hosted'))) return 'self-hosted';
  if (active.every(j => j.labels?.some(l => /^ubuntu-(latest|\d+\.\d+)$/.test(l)))) return 'GitHub';
  return 'mixed or unknown';
}

async function workflowHealth(get, now) {
  // A busy PR day can push scheduled runs out of the global latest-100 feed.
  return Promise.all(workflows.map(async ([file, name, maxHours, candidate]) => {
    const row = { file, name, candidate, status: 'unknown', runner: candidate ? 'unknown' : '—' };
    try {
      const signal = file === 'pr-merger' ? await hopperResult(get, now) : null;
      const run = signal || (await get(`actions/workflows/${file}.yml/runs?branch=main&status=completed&per_page=1`)).workflow_runs[0];
      if (!run || (!signal && !Number.isSafeInteger(run.id)) || !Number.isFinite(Date.parse(run.updated_at))) return row;
      if (signal) {
        row.source = 'hopper';
        row.runner = 'self-hosted';
      } else {
        row.id = run.id;
      }
      row.at = run.updated_at;
      row.status = run.conclusion !== 'success' ? run.conclusion || 'unknown'
        : now - Date.parse(run.updated_at) > (signal ? HOPPER_MAX_HOURS : maxHours) * HOUR ? 'stale' : 'ok';
      if (candidate && !signal) row.runner = runnerType((await get(`actions/runs/${run.id}/jobs?per_page=100`)).jobs);
    } catch { /* Leave unavailable fields explicit. */ }
    return row;
  }));
}

async function probe(path, request) {
  try {
    const res = await request('https://metalforge.io' + path + '?ci_test=true', { signal: AbortSignal.timeout(9000) });
    if (!res.ok) return null;
    if (path === '/api/drummers') {
      const artists = await res.json();
      return Array.isArray(artists) && artists.length && artists.every(a => Number.isInteger(a.id) && a.name)
        ? new Set(artists.map(a => a.id)).size : null;
    }
    const html = await res.text();
    return /<title>[^<]*MetalForge/i.test(html) && /<script[^>]+src=/.test(html);
  } catch { return null; }
}

async function collect(get, now, request = fetch) {
  const [runs, home, drums, visibility, ops] = await Promise.all([
    workflowHealth(get, now), probe('/', request), probe('/api/drummers', request),
    get('').then(r => r.visibility).catch(() => null),
    get('issues?state=open&labels=ops&per_page=100')
      .then(rows => rows.find(i => i.title.startsWith('🚨 Loop Watchdog'))?.number || false).catch(() => null),
  ]);
  return { runs, home, drums, visibility, ops };
}

function launchPace(count, now) {
  if (!Number.isInteger(count) || count === 0) return 'Directory unavailable';
  if (count >= 30) return '30-player goal reached';
  const days = (Date.parse(GOAL) - Date.parse(now.toISOString().slice(0,10))) / (24 * HOUR);
  const remaining = 30 - count;
  if (days < 0) return `${remaining} short of the Jan 11 goal`;
  if (!days) return `${remaining} still needed today`;
  return `${remaining} more in ${days} days · ${(remaining * 7 / days).toFixed(1)}/week needed`;
}

// Count completed checks separately from filed proposals. Publication and
// website traffic have their own signals. Never include model text in the report.
function gearProgress(rows, now) {
  if (!Array.isArray(rows)) return 'Gear review history unavailable';
  const end = now.toISOString().slice(0,10);
  const start = new Date(Date.parse(end) - 6 * 24 * HOUR).toISOString().slice(0,10);
  const recent = rows.filter(r => r?.date >= start && r.date <= end &&
    ['drums','guitar'].includes(r.lane) && ['proposed','skipped'].includes(r.result));
  const drums = recent.filter(r => r.lane === 'drums').length;
  const filed = recent.filter(r => r.result === 'proposed').length;
  return `Gear checks · 7 days · Drums ${drums} · Guitar ${recent.length - drums} · ${filed} proposed · ${recent.length - filed} skipped`;
}

function overview(gh, metrics, guitars, observation, now) {
  const { runs, home, drums, ops, visibility, alerts } = observation;
  const actions = [];
  if (!home) actions.push('Check the homepage');
  if (!drums) actions.push('Check the drummer directory API');
  if (!guitars) actions.push('Check the guitarist directory');
  const unhealthy = runs.filter(r => r.status !== 'ok');
  for (const r of unhealthy) actions.push(`${r.name} · ${r.status}`);
  if (observation.performance) actions.push(observation.performance);
  if (ops) actions.push(`Watchdog issue #${ops}`);
  if (ops === null) actions.push('Watchdog issue lookup unavailable');
  if (alerts) actions.push(`${alerts} open search decline alert(s)`);
  if (alerts == null) actions.push('Search alert state unavailable');
  if (!metrics.activeUsers || !metrics.clicks || !metrics.ga4Available || !metrics.gscAvailable ||
      !Number.isFinite(Date.parse(metrics.updated)) || now - Date.parse(metrics.updated) > 18 * HOUR)
    actions.push('Check analytics freshness');

  const candidates = runs.filter(r => r.candidate);
  const moved = candidates.filter(r => r.runner === 'self-hosted').length;
  const unknown = candidates.filter(r => !['GitHub','self-hosted'].includes(r.runner)).length;
  const repo = ['public','private'].includes(visibility) ? visibility : 'visibility unknown';
  const migration = `${moved}/${candidates.length} self-hosted${unknown ? ` · ${unknown} unconfirmed` : ''} · repo ${repo}`
    + (runs.some(r => r.source === 'hopper') ? ' · PR merger on Hopper' : '');
  if (unknown || repo === 'visibility unknown') actions.push('Check migration tracking');
  const held = issue => issue.labels.some(l => ['hold','blocked','do-not-merge','wip','needs-human','human','human-founder'].includes(l.name));
  const heldCount = gh.openAiFix.filter(held).length;
  const reviews = [...new Map([...gh.openSeoProposal, ...gh.openAiFix]
    .filter(i => /^\[(Drum review|Rig review)\//.test(i.title))
    .map(i => [i.number, { number:i.number, type:i.title.startsWith('[Drum') ? 'Drums' : 'Guitar',
      phase:held(i) ? 'held' : i.labels.some(l => l.name === 'ai-fix') ? 'approved' : 'awaiting approval' }])).values()];
  const days = (Date.parse(GOAL) - Date.parse(now.toISOString().slice(0,10))) / (24 * HOUR);
  if (guitars && guitars < 30 && 30 - guitars > days + 1) actions.push('Guitar goal at risk at the daily limit');
  const headline = actions.length ? '🟠 Check needed' : '🟢 Operational';
  const next = actions.length ? actions[0]
    : reviews.some(r => r.phase === 'awaiting approval') ? 'Next up · automated source checks for the gear reviews.'
    : reviews.some(r => r.phase === 'approved') ? 'Approved gear changes are waiting for implementation.'
    : gh.openPRs.length ? 'Check pending pull requests before the next release.'
    : gh.openHumanFounder.length ? 'Site checks passed. Editorial decisions are listed below.'
    : 'Site checks passed.';
  const health = `${home ? 'Homepage responding' : 'Homepage unconfirmed'} · ${runs.length - unhealthy.length}/${runs.length} jobs OK`
    + (observation.verified ? '\n' + observation.verified : '');
  // The ai-fix label includes ideas parked before implementation. Keep them
  // separate from active work and from the pull requests waiting to ship.
  const parked = gh.openAiFix.filter(i => i.labels.some(l => l.name === 'hold'));
  const drummerRequests = parked.filter(i => /^feat\(roster\): add /i.test(i.title)).length;
  const bandBatches = parked.filter(i => /^feat\(bands\):/i.test(i.title)).length;
  const otherHeld = heldCount - drummerRequests - bandBatches;
  const active = gh.openAiFix.length - heldCount;
  const paused = [
    drummerRequests && `${drummerRequests} drummer profile${drummerRequests === 1 ? '' : 's'}`,
    bandBatches && `${bandBatches} band batch${bandBatches === 1 ? '' : 'es'}`,
  ].filter(Boolean).join(' and ');
  const queue = [
    `${gh.recentlyClosedPRs.length} merged in 12h`, `${gh.openPRs.length} open PRs`,
    `${active} active implementation request${active === 1 ? '' : 's'}`,
    paused && `New pages paused · ${paused}`,
    otherHeld && `${otherHeld}${paused ? ' other' : ''} request${otherHeld === 1 ? '' : 's'} on hold`,
  ].filter(Boolean).join(' · ');
  const traffic = [
    metrics.ga4Available && metrics.activeUsers ? metrics.activeUsers + ' users' : 'GA4 unavailable',
    metrics.gscAvailable && metrics.clicks ? metrics.clicks + ' Google clicks' : 'Search Console unavailable',
  ].join(' · ');
  const flags = gh.openHumanFounder.length;
  const decision = gh.openHumanFounder.find(i => Number.isSafeInteger(i.number));
  const dreaming = dreamingStatus(observation.dreaming, now);
  const gear = gearProgress(observation.gear, now);
  return { gear, headline, next, health, traffic, actions, migration, reviews, queue, flags, decision, pace: launchPace(guitars, now), drums, guitars, runs, dreaming };
}

function markdown(status, url) {
  const link = n => `[#${n}](${url}/issues/${n})`;
  const s = status;
  return [
    `## ${s.headline}`, '', s.health, '',
    ...(s.actions.length ? s.actions.map(a => '- ' + a) : [s.next]),
    '', '| Area | Current status |', '|---|---|',
    `| Live catalog | ${s.drums || 'Unknown'} drummers · ${s.guitars || 'Unknown'} guitarists |`,
    `| Audience · last 7 days | ${s.traffic} |`,
    `| Guitar target · 30 by Jan 11, 2027 | ${s.pace} |`,
    `| Gear reviews | ${s.reviews.map(r => `${r.type} ${link(r.number)} ${r.phase}`).join(' · ') || 'No open review proposals'} |`,
    `| Content research | ${s.gear} |`,
    `| Development | ${s.queue} |`,
    `| Dreaming · 7 days | ${s.dreaming.join('<br>')} |`,
    `| Decisions | [${s.flags} founder items](${url}/issues?q=is%3Aopen+label%3Ahuman-founder) |`,
    `| Runner migration | ${s.migration} · [Pilot and next steps](${url}/blob/main/docs/runner-pilot.md) |`, '',
    '<details><summary>Latest completed jobs on main</summary>', '',
    '| Job | Result | Finished UTC | Pilot runner |', '|---|---|---|---|',
    ...s.runs.map(r => `| ${r.id ? `[${r.name}](${url}/actions/runs/${r.id})` : r.name} | ${r.status} | ${r.at?.slice(0,16).replace('T',' ') || '—'} | ${r.runner} |`),
    '', 'The site checks sample homepage HTML and both catalogs. A deploy trigger only confirms the request. The job checks exclude Vercel newsletter delivery. The merger reports its result from Hopper when the hosted workflow is disabled. Other jobs use the runner labels on completed runs.',
    '', '</details>', '',
  ];
}

module.exports = { collect, workflowHealth, overview, markdown, runnerType, launchPace };
