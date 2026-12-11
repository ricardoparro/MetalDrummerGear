import { execFileSync } from 'node:child_process';
import { guitarists } from '../../lib/guitar/catalog.js';

// Research leads, never publishable facts. SEO must check primary sources first.
const leads = [
  ['gus-g', 'Gus G.', 'Jackson', 'https://www.jacksonguitars.com/products/usa-signature-gus-g-san-dimas'],
  ['synyster-gates', 'Synyster Gates', 'Schecter'],
  ['javier-reyes', 'Javier Reyes', 'ESP'],
  ['nita-strauss', 'Nita Strauss', 'Ibanez'],
  ['matt-heafy', 'Matt Heafy', 'Epiphone'],
  ['misha-mansoor', 'Misha Mansoor', 'Jackson'],
  ['tosin-abasi', 'Tosin Abasi', 'Abasi Concepts'],
];

const week = 7 * 86400000;
export function guitarBrief(ga, gsc, issues, now = Date.now()) {
  const wait = reason => `Guitar lane paused this run. ${reason} Continue the existing sitewide loop.`;
  if (!ga || !gsc) return wait('Missing GA4 or GSC evidence.');
  if (issues.some(i => i.state === 'OPEN')) return wait('Another guitar issue is open, including possible holds.');
  if (issues.some(i => now - Date.parse(i.createdAt) < week)) return wait('Weekly proposal limit reached.');
  const used = key => issues.some(i => i.title.includes(`[Guitar/${key}]`));
  const signals = `GA4 ${ga.views} views (${ga.previous} prior week), ${ga.users} users. GSC ${gsc.clicks} clicks from ${gsc.impressions} impressions.`;
  const propose = (key, task) => `Guitar proposal candidate [Guitar/${key}]\n${signals}\n${task}\nUse this exact bracketed prefix. Check duplicates across all labels, verify facts, then apply the guitar instructions and existing bank cap.`;
  const ranked = guitarists.map(g => {
    const path = '/guitar/' + g.slug;
    const views = ga.top.find(row => row.path === path)?.views || 0;
    const gap = gsc.top.find(row => row.path === path && row.impressions >= 50 && row.ctr < 0.02);
    return { ...g, views, gap };
  }).sort((a,b) => (b.gap?.impressions || 0) - (a.gap?.impressions || 0) || b.views - a.views);

  const gap = ranked.find(g => g.gap && !used(g.slug + '-intent'));
  if (gap) return propose(gap.slug + '-intent', `Improve /guitar/${gap.slug} for the verified search need in metrics.md (${gap.gap.impressions} impressions at ${(100*gap.gap.ctr).toFixed(1)}% CTR). Check the result and strengthen the specific answer with a primary source.`);

  const next = leads.filter(([slug]) => !used(slug) && !guitarists.some(g => g.slug === slug));
  const requested = next.find(([,name]) => gsc.top.some(q => q.query.toLowerCase().includes(name.toLowerCase())));
  const popular = ranked.find(g => g.views >= 10 && !used(g.slug + '-depth'));
  if (popular && !requested) return propose(popular.slug + '-depth', `Deepen /guitar/${popular.slug} (${popular.views} GA4 views). Research a documented tone or technique question left unanswered. Add a sourced answer and refine the drill, skipping cosmetic edits.`);
  const lead = requested || next[0];
  if (!lead) return wait('Refresh research leads or identify a new measured gap.');
  const [slug, name, maker, source] = lead;
  return propose(slug, `${requested ? 'GSC name match' : 'Editorial seed'} • research ${name} via ${maker}${source ? ' (' + source + ')' : ''} for one /guitar/${slug} profile. Verify the exact signature model and specs independently before filing.`);
}

export function prepareBrief(ga, gsc) {
  if (!ga || !gsc) return guitarBrief(ga, gsc, []);
  // Arguments are static. Search only our lane, including closed issues for deduplication.
  const issues = JSON.parse(execFileSync('gh', ['issue', 'list', '--state', 'all',
    '--search', '"Guitar" in:title', '--json', 'state,createdAt,title', '--limit', '500'], { encoding: 'utf8' }));
  return guitarBrief(ga, gsc, issues.filter(i => i.title.startsWith('[Guitar/')));
}
