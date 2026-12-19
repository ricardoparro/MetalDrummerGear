// Read fresh, finalized Google Search data independently of the best-effort digest.
// Dates are Search Console reporting dates. December 11 was a partial launch day.
const fs = require('node:fs');
const path = require('node:path');
const { telegram } = require('./telegram.cjs');
const { sections } = require('./instrument-metrics.cjs');
const { source, filter, investigate } = require('./seo-investigation.cjs');
const { shift, updateContext, coreReview } = require('./seo-core.cjs');
const statePath = path.join(__dirname, '../seo/traffic-alert-state.json');
const reviewPath = path.join(__dirname, '../seo/core-review.json');
const launch = '2026-12-11';
const watch = [{ name: 'Sitewide' }, ...sections,
  { name: 'Guitarist profiles', path: '^/guitar/[^/]+/?$', launched:launch }];
const profiles = watch.filter(s => s.name.endsWith(' profiles'));
const instruments = new Set([...profiles.map(s => s.name), 'Guitar', 'Drum directory']);

async function readDaily(client, siteUrl, today) {
  const endDate = shift(today, -1);
  // One bounded query per group, including zero-traffic days in the sums.
  const startDate = today <= shift(launch, 40) ? shift(launch, -28) : shift(today, -21);
  const daily = {};
  for (const section of watch) {
    const requestBody = { startDate, endDate, dataState: 'final', type:'web', dimensions: ['date'],
      rowLimit: 100, ...(section.path ? filter(section) : {}) };
    const { data } = await client.searchanalytics.query({ siteUrl, requestBody });
    if (!data || (data.rows !== undefined && !Array.isArray(data.rows))) throw new Error('Invalid Search Console response');
    const dates = new Map();
    for (const row of data.rows || []) {
      const date = row.keys?.[0];
      if (!/^\d{4}-\d\d-\d\d$/.test(date) || dates.has(date) ||
          ![row.clicks, row.impressions].every(v => Number.isSafeInteger(v) && v >= 0)) {
        throw new Error('Invalid Search Console data');
      }
      dates.set(date, { clicks: row.clicks, impressions: row.impressions });
    }
    daily[section.name] = dates;
  }
  // With no traffic on a filtered date GSC omits the row. Only interpret
  // absent rows as zero when the unfiltered property has that reporting date.
  const end = [...daily.Sitewide.keys()].sort().at(-1);
  if (!end || end < shift(today, -5) || end > endDate) throw new Error('Search Console dates are missing or stale');
  for (let i = 0; i < 14; i++) {
    if (!daily.Sitewide.has(shift(end, -i))) throw new Error('Incomplete Search Console comparison');
  }
  if (watch.some(s => [...daily[s.name].keys()].some(date => date > end)))
    throw new Error('Inconsistent Search Console dates');
  return { daily, end };
}

function totals(rows, end, days) {
  const result = { clicks: 0, impressions: 0 };
  for (let i = 0; i < days; i++) {
    const row = rows.get(shift(end, -i));
    if (row) {
      result.clicks += row.clicks;
      result.impressions += row.impressions;
    }
  }
  return result;
}

function declines({ daily, end }) {
  // Avoid attributing declines from before the release to the new site.
  if (end <= launch) return [];
  const comparisons = [
    { days: 7, label: 'previous week', prior: shift(end, -7) },
  ];
  if (end >= shift(launch, 3)) {
    comparisons.push({ days: 3, label: 'same weekdays last week', prior: shift(end, -7) });
  }
  if (end <= shift(launch, 31)) {
    for (let i = 1; i <= 28; i++) {
      if (!daily.Sitewide.has(shift(launch, -i))) throw new Error('Incomplete pre-launch baseline');
    }
    comparisons.push({ days: 7, label: 'pre-launch weekly average', prior: shift(launch, -1), weeks: 4 });
  }
  const findings = [];
  for (const { name } of watch) {
    for (const metric of ['clicks', 'impressions']) {
      const matches = [];
      for (const { days, label, prior, weeks = 1 } of comparisons) {
        const current = totals(daily[name], end, days)[metric];
        const previous = totals(daily[name], prior, days * weeks)[metric] / weeks;
        const lost = previous - current;
        const threshold = days === 3 ? 0.40 : metric === 'clicks' ? 0.20 : 0.25;
        const minimum = metric === 'clicks' ? 5 : 20;
        // A small page disappearing from results merits attention too.
        const vanished = days === 7 && metric === 'impressions' && previous >= 5 && current === 0;
        if (!vanished && (lost < minimum || lost < previous * threshold)) continue;
        const fraction = lost / previous;
        matches.push({ name, metric, days, prior, weeks, label, previous, current, fraction, level: fraction >= 0.5 ? 2 : 1 });
      }
      if (matches.length) findings.push(matches.sort((a,b) => b.fraction - a.fraction)[0]);
    }
  }
  return findings;
}

function evaluate(snapshot, active = {}) {
  const { end } = snapshot;
  const next = {};
  const notify = [];
  const findings = declines(snapshot);
  for (const finding of findings) {
    const key = finding.name + '/' + finding.metric;
    const previous = active[key]?.level || 0;
    if (finding.level > previous) notify.push(finding);
    next[key] = { level: Math.max(previous, finding.level) };
    if (active[key]?.detail) next[key].detail = active[key].detail;
  }
  // Two distinct healthy reporting dates re-arm an alert. The twice-daily
  // runs often see the same finalized date and must not count it twice.
  for (const [key, state] of Object.entries(active)) {
    if (next[key]) continue;
    if (!state.clearSince || state.clearSince >= end) next[key] = { ...state, clearSince: state.clearSince || end };
  }
  const lines = notify.map(({ name, metric, days, label, previous, current, fraction }) =>
    `• ${name} · ${metric} down ${Math.round(fraction * 100)}% · ${+previous.toFixed(1)} → ${current} (${days}d vs ${label})`);
  const message = lines.length ? [
    '⚠️ MetalForge SEO decline',
    `Final Google Search data through ${end}`, ...lines,
    'Check affected pages and queries in Search Console. The change alone does not establish a cause.',
    'https://search.google.com/search-console/performance/search-analytics',
  ].join('\n') : null;
  return { next, message, lines, findings, notify };
}

// Reuse a single pair of page/query reports for metrics on the same window.
// One catch-up for alerts acknowledged by the previous, summary-only job.
function groups(snapshot, result) {
  const byWindow = new Map();
  for (const f of result.findings) {
    if (!instruments.has(f.name)) continue;
    const key = f.name + '/' + f.metric;
    const detail = result.next[key].detail;
    const retry = !result.notify.includes(f) && detail === 'partial';
    if (!result.notify.includes(f) && detail && !retry) continue;
    const id = f.name + '/' + f.label;
    if (!byWindow.has(id)) {
      const { name, prior, days, weeks, metric } = f;
      const windows = [
        { startDate:shift(prior, 1-days*weeks), endDate:prior },
        { startDate:shift(snapshot.end, 1-days), endDate:snapshot.end },
      ];
      byWindow.set(id, { section:watch.find(s => s.name === name), metric, weeks, windows,
        totals:[totals(snapshot.daily[name], prior, days*weeks), totals(snapshot.daily[name], snapshot.end, days)],
        keys:[], retry:true });
    }
    const group = byWindow.get(id);
    group.keys.push(key);
    group.retry &&= retry;
    if (f.metric === 'impressions') group.metric = f.metric;
  }
  // The guitar directory sometimes contributes no traffic. Collapse identical
  // comparisons without coupling the two independent alert/recovery states.
  for (const [id, parent] of byWindow) {
    if (parent.section.name !== 'Guitar') continue;
    const child = byWindow.get(id.replace('Guitar/', 'Guitarist profiles/'));
    if (!child || JSON.stringify(parent.totals) !== JSON.stringify(child.totals)) continue;
    child.keys.push(...parent.keys);
    child.retry &&= parent.retry;
    if (parent.metric === 'impressions') child.metric = 'impressions';
    byWindow.delete(id);
  }
  return [...byWindow.values()].sort((a,b) =>
    Number(profiles.includes(b.section)) - Number(profiles.includes(a.section)));
}

function render(end, lines, details, context, review) {
  if (!lines.length && !details.length && !review) return null;
  const head = [lines.length ? '⚠️ MetalForge SEO decline' : '🔎 MetalForge SEO follow-up',
    'Final Google Search data through ' + end, ...lines];
  const foot = [context, review, 'https://search.google.com/search-console/performance/search-analytics'].filter(Boolean);
  const compose = blocks => [...head, ...blocks, ...foot].join('\n');
  // Keep the action from each diagnosis even during a simultaneous sitewide drop.
  for (const include of [() => true, line => !/^(Avg position|Repeated searches|Most clicks lost)/.test(line),
    (line, i) => !i || line.startsWith('Next')]) {
    const msg = compose(details.map(d => '\n' + d.split('\n').filter(include).join('\n')));
    if (msg.length <= 4000) return msg;
  }
  return compose(details.map(d => d.split(' · ')[0] + ' · ' + d.split('\n').at(-1))).slice(0, 4000);
}

async function run(snapshot, state, send, services, saved = {}) {
  const result = evaluate(snapshot, state);
  if (services) {
    const details = [];
    for (const group of groups(snapshot, result)) {
      let report;
      try { report = await investigate(group, services); }
      catch {
        report = { partial:true, text:group.section.name + ' · details unavailable.\nNext · Check Search Console before editing.' };
      }
      if (!group.retry || !report.partial) details.push(report.text);
      for (const key of group.keys) result.next[key].detail =
        report.partial ? (group.retry ? 'unavailable' : 'partial') : 'sent';
    }
    const { review, context } = await updateContext(snapshot.end, details.length > 0, saved, services.updates);
    let followUp;
    try { followUp = await coreReview(snapshot.end, review, profiles, services.totals); }
    catch {
      // Do not lose an independent decline alert. The review stays due.
      if (!details.length && !result.lines.length) throw Error('Core comparison unavailable');
    }
    if (followUp) review.sent = true;
    result.review = review;
    result.message = render(snapshot.end, result.lines, details, context, followUp);
  }
  if (result.message) await send(result.message);
  return result;
}

async function main() {
  const { google } = require('googleapis');
  const auth = new google.auth.GoogleAuth({ scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] });
  const credentials = await auth.getClient();
  const client = google.webmasters({ version: 'v3', auth: credentials });
  const inspection = google.searchconsole({ version: 'v1', auth: credentials });
  const today = new Date().toISOString().slice(0,10);
  const snapshot = await readDaily(client, process.env.GSC_SITE, today);
  console.log(`Final data through ${snapshot.end}, latest 7 days:`);
  for (const {name} of watch) console.log(name, totals(snapshot.daily[name], snapshot.end, 7));
  if (process.env.GITHUB_EVENT_NAME === 'workflow_dispatch') {
    await telegram('getChat');
    console.log('Telegram destination verified.');
  }
  const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  const saved = JSON.parse(fs.readFileSync(reviewPath, 'utf8'));
  const { next, message, review } = await run(snapshot, state, text =>
    telegram('sendMessage', { text, disable_web_page_preview: true }),
    source(client, inspection, process.env.GSC_SITE), saved);
  console.log(message ? 'Telegram accepted the SEO report.' : 'No new decline alert.');
  fs.writeFileSync(statePath, JSON.stringify(next, null, 2) + '\n');
  fs.writeFileSync(reviewPath, JSON.stringify(review, null, 2) + '\n');
}

module.exports = { readDaily, evaluate, run, shift, watch };
if (require.main === module) main().catch(() => {
  // Provider exceptions can contain queries, request URLs and credentials.
  console.error('SEO watch failed. Check finalized dates, service access and delivery status.');
  process.exitCode = 1;
});
