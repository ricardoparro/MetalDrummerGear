// Only report fixed labels, match flags and a validated UTC timestamp.
// Search terms, paths and API errors must never reach the Actions log.
const fs = require('node:fs');
const path = require('node:path');
const { sections, windows } = require('./instrument-metrics.cjs');

function requireData(ok) {
  if (!ok) throw new Error('Incomplete or unexpected metrics');
}

function parse(text) {
  const chunks = text.split(/^## /m);
  const [header,ga,search,lanes] = chunks;
  requireData(chunks.length === 4 && ga.startsWith('GA4 — Audience\n') &&
    search.startsWith('Search Console — Search performance\n') &&
    lanes.startsWith('Instrument performance\n') && !text.includes('data unavailable:'));
  const stamp = header.match(/last run (\d{4}-\d\d-\d\d \d\d:\d\d) UTC\*/)?.[1];
  const at = Date.parse(stamp?.replace(' ','T') + ':00Z');
  requireData(Number.isFinite(at));
  for (const [part,names] of [[ga,['Active users','Sessions','Page views']], [search,['Impressions','Clicks']]]) {
    const table = part.split('\n\n')[0].split('\n');
    for (const name of names) {
      const prefix = '| ' + name + ' | ';
      const rows = table.filter(line => line.startsWith(prefix));
      requireData(rows.length === 1 && /^(?:\d+|\d{1,3}(?:,\d{3})+) \|$/.test(rows[0].slice(prefix.length)));
    }
  }
  const [range] = windows(n => new Date(at - n*86400000).toISOString().slice(0,10));
  requireData(lanes.split('\n')[1].startsWith(range.startDate + ' – ' + range.endDate + ' '));
  const lines = lanes.split('\n');
  for (const {name} of sections) {
    const rows = lines.filter(line => line.startsWith('| ' + name + ' | '));
    requireData(rows.length === 1);
    const cells = rows[0].split('|').slice(2,-1).map(s => s.trim());
    requireData(rows[0].endsWith('|') && cells.length === 6 && cells.every(x => /^\d+$/.test(x)));
  }
  requireData(/^Homepage selections • drums \d+ • guitar \d+$/m.test(lanes));
  for (const name of ['Drummer profiles','Guitar']) {
    requireData(lines.filter(line => line === '### ' + name + ' discovery').length === 1);
  }
  return {at,ga,search,lanes};
}

function compare(previous, fresh, start, end) {
  const current = parse(fresh);
  if (!(start <= end && end - start <= 8*60000 && current.at <= end && current.at + 60000 > start))
    throw new Error('Report outside this refresh window');
  const result = {refreshedAt:new Date(current.at).toISOString()};
  let prior;
  try { prior = parse(previous); } catch { return {...result,baselineAvailable:false}; }
  requireData(prior.at <= current.at);
  return {...result,baselineAvailable:true,sameGA4:prior.ga === current.ga,
    sameGSC:prior.search === current.search,sameInputs:prior.lanes === current.lanes};
}

if (require.main === module) {
  try {
    const dir = process.argv[2];
    const before = fs.readFileSync(path.join(__dirname,'../ceo/metrics.md'),'utf8');
    const fresh = fs.readFileSync(path.join(dir,'ceo/metrics.md'),'utf8');
    const start = Number(fs.readFileSync(path.join(dir,'start'),'utf8'))*1000;
    console.log('Verified refresh',JSON.stringify(compare(before,fresh,start,Date.now())));
  } catch {
    console.error('Metrics rehearsal failed. Verify data availability, reporting windows and format.');
    process.exitCode = 1;
  }
}

module.exports = { compare };
