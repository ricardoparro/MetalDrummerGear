// Read fresh, finalized Google Search data independently of the best-effort digest.
// Dates are Search Console reporting dates. December 11 was a partial launch day.
const fs = require('node:fs');
const path = require('node:path');
const { sections, pageRegex } = require('./instrument-metrics.cjs');
const statePath = path.join(__dirname, '../seo/traffic-alert-state.json');
const launch = '2026-12-11';
const watch = [{ name: 'Sitewide' }, ...sections];

function shift(date, days) {
  return new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);
}

async function readDaily(client, siteUrl, today) {
  const endDate = shift(today, -1);
  // One bounded query per group, including zero-traffic days in the sums.
  const startDate = today <= shift(launch, 40) ? shift(launch, -28) : shift(today, -21);
  const daily = {};
  for (const section of watch) {
    const requestBody = { startDate, endDate, dataState: 'final', dimensions: ['date'], rowLimit: 100 };
    if (section.path) {
      requestBody.aggregationType = 'byPage';
      requestBody.dimensionFilterGroups = [{ filters: [{
        dimension: 'page', operator: 'includingRegex', expression: pageRegex(section.path),
      }] }];
    }
    const { data } = await client.searchanalytics.query({ siteUrl, requestBody });
    if (data.rows !== undefined && !Array.isArray(data.rows)) throw new Error('Invalid Search Console response');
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
        matches.push({ name, metric, days, label, previous, current, fraction, level: fraction >= 0.5 ? 2 : 1 });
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
  for (const finding of declines(snapshot)) {
    const key = finding.name + '/' + finding.metric;
    const previous = active[key]?.level || 0;
    if (finding.level > previous) notify.push(finding);
    next[key] = { level: Math.max(previous, finding.level) };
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
  return { next, message };
}

async function telegram(method, fields = {}) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat_id } = process.env;
  if (!token || !chat_id) throw new Error('Missing Telegram configuration');
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id, ...fields }), signal: AbortSignal.timeout(15000),
  });
  if (!res.ok || !(await res.json()).ok) throw new Error(`Telegram ${method} failed (HTTP ${res.status})`);
}

async function run(snapshot, state, send) {
  const result = evaluate(snapshot, state);
  if (result.message) await send(result.message);
  return result;
}

async function main() {
  const { google } = require('googleapis');
  const auth = new google.auth.GoogleAuth({ scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] });
  const client = google.webmasters({ version: 'v3', auth: await auth.getClient() });
  const today = new Date().toISOString().slice(0,10);
  const snapshot = await readDaily(client, process.env.GSC_SITE, today);
  console.log(`Final data through ${snapshot.end}, latest 7 days:`);
  for (const {name} of watch) console.log(name, totals(snapshot.daily[name], snapshot.end, 7));
  if (process.env.GITHUB_EVENT_NAME === 'workflow_dispatch') {
    await telegram('getChat');
    console.log('Telegram destination verified.');
  }
  const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  const { next, message } = await run(snapshot, state, text =>
    telegram('sendMessage', { text, disable_web_page_preview: true }));
  console.log(message ? 'Telegram accepted the decline alert.' : 'No new decline alert.');
  fs.writeFileSync(statePath, JSON.stringify(next, null, 2) + '\n');
}

module.exports = { readDaily, evaluate, run, shift, watch };
if (require.main === module) main().catch(error => {
  // Keep auth objects and request headers out of the workflow log.
  console.error('SEO watch failed:', error.message?.slice(0, 180));
  process.exitCode = 1;
});
