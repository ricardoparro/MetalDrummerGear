#!/usr/bin/env node
/**
 * Generates DIGEST.md — a snapshot of agent activity + business metrics
 * covering the last ~12h. Runs at 08:00 and 19:00 UTC.
 *
 * Reads:
 *   - GitHub REST API (issues, PRs, commits, workflow runs)
 *   - .agents/ceo/metrics.md (GA4 + GSC, populated by fetch-metrics.cjs)
 *   - .agents/ceo/decisions-log.md (recent decisions)
 *
 * Writes:
 *   - DIGEST.md at repo root on main
 *   - .agents/digest/history/YYYY-MM-DD-HH.md (timestamped archive)
 *
 * Pushes:
 *   - Short version to Telegram if TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID set.
 *
 * Required env:
 *   GITHUB_TOKEN, GITHUB_REPOSITORY (auto in Actions)
 * Optional env:
 *   DIGEST_BRANCH (default 'digest') — used only for the Telegram link.
 *   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 */

const { postToTelegram } = require('./telegram.cjs');
const statusReport = require('./project-status.cjs');
const fs = require('fs');
const path = require('path');
const https = require('https');
const { setTimeout: delay } = require('node:timers/promises');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const METRICS_FILE = path.join(REPO_ROOT, '.agents/ceo/metrics.md');
const DECISIONS_LOG = path.join(REPO_ROOT, '.agents/ceo/decisions-log.md');
const DIGEST_FILE = path.join(REPO_ROOT, 'DIGEST.md');
const HISTORY_DIR = path.join(REPO_ROOT, '.agents/digest/history');
const GSC_HIST_DIR = path.join(REPO_ROOT, '.agents/seo/gsc-history');       // L1 verifier snapshots
const IDX_HIST_DIR = path.join(REPO_ROOT, '.agents/seo/indexation-history'); // L3 verifier snapshots
const PERF_HIST_DIR = path.join(REPO_ROOT, '.agents/seo/perf-history');     // L4 verifier snapshots
const REFERRAL_HIST_DIR = path.join(REPO_ROOT, '.agents/seo/referral-domains-history'); // backlink-signal snapshots
const BACKLINKS_MANUAL_LOG = path.join(REPO_ROOT, '.agents/seo/backlinks-manual-log.json'); // hand-entered GSC Links checks

const WINDOW_HOURS = 12;
const WINDOW_MS = WINDOW_HOURS * 3600 * 1000;
const now = new Date();
const since = new Date(now.getTime() - WINDOW_MS);
const sinceIso = since.toISOString();

// Retry only individual read-only GitHub lookups, never the digest or its delivery.
const retryableReads = new Set([502, 503, 504, 'ECONNRESET', 'ETIMEDOUT', 'EAI_AGAIN']);

function readOnce(urlPath, token, request) {
  return new Promise((resolve, reject) => {
    const req = request({
      method: 'GET',
      hostname: 'api.github.com',
      path: urlPath,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'metalforge-digest/1.0',
      },
    }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => body += c);
      res.on('error', reject);
      res.on('aborted', () => reject(Object.assign(new Error('GitHub response interrupted'), { code: 'ECONNRESET' })));
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try { resolve(body ? JSON.parse(body) : null); }
          catch { reject(new Error('Malformed GitHub response')); }
        } else {
          // No response text in Actions logs. Respect a server-requested pause.
          reject(Object.assign(new Error(`GH GET ${urlPath} → ${res.statusCode}`), {
            code: res.statusCode, retryAfter: res.headers['retry-after'],
          }));
        }
      });
    });
    req.setTimeout(15000, () => req.destroy(Object.assign(new Error('GitHub timed out'), { code: 'ETIMEDOUT' })));
    req.on('error', reject);
    req.end();
  });
}

async function githubGet(urlPath, {
  token = process.env.GITHUB_TOKEN, request = https.request, sleep = delay,
} = {}) {
  if (!token) throw new Error('GITHUB_TOKEN missing');
  for (let attempt = 0; ; attempt++) {
    try {
      return await readOnce(urlPath, token, request);
    } catch (error) {
      if (attempt >= 2 || !retryableReads.has(error.code)) throw error;
      let wait = 1000 * (2 ** attempt);
      if (error.retryAfter !== undefined) {
        if (!/^[0-5]$/.test(error.retryAfter)) throw error;
        wait = Math.max(wait, Number(error.retryAfter) * 1000);
      }
      await sleep(wait);
    }
  }
}

async function ghPaginated(urlPath, max = 200) {
  const out = [];
  let page = 1;
  while (out.length < max) {
    const sep = urlPath.includes('?') ? '&' : '?';
    const data = await githubGet(`${urlPath}${sep}per_page=100&page=${page}`);
    if (!Array.isArray(data) || data.length === 0) break;
    out.push(...data);
    if (data.length < 100) break;
    page++;
  }
  return out.slice(0, max);
}

function withinWindow(iso) {
  return iso && new Date(iso).getTime() >= since.getTime();
}

async function collectGitHubData() {
  const repo = process.env.GITHUB_REPOSITORY || 'ricardoparro/MetalDrummerGear';

  const openAiFix = await ghPaginated(`/repos/${repo}/issues?state=open&labels=ai-fix`);
  const openSeoProposal = await ghPaginated(`/repos/${repo}/issues?state=open&labels=seo-proposal`);
  const openHumanFounder = await ghPaginated(`/repos/${repo}/issues?state=open&labels=human-founder`);
  const openBrokenVideo = await ghPaginated(`/repos/${repo}/issues?state=open&labels=broken-video`);
  const openEventContent = await ghPaginated(`/repos/${repo}/issues?state=open&labels=event-content`);

  const closedRecently = await ghPaginated(`/repos/${repo}/issues?state=closed&since=${sinceIso}`);
  const closedIssues = closedRecently.filter(i => !i.pull_request && withinWindow(i.closed_at));

  const allOpenPRs = (await ghPaginated(`/repos/${repo}/pulls?state=open&sort=created&direction=desc`));
  const openPRs = allOpenPRs.filter(p => p.state === 'open');
  const recentlyClosedPRs = (await ghPaginated(`/repos/${repo}/pulls?state=closed&sort=updated&direction=desc`, 100))
    .filter(p => p.merged_at && withinWindow(p.merged_at));

  const commits = await ghPaginated(`/repos/${repo}/commits?sha=main&since=${sinceIso}`, 100);

  const workflowRuns = await githubGet(`/repos/${repo}/actions/runs?created=>=${sinceIso.split('T')[0]}&per_page=100`);
  const runsInWindow = (workflowRuns?.workflow_runs || []).filter(r => withinWindow(r.created_at));

  return {
    openAiFix, openSeoProposal, openHumanFounder, openBrokenVideo, openEventContent,
    closedIssues, openPRs, recentlyClosedPRs, commits, runsInWindow,
  };
}

function parseMetricsMd(text = fs.existsSync(METRICS_FILE) ? fs.readFileSync(METRICS_FILE, 'utf8') : '') {
  if (!text) return { available: false };
  const ga4Available = !text.includes('GA4 data unavailable');
  const gscAvailable = !text.includes('GSC data unavailable');
  const grab = (label) => {
    const re = new RegExp(`\\|\\s*${label}\\s*\\|\\s*([0-9.,%]+s?)\\s*\\|`);
    const m = text.match(re);
    return m ? m[1] : null;
  };
  return {
    available: true,
    updated: text.match(/last run (\d{4}-\d{2}-\d{2} \d\d:\d\d) UTC/)?.[1]?.replace(' ', 'T')?.concat('Z'),
    instruments: text.match(/## Instrument performance[\s\S]*?(?=### Drummer profiles)/)?.[0].trim(),
    ga4Available,
    gscAvailable,
    activeUsers: grab('Active users'),
    sessions: grab('Sessions'),
    pageViews: grab('Page views'),
    engagementRate: grab('Engagement rate'),
    impressions: grab('Impressions'),
    clicks: grab('Clicks'),
    ctr: grab('CTR'),
    position: grab('Avg position'),
  };
}

// Parse "276" / "1,234" / "2.4%" → number (or null).
function parseNum(s) {
  if (s == null) return null;
  const n = parseFloat(String(s).replace(/[,%\s]/g, ''));
  return Number.isFinite(n) ? n : null;
}

// Revenue trajectory ESTIMATE. metrics.md is a 7-day window, so project ×30/7.
// AdSense revenue is modeled as pageviews × RPM until the AdSense Management API
// is connected (real revenue needs that credential). Tunables via env:
//   DIGEST_AD_RPM_EUR         €/1000 pageviews (default 3 — niche display range)
//   DIGEST_REVENUE_TARGET_EUR monthly goal to track toward (default 1000)
function estimateRevenue(metrics) {
  const rpm = parseFloat(process.env.DIGEST_AD_RPM_EUR || '3');
  const target = parseFloat(process.env.DIGEST_REVENUE_TARGET_EUR || '1000');
  const pv7 = parseNum(metrics && metrics.pageViews);
  if (!pv7 || pv7 <= 0) return { available: false, rpm, target };
  const monthlyPv = Math.round((pv7 * 30) / 7);
  const adMo = (monthlyPv * rpm) / 1000;
  const pctToTarget = target > 0 ? (adMo / target) * 100 : 0;
  const pvNeeded = rpm > 0 ? Math.round((target / rpm) * 1000) : null;
  const multiple = pvNeeded && monthlyPv ? pvNeeded / monthlyPv : null;
  return { available: true, rpm, target, monthlyPv, adMo, pctToTarget, pvNeeded, multiple };
}

// ---------------------------------------------------------------------------
// Improvement loops (L1/L2/L3/L4 verifiers) — surface whether the loops are
// moving real KPIs, over time, so "is it working?" is answerable at a glance.
//   L1 organic  ← .agents/seo/gsc-history/<date>.json      (committed weekly)
//   L2 AI cites ← the `llm-citations` umbrella issue body   (already fetched)
//   L3 index    ← .agents/seo/indexation-history/<date>.json (committed weekly)
//   L4 perf     ← .agents/seo/perf-history/<date>.json      (committed biweekly)
// ---------------------------------------------------------------------------
function twoNewestSnapshots(dir) {
  try {
    const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
    return files.slice(-2).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  } catch { return []; }
}
function summariseGsc(snap) {
  if (!snap || !snap.queries) return null;
  const qs = Object.values(snap.queries);
  const impressions = qs.reduce((a, q) => a + (q.impressions || 0), 0);
  const clicks = qs.reduce((a, q) => a + (q.clicks || 0), 0);
  const avgPos = impressions ? qs.reduce((a, q) => a + (q.position || 0) * (q.impressions || 0), 0) / impressions : 0;
  return { queries: qs.length, impressions, clicks, ctr: impressions ? clicks / impressions : 0, avgPos };
}
function summariseIdx(snap) {
  if (!snap || !snap.byUrl) return null;
  const vals = Object.values(snap.byUrl);
  const c = (k) => vals.filter(v => v.class === k).length;
  // Post-rotation snapshots tag each URL sentinel/rotating; the sentinel subset
  // is the only WoW-comparable trend. Pre-rotation snapshots have no groups.
  const sent = vals.filter(v => v.group === 'sentinel');
  return {
    inspected: vals.length, sitemap: snap.sitemapUrlCount,
    indexed: c('indexed'), crawledNot: c('crawled-not-indexed'), discoveredNot: c('discovered-not-indexed'), unknown: c('unknown'),
    sentInspected: sent.length || null,
    sentIndexed: sent.length ? sent.filter(v => v.class === 'indexed').length : null,
    earning: snap.earningPages ? snap.earningPages.inSitemap : null,
    earningWindow: snap.earningPages ? snap.earningPages.windowDays : null,
  };
}
// L4 thresholds + chronic detection come from the loop itself so the digest can
// never disagree with the umbrella issue (check-performance.cjs guards its entry
// point with require.main, so requiring it here runs nothing).
const L4 = require('./check-performance.cjs');
function summarisePerf(snap, previous) {
  if (!snap?.byUrl || typeof snap.generatedAt !== 'string' || !Number.isFinite(Date.parse(snap.generatedAt))) return null;
  // Homepage key must match HOMEPAGE_URL in check-performance.cjs.
  const home = snap.byUrl[L4.HOMEPAGE_URL];
  if (!home || Object.keys(snap.byUrl).length !== L4.URLS.length ||
      !L4.URLS.every(({url}) => {
        const row = snap.byUrl[url];
        return Number.isFinite(row?.performanceScore) && row.performanceScore >= 0 &&
          row.performanceScore <= 100 && Number.isFinite(row.lcp) && row.lcp > 0;
      })) return null;
  const chronic = L4.detectChronic(snap.byUrl);   // worst-first
  const worst = chronic[0] ? {
    label: chronic[0].label,
    score: chronic[0].curr.performanceScore,
    lcp: chronic[0].curr.lcp,
  } : null;
  return {
    at: snap.generatedAt,
    regressions: L4.detectRegressions(previous?.byUrl, snap.byUrl).length,
    urls: Object.keys(snap.byUrl).length,
    homepageScore: home.performanceScore,
    homepageTbt: home.tbt,
    chronicCount: chronic.length,
    worst,
  };
}
function performanceWarning({l4, l4prev}, now) {
  const time = Date.parse(l4?.at);
  if (!Number.isFinite(time) || time > now.getTime()) return 'Lighthouse audit unavailable or incomplete';
  const date = new Date(time).toISOString().slice(0,10);
  // The verifier runs on the 1st and 15th. The longest gap is 17 days.
  if (now - time > 18 * 86400000) return `Last Lighthouse audit is stale · ${date}`;
  if (!l4.regressions && !l4.chronicCount) return null;
  const score = l4prev ? `${l4prev.homepageScore} → ${l4.homepageScore}` : l4.homepageScore;
  return [`Lighthouse${l4.runId ? ' recheck' : ''} ${date}`, `homepage ${score}`,
    l4.regressions && `${l4.regressions} regressed`,
    l4.chronicCount && `${l4.chronicCount}/${l4.urls} slow pages`].filter(Boolean).join(' · ');
}
function summariseReferral(snap) {
  if (!snap || !snap.domains) return null;
  return {
    totalDomains: snap.totalDomains,
    newDomains: snap.newDomainsThisRun || [],
    top: [...snap.domains].sort((a, b) => b.sessions - a.sessions).slice(0, 5),
    windowDays: snap.windowDays,
  };
}
// Latest hand-entered GSC Links check, if the founder has logged one. See
// .agents/seo/backlinks-manual-log.json for the how-to-update note.
function latestManualBacklinkEntry() {
  try {
    const data = JSON.parse(fs.readFileSync(BACKLINKS_MANUAL_LOG, 'utf8'));
    const entries = data.entries || [];
    return entries.length ? entries[entries.length - 1] : null;
  } catch { return null; }
}
function l2FromIssues(gh) {
  const u = (gh.openSeoProposal || []).find(i => (i.labels || []).some(l => (l.name || l) === 'llm-citations'));
  if (!u || !u.body) return null;
  const m = u.body.match(/(\d+)\s*total\s*—\s*✅\s*\*\*(\d+)\*\*\s*cite us\s*\|\s*❌\s*\*\*(\d+)\*\*/);
  if (!m) return null;
  return { total: +m[1], cited: +m[2], notCited: +m[3], issue: u.number };
}
// A reviewed recheck can update the digest without overwriting the scheduled
// snapshot or changing the next fortnight's comparison. New schedules always
// supersede older rechecks. Keep the aggregate results only, never raw logs.
function performancePair(scheduled, recheck) {
  const latest = scheduled.at(-1);
  const verified = Number.isSafeInteger(recheck?.runId) && recheck.runId > 0 &&
    summarisePerf(latest) && summarisePerf(recheck) &&
    Date.parse(recheck.generatedAt) > Date.parse(latest.generatedAt);
  if (!verified) return scheduled.map((snap,i) => summarisePerf(snap, scheduled[i-1]));
  // Show improvement since the alert. For the regression threshold use
  // the same baseline as the verifier, even when both runs are today.
  const baseline = scheduled.find(s => typeof s?.generatedAt === 'string' &&
    s.generatedAt.slice(0,10) + '.json' === recheck.prevHistoryFile) || latest;
  const rows = L4.URLS.map(({url,label}) => ({
    url, label, before: latest.byUrl[url].performanceScore, after: recheck.byUrl[url].performanceScore,
    beforeLcp: latest.byUrl[url].lcp, afterLcp: recheck.byUrl[url].lcp,
  }));
  return [summarisePerf(latest), {
    ...summarisePerf(recheck, baseline), runId: recheck.runId, rows,
    baselineDate: baseline.generatedAt.slice(0,10),
  }];
}

function verificationNote({l4, l4prev}) {
  if (!l4?.runId || !l4prev) return null;
  const time = new Date(l4.at).toISOString().slice(0,16).replace('T', ' ');
  const lower = l4.rows.filter(r => r.after < r.before).length;
  return [
    `Lighthouse recheck ${time} UTC · homepage ${l4prev.homepageScore} → ${l4.homepageScore}`,
    `${l4.chronicCount}/${l4.urls} slow · ${l4.regressions} regressions vs ${l4.baselineDate}`,
    lower && `${lower} lower scores vs the last scheduled check`,
  ].filter(Boolean).join(' · ');
}

// Collect the current + previous observations, where available.
function improvementLoops(gh) {
  const g = twoNewestSnapshots(GSC_HIST_DIR).map(summariseGsc);
  const i = twoNewestSnapshots(IDX_HIST_DIR).map(summariseIdx);
  const recheckFile = path.join(PERF_HIST_DIR, 'verified.json');
  let recheck;
  try { recheck = JSON.parse(fs.readFileSync(recheckFile, 'utf8')); }
  catch { /* No verified follow-up. Keep the scheduled audit. */ }
  const f = performancePair(twoNewestSnapshots(PERF_HIST_DIR), recheck);
  return {
    l1: g.length ? g[g.length - 1] : null,
    l1prev: g.length > 1 ? g[0] : null,
    l3: i.length ? i[i.length - 1] : null,
    l3prev: i.length > 1 ? i[0] : null,
    l2: l2FromIssues(gh),
    l4: f.length ? f[f.length - 1] : null,
    l4prev: f.length > 1 ? f[0] : null,
  };
}
function backlinkSignal() {
  const r = twoNewestSnapshots(REFERRAL_HIST_DIR).map(summariseReferral);
  return {
    auto: r.length ? r[r.length - 1] : null,
    autoPrev: r.length > 1 ? r[0] : null,
    manual: latestManualBacklinkEntry(),
  };
}
// "(+3)" / "(−2)" / "(±0)" — raw delta; caller notes direction meaning.
function dlt(cur, prev, digits = 0) {
  if (prev == null || cur == null) return '';
  const d = cur - prev;
  if (Math.abs(d) < (digits ? 0.05 : 0.5)) return ' (±0)';
  return ` (${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(digits)})`;
}
const pctStr = (x) => `${(x * 100).toFixed(1)}%`;

// ---------------------------------------------------------------------------
// Event pipeline — upcoming entries from the verified events calendar, with
// filed-issue status (Event Scanner, scan-events.cjs). Deterministic reuse of
// the scanner's own date/significance logic so digest and scanner never drift.
// ---------------------------------------------------------------------------
const EVENTS_CAL = path.join(REPO_ROOT, '.agents/events-calendar.json');
function upcomingEvents(gh, horizonDays = 67) {
  let scanner, cal;
  try {
    scanner = require('./scan-events.cjs');
    cal = JSON.parse(fs.readFileSync(EVENTS_CAL, 'utf8'));
  } catch { return []; }
  const out = [];
  for (const ev of cal.events || []) {
    const occ = scanner.nextOccurrence(ev, now);
    if (!occ || occ.daysUntil > horizonDays) continue;
    if (scanner.significance(ev, occ.anniversary) === null) continue;
    const marker = scanner.MARKER(ev.id, occ.occurrenceYear);
    const issue = (gh.openEventContent || []).find((i) => (i.body || '').includes(marker));
    out.push({ subject: ev.subject, kind: ev.kind, anniversary: occ.anniversary, daysUntil: occ.daysUntil, issue: issue ? issue.number : null });
  }
  return out.sort((a, b) => a.daysUntil - b.daysUntil);
}

function extractDecisionsSince() {
  if (!fs.existsSync(DECISIONS_LOG)) return [];
  const text = fs.readFileSync(DECISIONS_LOG, 'utf8');
  const today = now.toISOString().split('T')[0];
  const yest = new Date(now.getTime() - 24 * 3600 * 1000).toISOString().split('T')[0];
  const lines = text.split('\n');
  const headings = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^## /.test(lines[i]) && (lines[i].includes(today) || lines[i].includes(yest))) {
      headings.push(lines[i].replace(/^##\s*/, '').slice(0, 120));
    }
  }
  return headings.slice(0, 6);
}

function classifyAgentRuns(runs) {
  const byWorkflow = {};
  for (const r of runs) {
    const key = r.name || r.workflow_id;
    if (!byWorkflow[key]) byWorkflow[key] = { total: 0, success: 0, failure: 0 };
    byWorkflow[key].total++;
    if (r.conclusion === 'success') byWorkflow[key].success++;
    else if (r.conclusion === 'failure' || r.conclusion === 'cancelled' || r.conclusion === 'timed_out') byWorkflow[key].failure++;
  }
  return byWorkflow;
}

function buildMarkdown(gh, metrics, decisions, status, url, loops) {
  const stamp = now.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  const ageHours = (iso) => Math.floor((now - new Date(iso)) / 3600000);

  const lines = [];
  lines.push(`# MetalForge — Digest`);
  lines.push('');
  lines.push(`*Generated ${stamp} · Window: last ${WINDOW_HOURS}h*`);
  lines.push('');
  lines.push('---');
  lines.push('');

  lines.push(...statusReport.markdown(status, url));
  lines.push(`## 🚦 Pipeline health (last ${WINDOW_HOURS}h)`);
  lines.push('');
  lines.push('| Metric | Value |');
  lines.push('| --- | --- |');
  lines.push(`| Open \`ai-fix\` issues | **${gh.openAiFix.length}** |`);
  lines.push(`| Open \`seo-proposal\` issues | ${gh.openSeoProposal.length} |`);
  lines.push(`| Open \`human-founder\` issues | ${gh.openHumanFounder.length} |`);
  lines.push(`| Open \`broken-video\` issues | ${gh.openBrokenVideo.length} |`);
  lines.push(`| Open PRs | ${gh.openPRs.length} |`);
  lines.push(`| PRs merged in window | **${gh.recentlyClosedPRs.length}** |`);
  lines.push(`| Issues closed in window | ${gh.closedIssues.length} |`);
  lines.push(`| Commits to \`main\` in window | ${gh.commits.length} |`);
  lines.push('');

  lines.push(`## 📈 Business metrics`);
  lines.push('');
  if (!metrics.available) {
    lines.push(`_metrics.md not present — agents haven't run fetch-metrics yet._`);
  } else {
    lines.push(`| Metric | Last 7d |`);
    lines.push(`| --- | --- |`);
    if (metrics.ga4Available) {
      lines.push(`| Active users | **${metrics.activeUsers || '?'}** |`);
      lines.push(`| Sessions | ${metrics.sessions || '?'} |`);
      lines.push(`| Page views | ${metrics.pageViews || '?'} |`);
      lines.push(`| Engagement rate | ${metrics.engagementRate || '?'} |`);
    } else {
      lines.push(`| GA4 | _unavailable_ |`);
    }
    if (metrics.gscAvailable) {
      lines.push(`| GSC impressions | ${metrics.impressions || '?'} |`);
      lines.push(`| GSC clicks | ${metrics.clicks || '?'} |`);
      lines.push(`| GSC CTR | ${metrics.ctr || '?'} |`);
      lines.push(`| GSC avg position | ${metrics.position || '?'} |`);
    } else {
      lines.push(`| GSC | _unavailable_ |`);
    }
  }
  lines.push('');

  if (metrics.instruments) lines.push(metrics.instruments, '');

  // Revenue trajectory (estimate) — watch the real curve toward the monthly goal.
  const rev = estimateRevenue(metrics);
  lines.push(`## 💰 Revenue trajectory (estimate)`);
  lines.push('');
  if (!rev.available) {
    lines.push('_No pageview data yet — needs GA4 metrics._');
  } else {
    lines.push(`> ⚠️ **Estimate**, not real earnings: ad revenue modeled as pageviews × €${rev.rpm}/1k RPM. Real AdSense numbers need the AdSense Management API connected. Affiliate-click tracking not wired yet.`);
    lines.push('');
    lines.push('| Metric | Value |');
    lines.push('| --- | --- |');
    lines.push(`| Est. pageviews / mo | ~${rev.monthlyPv.toLocaleString('en-US')} |`);
    lines.push(`| Est. ad revenue / mo | **~€${rev.adMo.toFixed(2)}** |`);
    lines.push(`| Progress to €${rev.target}/mo | ${rev.pctToTarget.toFixed(1)}% |`);
    lines.push(`| Pageviews/mo needed for €${rev.target} | ~${rev.pvNeeded.toLocaleString('en-US')} (${rev.multiple.toFixed(0)}× current) |`);
  }
  lines.push('');

  // Improvement loops — is the machine actually moving KPIs?
  lines.push(`## 🔬 Improvement loops — are the KPIs moving?`);
  lines.push('');
  if (!loops.l1 && !loops.l2 && !loops.l3 && !loops.l4) {
    lines.push('_No verifier snapshots yet (L1/L2/L3 run weekly, L4 runs biweekly)._');
  } else {
    lines.push('| Loop | Now | Trend |');
    lines.push('| --- | --- | --- |');
    if (loops.l1) {
      const p = loops.l1prev;
      lines.push(`| **L1 organic** (GSC, ${loops.l1.queries} tracked queries) | ${loops.l1.clicks} clicks · ${loops.l1.impressions} impr · CTR ${pctStr(loops.l1.ctr)} · avg pos ${loops.l1.avgPos.toFixed(1)} | clicks${dlt(loops.l1.clicks, p && p.clicks)} · impr${dlt(loops.l1.impressions, p && p.impressions)} · pos${dlt(loops.l1.avgPos, p && p.avgPos, 1)} _(pos ↓ = better)_ |`);
    }
    if (loops.l2) {
      lines.push(`| **L2 AI citations** (#${loops.l2.issue}) | **${loops.l2.cited}/${loops.l2.total}** queries cite metalforge.io | _refreshed weekly_ |`);
    }
    if (loops.l3) {
      const p = loops.l3prev;
      const pct = loops.l3.inspected ? Math.round((loops.l3.indexed / loops.l3.inspected) * 100) : '?';
      if (loops.l3.sentInspected) {
        const full = loops.l3.earning != null ? ` · **full site: ${loops.l3.earning} of ${loops.l3.sitemap} sitemap URLs earned impressions (${loops.l3.earningWindow}d)**` : '';
        lines.push(`| **L3 indexation** | sentinels (fixed top-${loops.l3.sentInspected}, trend-comparable): ${loops.l3.sentIndexed}/${loops.l3.sentInspected} indexed${dlt(loops.l3.sentIndexed, p && p.sentIndexed)} · rotating sample: ${loops.l3.indexed - loops.l3.sentIndexed}/${loops.l3.inspected - loops.l3.sentInspected} indexed${full} | ${loops.l3.crawledNot} rejected-quality · ${loops.l3.discoveredNot} never-crawled |`);
      } else {
        lines.push(`| **L3 indexation** (top-${loops.l3.inspected} priority URLs — a sample, NOT the whole ${loops.l3.sitemap}-URL sitemap) | ${loops.l3.indexed} of ${loops.l3.inspected} indexed (${pct}%) · ${loops.l3.crawledNot} rejected-quality · ${loops.l3.discoveredNot} never-crawled | indexed${dlt(loops.l3.indexed, p && p.indexed)} |`);
      }
    }
    if (loops.l4) {
      const p = loops.l4prev;
      const w = loops.l4.worst;
      const worstStr = w ? ` · **worst: ${w.label} — ${w.score ?? '?'} perf, LCP ${w.lcp != null ? (w.lcp / 1000).toFixed(1) : '?'}s**` : '';
      const chronicStr = loops.l4.chronicCount ? ` · ${loops.l4.chronicCount}/${loops.l4.urls} URLs chronically slow (score < ${L4.SCORE_FLOOR} or LCP > ${L4.LCP_CEILING_MS / 1000}s)` : ' · no URL below the absolute bar';
      lines.push(`| **L4 performance** (${loops.l4.urls} URLs, live site) | homepage ${loops.l4.homepageScore ?? '?'} perf · TBT ${loops.l4.homepageTbt != null ? Math.round(loops.l4.homepageTbt) : '?'}ms${worstStr}${chronicStr} | homepage score${dlt(loops.l4.homepageScore, p && p.homepageScore)} · TBT${dlt(loops.l4.homepageTbt, p && p.homepageTbt)}ms · chronic${dlt(loops.l4.chronicCount, p && p.chronicCount)} _(TBT/chronic ↓ = better)_ |`);
    }
    lines.push('');
    const l4Period = loops.l4?.runId
      ? `The [L4 recheck](${url}/actions/runs/${loops.l4.runId}) uses ${loops.l4.baselineDate} for regression alerts. The table compares the last scheduled check with the recheck`
      : 'L4 compares scheduled audits';
    lines.push(`> _L1 and L3 compare weeks. L2 tracks weekly citations. ${l4Period}._`);
    if (loops.l4?.rows) {
      lines.push('', '| Page | Score | Largest contentful paint |', '|---|---|---|');
      for (const r of loops.l4.rows) {
        lines.push(`| [${r.label}](${r.url}) | ${r.before} → ${r.after} | ${(r.beforeLcp/1000).toFixed(2)}s → ${(r.afterLcp/1000).toFixed(2)}s |`);
      }
    }
  }
  lines.push('');

  // Backlink signal — the authority-building priority (2026-07-28 strategy).
  const bl = backlinkSignal();
  lines.push('## 🔗 Backlink signal');
  lines.push('');
  if (!bl.auto && !bl.manual) {
    lines.push('_No data yet. Automated: `check-backlink-signal.yml` runs Monday. Manual: log a GSC → Links check in `.agents/seo/backlinks-manual-log.json`._');
  } else {
    if (bl.auto) {
      const dp = dlt(bl.auto.totalDomains, bl.autoPrev && bl.autoPrev.totalDomains);
      lines.push(`**Referring domains (GA4 signal, ${bl.auto.windowDays}d, clicked links only):** ${bl.auto.totalDomains}${dp}`);
      if (bl.auto.newDomains.length) {
        lines.push(`- 🆕 New this week: ${bl.auto.newDomains.slice(0, 8).join(', ')}${bl.auto.newDomains.length > 8 ? ` (+${bl.auto.newDomains.length - 8} more)` : ''}`);
      }
      if (bl.auto.top.length) {
        lines.push(`- Top sources: ${bl.auto.top.map(d => `${d.domain} (${d.sessions})`).join(' · ')}`);
      }
    }
    if (bl.manual) {
      lines.push(`**GSC Links (manual check, ${bl.manual.date}):** ${bl.manual.totalBacklinks} backlinks / ${bl.manual.referringDomains} referring domains${bl.manual.note ? ` — ${bl.manual.note}` : ''}`);
    } else {
      lines.push('_No manual GSC Links check logged yet — see `.agents/seo/backlinks-manual-log.json`._');
    }
    lines.push('');
    lines.push('> _The GA4 number counts domains that sent us a real click — it undercounts true backlinks (a link with zero clicks won\'t show) but is fully automated. GSC\'s actual Links report has no public API; the manual number above is the ground truth when logged._');
  }
  lines.push('');

  // Event pipeline — content ahead of predictable demand spikes.
  const events = upcomingEvents(gh);
  if (events.length) {
    lines.push(`## 📅 Event pipeline (next 67 days)`);
    lines.push('');
    lines.push('| Event | In | Page work |');
    lines.push('| --- | --- | --- |');
    for (const e of events) {
      const kind = e.kind === 'death-anniversary' ? 'anos' : 'º aniversário';
      lines.push(`| ${e.subject} — ${e.anniversary}${kind === 'anos' ? ' anos' : kind} | ${e.daysUntil}d | ${e.issue ? `#${e.issue} filed` : '_awaiting scanner run_'} |`);
    }
    lines.push('');
  }

  const byWorkflow = classifyAgentRuns(gh.runsInWindow);
  if (Object.keys(byWorkflow).length > 0) {
    lines.push(`## 🤖 Agent / workflow runs (last ${WINDOW_HOURS}h)`);
    lines.push('');
    lines.push('| Workflow | Total | ✅ | ❌ |');
    lines.push('| --- | --- | --- | --- |');
    for (const [name, s] of Object.entries(byWorkflow).sort((a, b) => b[1].total - a[1].total)) {
      lines.push(`| ${name} | ${s.total} | ${s.success} | ${s.failure} |`);
    }
    lines.push('');
  }

  if (decisions.length > 0) {
    lines.push(`## 🧠 Today's CEO decisions`);
    lines.push('');
    for (const d of decisions) lines.push(`- ${d}`);
    lines.push('');
  }

  if (gh.recentlyClosedPRs.length > 0) {
    lines.push(`## 📦 Shipped to main (${gh.recentlyClosedPRs.length})`);
    lines.push('');
    for (const pr of gh.recentlyClosedPRs.slice(0, 15)) {
      lines.push(`- #${pr.number} ${pr.title}`);
    }
    if (gh.recentlyClosedPRs.length > 15) lines.push(`- _+${gh.recentlyClosedPRs.length - 15} more_`);
    lines.push('');
  }

  const oldPRs = gh.openPRs.filter(p => ageHours(p.created_at) >= 24);
  const oldHuman = gh.openHumanFounder.filter(i => ageHours(i.created_at) >= 24);
  if (oldPRs.length > 0 || oldHuman.length > 0) {
    lines.push(`## 🔴 Needs attention`);
    lines.push('');
    for (const pr of oldPRs.slice(0, 5)) {
      lines.push(`- PR #${pr.number} — ${pr.title} _(open ${ageHours(pr.created_at)}h)_`);
    }
    for (const i of oldHuman.slice(0, 5)) {
      lines.push(`- 🧑 Issue #${i.number} — ${i.title} _(open ${ageHours(i.created_at)}h)_`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push(`_Next refresh: ${now.getUTCHours() < 8 || now.getUTCHours() >= 19 ? '08:00 UTC' : '19:00 UTC'}_`);
  lines.push(`_Source: \`.agents/scripts/generate-digest.cjs\` · History: \`.agents/digest/history/\`_`);
  lines.push('');
  return lines.join('\n');
}

// Count published profiles from the public directory, excluding pending releases.
async function liveGuitarCount(request = fetch) {
  try {
    const res = await request('https://metalforge.io/guitar', { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const html = await res.text();
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const list = JSON.parse(json)['@graph']?.find(n => n['@type'] === 'ItemList');
      if (Array.isArray(list?.itemListElement)) {
        const urls = list.itemListElement.map(item => item.url);
        if (urls.every(url => /^https:\/\/metalforge\.io\/guitar\/[a-z0-9-]+$/.test(url)))
          return new Set(urls).size;
      }
    }
  } catch {
    // Network or schema errors must never interrupt the rest of the report.
  }
  return null;
}

function buildTelegramText(gh, metrics, fullUrl, liveCount, status) {
  const esc = (s) => String(s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const base = fullUrl.split('/blob/')[0];
  const lines = [`<b>MetalForge · ${now.toISOString().slice(0,16).replace('T',' ')} UTC</b>`];
  if (status) {
    lines.push(`<b>${esc(status.headline)}</b> · ${esc(status.health)}`);
    if (!status.actions.length) lines.push(esc(status.next));
    for (const action of status.actions.slice(0,3)) lines.push('• ' + esc(action));
    if (status.actions.length > 3) lines.push(`+ ${status.actions.length - 3} more in the report`);
    lines.push('', `🥁 Drummers live · <b>${status.drums || 'unknown'}</b>`);
  }
  if (liveCount) {
    const goal = liveCount < 30 ? ' / 30 · goal Jan 11, 2027' : '';
    lines.push(`🎸 Guitarists live: <b>${liveCount}</b>${goal}`);
    if (status && goal) lines.push(status.pace);
  } else if (liveCount !== undefined) lines.push('Guitar directory count unavailable');
  if (status) {
    if (status.gear) lines.push(esc(status.gear));
    for (const r of status.reviews.slice(0, 3)) {
      lines.push(`• <a href="${base}/issues/${r.number}">${r.type} review #${r.number}</a> · ${r.phase}`);
    }
  }
  lines.push('', '<b>Audience · 7 days</b>');
  lines.push(metrics.ga4Available && metrics.activeUsers
    ? `${metrics.activeUsers} users · ${metrics.pageViews || '?'} views` : 'GA4 unavailable');
  lines.push(metrics.gscAvailable && metrics.clicks
    ? `${metrics.clicks} Google clicks · ${metrics.impressions || '?'} impressions` : 'Search Console unavailable');

  // Read only numeric cells from the shared digest table. Search terms
  // and paths must never become part of the Telegram HTML.
  const table = metrics.instruments || '';
  const end = table.match(/ – (\d{4}-\d{2}-\d{2}) vs/)?.[1];
  if (end) lines.push('', `<b>Drums &amp; Guitar · 7 days through ${end}</b>`);
  const early = end && end <= '2026-12-11';
  if (early) lines.push('Too early to measure guitar traffic after launch.');
  for (const name of ['Drummer profiles','Guitar']) {
    const row = table.split('\n').find(line => line.startsWith('| ' + name + ' | '));
    if (!row) continue;
    const [views, prior, users, clicks, priorClicks, impressions] =
      row.split(' | ').slice(1).map(cell => cell.replace(/ \|$/, '')).map(cell => /^\d+$/.test(cell) ? Number(cell) : null);
    if (early && name === 'Guitar' && [views,users,clicks,impressions].every(n => n === 0)) continue;
    lines.push(`• ${name} · ` + (views == null || users == null ? 'GA4 unavailable' :
      `${users} users · ${views} views${dlt(views, prior)}`));
    lines.push(clicks == null || impressions == null ? 'Search Console unavailable' :
      `${impressions} Google impressions · ${clicks} clicks${dlt(clicks, priorClicks)}`);
  }
  const selections = table.match(/Homepage selections • drums (\d+) • guitar (\d+)/);
  if (selections && (!early || Number(selections[1]) || Number(selections[2]))) lines.push(`Homepage picks · Guitar ${selections[2]} · Drums ${selections[1]}`);
  if (status) {
    lines.push('', '<b>Delivery</b>', status.queue, `<a href="${base}/blob/main/docs/runner-pilot.md">Runner migration</a> · ${status.migration}`);
    lines.push('', '<b>🌙 Dreaming · 7 days</b>', ...status.dreaming.map(esc));
    if (status.decision) {
      const item = status.decision;
      const title = Array.from(item.title.replace(/\s+/g,' '));
      lines.push('', `<b>Latest item for you</b> · <a href="${base}/issues/${item.number}">#${item.number}</a>`,
        esc(title.slice(0,165).join('') + (title.length > 165 ? '…' : '')));
    }
    lines.push(`<a href="${base}/issues?q=is%3Aopen+label%3Ahuman-founder">${status.flags} founder items</a> · <a href="${fullUrl}">Full digest →</a>`);
  } else lines.push(`<a href="${fullUrl}">Full digest →</a>`);
  return lines.join('\n');
}

module.exports = { githubGet, parseMetricsMd, buildTelegramText, liveGuitarCount, summarisePerf, performanceWarning, performancePair, verificationNote };

if (require.main === module) (async () => {
  process.stderr.write(`Generating digest for window ${sinceIso} → ${now.toISOString()}\n`);

  const gh = await collectGitHubData();
  process.stderr.write(`  GitHub: ${gh.openAiFix.length} ai-fix open · ${gh.openPRs.length} PRs open · ${gh.recentlyClosedPRs.length} PRs merged · ${gh.commits.length} commits\n`);

  const metrics = parseMetricsMd();
  process.stderr.write(`  Metrics: GA4=${metrics.ga4Available} GSC=${metrics.gscAvailable}\n`);

  const decisions = extractDecisionsSince();
  process.stderr.write(`  Decisions today: ${decisions.length}\n`);

  const repo = process.env.GITHUB_REPOSITORY || 'ricardoparro/MetalDrummerGear';
  const base = `https://github.com/${repo}`;
  const [liveCount, observation] = await Promise.all([
    liveGuitarCount(),
    statusReport.collect(path => githubGet('/repos/' + repo + (path ? '/' + path : '')), now),
  ]);
  try {
    observation.alerts = Object.keys(JSON.parse(fs.readFileSync(path.join(REPO_ROOT,'.agents/seo/traffic-alert-state.json'),'utf8'))).length;
  } catch { observation.alerts = null; }
  const loops = improvementLoops(gh);
  observation.performance = performanceWarning(loops, now);
  try {
    observation.gear = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, '.agents/seo/gear-activity.json'), 'utf8'));
  } catch {
    observation.gear = null;
  }
  observation.dreaming = process.env.METALFORGE_DREAMING_V1;
  if (!observation.performance) observation.verified = verificationNote(loops);
  const status = statusReport.overview(gh, metrics, liveCount, observation, now);
  const markdown = buildMarkdown(gh, metrics, decisions, status, base, loops);
  const fullUrl = `${base}/blob/${process.env.DIGEST_BRANCH || 'main'}/DIGEST.md`;
  const telegramText = buildTelegramText(gh, metrics, fullUrl, liveCount, status);
  if (process.env.DIGEST_PREVIEW === '1') {
    console.log(telegramText);
    console.log(markdown.split('## 🚦 Pipeline')[0]);
    return;
  }
  fs.writeFileSync(DIGEST_FILE, markdown);
  fs.mkdirSync(HISTORY_DIR, { recursive: true });
  const stamp = now.toISOString().slice(0, 13).replace('T', '-');
  fs.writeFileSync(path.join(HISTORY_DIR, `${stamp}.md`), markdown);
  process.stderr.write(`Wrote ${DIGEST_FILE} (${markdown.length} chars)\n`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'generated=true\n');
  await postToTelegram(telegramText);

  process.exit(0);
})().catch(e => {
  process.stderr.write(`FATAL: ${e.message}\n${e.stack}\n`);
  process.exit(1);
});
