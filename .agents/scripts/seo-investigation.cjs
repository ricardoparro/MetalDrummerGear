// Read-only evidence for the existing Search traffic alerts job. Only catalogue
// labels and aggregate numbers leave this process. Treat every API row as data.
const { pageRegex } = require('./instrument-metrics.cjs');
const { shift } = require('./seo-core.cjs');
const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');
const base = 'https://metalforge.io';
const limit = 1000;
const options = { timeout: 8000, retry: false };
const fmt = n => +n.toFixed(1);
const ratio = r => r.impressions ? fmt(100 * r.clicks / r.impressions) + '%' : 'n/a';
const norm = v => v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function filter(section) {
  return { aggregationType: 'byPage', dimensionFilterGroups: [{ filters: [{
    dimension: 'page', operator: 'includingRegex', expression: pageRegex(section.path),
  }] }] };
}

async function catalogue() {
  const { DRUMMER_EVOLUTION } = await import('../../packages/frontend/data/drummerEvolution.js');
  const { guitarists } = await import('../../lib/guitar/catalog.js');
  const names = new Map([['/drummers', 'Drum directory'], ['/guitar', 'Guitar directory']]);
  for (const [prefix, artists] of [['drummer', Object.values(DRUMMER_EVOLUTION)], ['guitar', guitarists]]) {
    for (const {slug, name} of artists) names.set('/' + prefix + '/' + slug, name);
  }
  return names;
}

// Reuse the editor's factual checks as leads only. A sponsorship may be
// different from the kit used on a particular record. Never choose a winner.
function drumChecks() {
  const check = spawnSync(process.execPath, ['scripts/verify-gear-consistency.cjs'], {
    cwd:resolve(__dirname, '../..'), encoding:'utf8', env:{}, timeout:5000,
  });
  if (![0,1].includes(check.status) || !check.stdout.includes('mismatch(es) found')) return null;
  const flags = new Map();
  for (const [,slug,key] of check.stdout.matchAll(/^MISMATCH\s+([a-z0-9-]+)\s+(drums|cymbals|sticks|heads|hardware|electronics)\s+/gm)) {
    if (!flags.has(slug)) flags.set(slug,new Set());
    flags.get(slug).add(key);
  }
  return flags;
}

function contentLead(targets, flags, rigs) {
  for (const {path,name} of targets) {
    const [,section,slug] = path.split('/');
    if (!slug) continue;
    if (section === 'drummer' && flags?.has(slug))
      return name + ' · possible ' + [...flags.get(slug)].join('/') +
        ' conflict. Check the profile and endorsements against a dated interview before changing either.';
    if (section === 'guitar' && rigs[slug]?.length === 1)
      return name + ' · one documented rig. Look for another dated session or tour and verify its guitar, amp and pedals.';
  }
}

function source(client, inspection, siteUrl) {
  const inspections = new Map();
  let flags;
  async function checkContent(targets) {
    if (flags === undefined && targets.some(t => t.path.startsWith('/drummer/'))) flags = drumChecks();
    const { rigs } = await import('../../lib/guitar/rigs.js');
    return contentLead(targets, flags, rigs);
  }
  async function rows(section, window, dimensions) {
    const { data } = await client.searchanalytics.query({ siteUrl, requestBody: {
      ...window, dataState: 'final', type: 'web', ...filter(section), dimensions, rowLimit: limit,
    } }, options);
    if (!data || (data.rows !== undefined && !Array.isArray(data.rows))) throw Error('Invalid report');
    const result = new Map();
    for (const row of data.rows || []) {
      const key = row.keys?.[0];
      if (typeof key !== 'string' || !key || result.has(key) ||
          ![row.clicks, row.impressions].every(n => Number.isSafeInteger(n) && n >= 0) ||
          !Number.isFinite(row.position) || row.position < 0) throw Error('Invalid detail row');
      result.set(key, row);
    }
    return result;
  }
  async function totals(section, window) {
    const { data } = await client.searchanalytics.query({ siteUrl, requestBody: {
      ...window, dataState: 'final', type: 'web', ...filter(section), dimensions: [], rowLimit: 1,
    } }, options);
    if (!data || (data.rows !== undefined && !Array.isArray(data.rows))) return null;
    const row = data.rows?.[0];
    if (!row) {
      // A filtered zero is meaningful only if the property actually reported each day.
      const property = await client.searchanalytics.query({ siteUrl, requestBody: {
        ...window, dataState: 'final', type: 'web', dimensions: ['date'], rowLimit: 7,
      } }, options);
      const dates = new Set(property.data?.rows?.map(r => r.keys?.[0]));
      if (Array.from({length:7}, (_, i) => shift(window.startDate, i)).some(d => !dates.has(d))) return null;
      return { impressions: 0, clicks: 0 };
    }
    return [row.clicks, row.impressions].every(n => Number.isSafeInteger(n) && n >= 0) ? row : null;
  }
  function inspect(path) {
    if (!inspections.has(path)) inspections.set(path, inspectOne(inspection, siteUrl, path));
    return inspections.get(path);
  }
  return { rows, totals, inspect, catalogue, checkContent };
}

async function inspectOne(inspection, siteUrl, path) {
  try {
    const inspectionUrl = base + path;
    const { data } = await inspection.urlInspection.index.inspect({
      requestBody: { siteUrl, inspectionUrl, languageCode: 'en-US' },
    }, options);
    const r = data.inspectionResult.indexStatusResult;
    if (r.robotsTxtState === 'DISALLOWED' || r.pageFetchState === 'BLOCKED_ROBOTS_TXT')
      return 'check the robots.txt block';
    if (/^BLOCKED_BY_/.test(r.indexingState)) return 'verify and remove any accidental noindex';
    if (r.pageFetchState === 'SOFT_404') return 'check the soft 404 and restore the page content';
    if (['NOT_FOUND','SERVER_ERROR','REDIRECT_ERROR','ACCESS_DENIED','BLOCKED_4XX'].includes(r.pageFetchState))
      return 'fix the failed fetch or redirect and retest';
    if (r.googleCanonical && r.googleCanonical !== inspectionUrl)
      return 'check Google’s different canonical against internal links and the sitemap';
    if (r.verdict === 'FAIL' || r.verdict === 'NEUTRAL') return 'check the exclusion in URL Inspection before editing';
    if (r.verdict === 'PASS') return 'indexed';
  } catch { /* No request or response text in logs or Telegram. */ }
  return 'unknown';
}

const sum = (rows, key) => [...rows.values()].reduce((s, r) => s + r[key], 0);
function position(rows) {
  const count = sum(rows, 'impressions');
  if (!count) return 'n/a';
  return fmt([...rows.values()].reduce((s, r) => s + r.impressions * r.position, 0) / count);
}

function pageData(pair, totals, weeks, section, names, metric) {
  const [before, after] = pair;
  if (pair.some((rows,i) => !rows.size && totals[i].impressions > 0)) return null;
  // Never infer disappearing pages from a truncated table or filtered-out URL.
  const complete = pair.map((rows, i) => rows.size < limit &&
    ['impressions','clicks'].every(k => sum(rows, k) === totals[i][k]));
  const known = new Map();
  const pattern = new RegExp(section.path);
  for (const [i, rows] of pair.entries()) {
    for (const [url, row] of rows) {
      const u = new URL(url);
      const path = u.pathname.replace(/\/$/, '');
      if (u.origin !== base || !pattern.test(path) || !names.has(path)) continue;
      if (!known.has(path)) known.set(path, [null,null]);
      const sides = known.get(path);
      sides[i] ??= { clicks:0, impressions:0 };
      for (const k of ['clicks','impressions']) sides[i][k] += row[k];
    }
  }
  const visible = [];
  for (const [path, [a,b]] of known) {
    if ((!a && !complete[0]) || (!b && !complete[1])) continue;
    const loss = k => (a?.[k] ?? 0) / weeks - (b?.[k] ?? 0);
    visible.push({ path, name:names.get(path), clicks:loss('clicks'), impressions:loss('impressions') });
  }
  const losses = k => visible.filter(r => r[k] > 0).sort((a,b) => b[k] - a[k]);
  const top = losses(metric).slice(0, 3);
  const clicks = losses('clicks')[0];
  const lines = [];
  if (complete.every(Boolean)) lines.push('Avg position ' + position(before) + ' → ' + position(after));
  else lines.push('Partial page sample');
  if (top.length) lines.push('Lost ' + metric + ' · ' + top.map(r => r.name + ' −' + fmt(r[metric])).join(', '));
  else lines.push('No comparable artist losses identified');
  if (metric === 'impressions' && clicks) lines.push('Most clicks lost · ' + clicks.name + ' −' + fmt(clicks.clicks));
  const targets = [...new Set([...top, clicks].filter(Boolean))];
  return { lines, targets, top };
}

function intent(q, artistNames) {
  const clean = norm(q);
  if (artistNames.has(clean)) return 'artist names';
  if (/\b(?:19|20)\d{2}\b|\b(live|studio|tour|album|era|recording)\b/.test(clean)) return 'eras and sessions';
  if (/\b(amps?|amplifiers?|pedals?|effects?|cabs?|cabinets?|processors?|distortion|delay|overdrive)\b/.test(clean))
    return 'amps and effects';
  if (/\b(drums?|drumkits?|kits?|snares?|sticks?|cymbals?|guitars?|pickups?|gear|rigs?|setups?|strings?|tone|tuning)\b/.test(clean))
    return 'gear';
  return 'other searches';
}

function searchData(pair, weeks, section, names) {
  const pattern = new RegExp(section.path);
  const artists = new Set([...names].filter(([p]) => pattern.test(p)).map(([,name]) => norm(name)));
  const counts = new Map();
  let exposure = 0, weighted = 0;
  for (const [i,rows] of pair.entries()) {
    for (const [q,r] of rows) {
      const key = intent(q, artists);
      if (!counts.has(key)) counts.set(key,[0,0]);
      counts.get(key)[i] += r.impressions / (i ? 1 : weeks);
      if (i || !pair[1].has(q)) continue;
      const repeat = pair[1].get(q);
      const weight = Math.min(r.impressions / weeks, repeat.impressions);
      weighted += weight * (repeat.position - r.position);
      exposure += weight;
    }
  }
  if (pair.some(rows => !rows.size)) return { lines:['Insufficient reported searches for comparison'] };
  const [topic, numbers] = [...counts].filter(([, [a,b]]) => a > b)
    .sort(([,a],[,b]) => (b[0]-b[1]) - (a[0]-a[1]))[0] || [];
  const lines = [];
  if (topic) lines.push('Reported searches only · ' + topic + ' ' + fmt(numbers[0]) + ' → ' +
    (numbers[1] ? fmt(numbers[1]) + ' impressions' : 'no rows shown'));
  else lines.push('No clear loss in reported search groups');
  const change = exposure >= 20 ? weighted / exposure : null;
  if (change !== null) lines.push('Repeated searches · position ' +
    (Math.abs(change) < 0.1 ? 'stable' : fmt(Math.abs(change)) + (change > 0 ? ' worse' : ' better')));
  return { lines, topic, change };
}

function recommendation(section, pages, search, before, now) {
  const drums = section.name.startsWith('Drum');
  if (section.name === 'Drum directory' || pages?.top[0]?.path === '/guitar')
    return 'Check directory links, canonicals and the crawlable artist list.';
  if (before.clicks >= 5 && now.impressions >= 50 && now.impressions >= before.impressions * 0.85 &&
      now.clicks / now.impressions < before.clicks / before.impressions * 0.8)
    return 'Check the title and snippet against the gear question. Test one accurate title on the top click loser.';
  if (search?.topic === 'artist names' && !(search.change > 2))
    return 'Compare demand for these artists against repeat rankings. Check the lead answers who played what and when.';
  if (search?.topic === 'amps and effects' && !drums)
    return 'Verify the amp, pedals and signal order against a dated rig rundown. Separate studio and live use.';
  if (search?.topic === 'eras and sessions' || search?.topic === 'gear' || search?.change > 2)
    return drums ? 'Check the losing kit against a dated source. Clarify snare, cymbals and changes by era.'
      : 'Check the exact guitar, amp and pedals against a dated source. Distinguish studio and live rigs.';
  return 'Compare repeat searches and demand next week before changing titles or navigation.';
}

async function investigate(group, services) {
  const { section, windows, totals, weeks, metric } = group;
  const before = { clicks:totals[0].clicks / weeks, impressions:totals[0].impressions / weeks };
  const now = totals[1];
  const title = section.name + ' · ' + windows[0].startDate + '–' + windows[0].endDate +
    (weeks > 1 ? ' weekly avg' : '') + ' vs ' + windows[1].startDate + '–' + windows[1].endDate;
  const lines = [title, 'Clicks ' + fmt(before.clicks) + ' → ' + now.clicks + ' · impressions ' +
    fmt(before.impressions) + ' → ' + now.impressions + ' · CTR ' + ratio(before) + ' → ' + ratio(now)];
  const pair = key => Promise.all(windows.map(window => services.rows(section, window, [key])));
  const [catalog, pages, queries] = await Promise.allSettled([services.catalogue(), pair('page'), pair('query')]);
  let page, search;
  if (catalog.status === 'fulfilled') {
    const names = catalog.value;
    if (pages.status === 'fulfilled') page = pageData(pages.value, totals, weeks, section, names, metric);
    if (queries.status === 'fulfilled') search = searchData(queries.value, weeks, section, names);
  }
  lines.push(...(page?.lines || ['Page data unavailable']), ...(search?.lines || ['Search groups unavailable']));
  const checks = await Promise.all((page?.targets || []).map(async r => ({ ...r, status:await services.inspect(r.path) })));
  const issue = checks.find(r => !['unknown','indexed'].includes(r.status));
  const unknown = checks.filter(r => r.status === 'unknown').length;
  if (checks.length) lines.push('Google index · ' + checks.filter(r => r.status === 'indexed').length +
    '/' + checks.length + ' confirmed' + (unknown ? ' · ' + unknown + ' unknown' : ''));
  const lead = !issue && checks.length && await services.checkContent(checks).catch(() => null);
  const action = issue ? issue.name + ' — ' + issue.status + '.' :
    lead || recommendation(section,page,search,before,now);
  lines.push('Next · ' + (unknown && !issue ? 'Verify indexing first. ' : '') + action);
  return { text:lines.join('\n'), partial:!page || !search || checks.some(r => r.status === 'unknown') };
}

module.exports = { source, contentLead, filter, investigate };
