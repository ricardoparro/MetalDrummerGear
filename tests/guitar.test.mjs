import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import handler, { renderGuitar } from '../api/guitar.js';
import sharp from 'sharp';
import { portraits, portraitPath } from '../lib/guitar/portraits.js';
import { guitarists } from '../lib/guitar/catalog.js';
import instruments from '../packages/frontend/instruments.cjs';
import gaLoader from '../packages/frontend/scripts/ga-loader.cjs';
import reports from '../.agents/scripts/instrument-metrics.cjs';
import { guitarBrief } from '../.agents/scripts/guitar-brief.mjs';

register('../scripts/_ext-resolve-hook.mjs', import.meta.url);
const { getMetaForPath } = await import('../api/meta/[...path].js');
const { drummers } = await import('../api/drummers/index.js');
const { buildSitemapXml } = await import('../api/sitemap.js');
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
const xml = buildSitemapXml();
function response(query) {
  const result = {};
  handler({ query }, {
    setHeader(key, value) { result[key] = value; },
    status(code) { result.code = code; return this; },
    send(html) { result.html = html; },
  });
  return result;
}

test('root and drum routes retain their identities and link both worlds', () => {
  const paths = xml.match(/<loc>[^<]+<\/loc>/g);
  assert.equal(new Set(paths).size, paths.length);
  const home = getMetaForPath('/');
  assert.equal(home.title, instruments.title);
  assert.equal(home.description, instruments.description);
  assert.equal(home.url, 'https://metalforge.io');
  assert.match(home.title, /Metal Drummer Gear Database/);
  assert.match(home.title, /Guitar/);
  for (const path of ['/drummers', '/guitar']) {
    assert.ok(instruments.html.includes(`href="${path}"`));
    assert.ok(home.ssrLinks.some(l => l.href === path));
  }
  for (const path of ['/drummers','/drummer/lars-ulrich']) {
    assert.equal(getMetaForPath(path).url, 'https://metalforge.io' + path);
    assert.ok(xml.includes(`<loc>https://metalforge.io${path}</loc>`));
  }
  assert.equal((xml.match(/<loc>https:\/\/metalforge.io\/drummer\/[^/<>]+<\/loc>/g) || []).length,
    drummers.length);
});

test('both user agents reach server HTML before the SPA rewrite, with a real 404', () => {
  const rewrites = vercel.rewrites.slice(0,vercel.rewrites.findIndex(r => r.destination === '/index.html'));
  for (const [source, destination] of [['/guitar','/api/guitar?hub=1'],['/guitar/:slug*','/api/guitar?slug=:slug*']]) {
    assert.ok(rewrites.some(r => r.source === source && r.destination === destination && !r.has));
  }
  for (const slug of ['missing','index','james-hetfield/missing','<script>']) {
    const miss = response({ slug });
    assert.equal(miss.code, 404);
    assert.equal(miss['X-Robots-Tag'], 'noindex');
    assert.doesNotMatch(miss.html, /<script>/);
  }
});

test('every catalog entry has a unique, linked, guarded and self-canonical profile', () => {
  const hub = response({hub:'1'}).html;
  const seen = new Set();
  for (const g of guitarists) {
    assert.match(g.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(!seen.has(g.slug));
    assert.equal(new Date(g.dateModified).toISOString().slice(0,10),g.dateModified);
    seen.add(g.slug);
    for (const key of ['name','model','band','pickups','bridge','lesson','focus']) assert.ok(g[key]?.trim());
    assert.ok(Number.isInteger(g.strings) && g.scale > 0);
    assert.ok(g.notes.length > 100 && g.practice.length > 100);
    assert.equal(new URL(g.source).protocol,'https:');
    assert.ok(hub.includes(`href="/guitar/${g.slug}"`));
    assert.ok(response({slug:g.slug}).html.includes(g.source.replaceAll('&','&amp;')));
  }
  for (const path of ['/guitar', ...guitarists.map(g => '/guitar/' + g.slug)]) {
    const html = path === '/guitar' ? hub : response({slug:path.split('/')[2]}).html;
    const url = 'https://metalforge.io' + path;
    assert.equal(xml.split(`<loc>${url}</loc>`).length,2);
    assert.ok(html.includes(`rel="canonical" href="${url}"`));
    assert.equal(html.split(gaLoader.buildGaScript()).length,2);
    assert.equal(html.match(/<h1>/g).length,1);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(schema['@graph'][1].url,url);
  }
  const odd = renderGuitar({...guitarists[0],name:'</script><img src=x>'});
  assert.ok(!odd.includes('<img src=x>'));
});

test('guitar portraits have credits, both sizes and enough coverage for a square frame', async () => {
  for (const [slug, { credit, source, license, genre, zoom, x, y }] of Object.entries(portraits)) {
    assert.ok(credit.trim() && genre.trim(), slug);
    assert.ok(source.startsWith('https://commons.wikimedia.org/wiki/File:'), slug);
    assert.ok(license === null || /^by(-sa)?\/[234]\.0$/.test(license), slug);
    for (const small of [true, false]) {
      const file = new URL('../public' + portraitPath(slug, small), import.meta.url);
      const { format, width, height } = await sharp(readFileSync(file)).metadata();
      assert.equal(format, 'webp');
      assert.equal(width, small ? 160 : 400);
      assert.ok(Math.min(x, 100 - x) * zoom >= 50, slug);
      assert.ok(Math.min(y, 100 - y) * zoom * height / width >= 50, slug);
    }
  }
});

test('each guitarist has credited directory, profile, sharing and sitemap photos', () => {
  const hub = response({hub:'1'}).html;
  for (const { slug } of guitarists) {
    const photo = portraits[slug];
    assert.ok(photo, slug);
    const profile = response({ slug }).html;
    const url = 'https://metalforge.io' + portraitPath(slug);
    for (const html of [hub, profile]) {
      assert.ok(html.includes(photo.source) && html.includes(photo.credit), slug);
      if (photo.license) assert.ok(html.includes('https://creativecommons.org/licenses/' + photo.license + '/'));
    }
    assert.ok(hub.includes(`src="${portraitPath(slug, true)}"`));
    assert.ok(profile.includes(`src="${portraitPath(slug)}"`));
    assert.ok(profile.includes(`property="og:image" content="${url}"`));
    assert.ok(xml.includes(`<image:loc>${url}</image:loc>`));
  }
});

const ranges = reports.windows(n => String(n));
test('GA4 and GSC segment before ranking and compare disjoint weeks', async () => {
  assert.deepEqual(ranges,[{startDate:'9',endDate:'3'},{startDate:'16',endDate:'10'}]);
  const ga = await reports.gaSegments({runReport: async r => {
    const f = r.dimensionFilter.filter;
    if (f.fieldName === 'eventName') return [{rows:[]}];
    assert.equal(f.fieldName, 'pagePath');
    assert.equal(f.stringFilter.matchType, 'FULL_REGEXP');
    if (!new RegExp(f.stringFilter.value).test('/guitar/jim-root')) return [{}];
    assert.ok(!new RegExp(f.stringFilter.value).test('/guitarist'));
    return [{rows:[{dimensionValues:[{value:'/guitar/jim-root'}],metricValues:[{value:'12'},{value:'9'}]}]}];
  }},'properties/test', ranges);
  assert.equal(ga.Guitar.top[0].views,12);
  assert.equal(ga.Homepage.views,0);
  const gsc = await reports.gscSegments({searchanalytics:{query: async ({requestBody:r}) => {
    const filter = r.dimensionFilterGroups[0].filters[0];
    assert.equal(filter.operator,'includingRegex');
    const re = new RegExp(filter.expression);
    if (!re.test('https://metalforge.io/guitar')) return {data:{}};
    assert.ok(!re.test('https://metalforge.io/guitars'));
    assert.ok(re.test('https://metalforge.io/guitar/jim-root'));
    return {data:{rows:[{keys:['https://metalforge.io/guitar/jim-root','test'],impressions:56,clicks:1,ctr:1/56,position:9}]}};
  }}},'https://metalforge.io/',ranges);
  assert.equal(gsc.Guitar.top[0].path,'/guitar/jim-root');
  assert.match(reports.renderSegments(ga,gsc,ranges),/\| Guitar \| 12 \| 12 \| 9 \| 1 \| 1 \| 56 \|/);
  assert.match(reports.renderSegments(null,null,ranges),/\| Guitar \| — \| —/);
  assert.match(guitarBrief(ga.Guitar,gsc.Guitar,[]),/jim-root-intent/);
});

test('guitar loop treats absent data, cold start, engagement, holds and duplicates separately', () => {
  const start = {views:0,previous:0,users:0,clicks:0,impressions:0,top:[]};
  const old = {title:'[Guitar/gus-g] profile',state:'CLOSED',createdAt:'2020-01-01'};
  assert.match(guitarBrief(null,start,[]),/paused/);
  assert.match(guitarBrief(start,start,[]),/Editorial seed/);
  assert.match(guitarBrief(start,start,[{...old,state:'OPEN'}]),/paused/);
  assert.match(guitarBrief(start,start,[{...old,createdAt:new Date().toISOString()}]),/Weekly/);
  assert.doesNotMatch(guitarBrief(start,start,[old]),/gus-g/);
  const popular = {...start,top:[{path:'/guitar/jim-root',views:12}]};
  assert.match(guitarBrief(popular,start,[]),/jim-root-depth/);
  assert.match(guitarBrief(popular,{...start,top:[{query:'tosin abasi guitar'}]},[]),/tosin-abasi/);
});

test('Telegram includes the guitar week, comparisons and both entrance counts without a live send', async () => {
  const { parseMetricsMd, buildTelegramText } = await import('../.agents/scripts/generate-digest.cjs');
  const gh = {openAiFix:[], openPRs:[], recentlyClosedPRs:[], closedIssues:[]};
  const render = (ga,gsc) => {
    const report = reports.renderSegments(ga,gsc,[{startDate:'2026-12-02',endDate:'2026-12-08'}]);
    return buildTelegramText(gh,parseMetricsMd(report),'https://example.com/digest');
  };
  const msg = render({
    Guitar:{views:12,previous:7,users:9,top:[]},
    entrances:{instrument_select_guitar:4,instrument_select_drums:10}
  },{Guitar:{clicks:0,previous:1,impressions:32,top:[]}});
  assert.ok(msg.includes('Guitar · 7 days through 2026-12-08'));
  assert.ok(msg.includes('9 users · 12 views (+5)'));
  assert.ok(msg.includes('32 Google impressions · 0 clicks (−1)'));
  assert.ok(msg.includes('Guitar 4 · Drums 10'));
  assert.ok(msg.includes('Full digest'));
  const unavailable = render(null,null);
  assert.ok(unavailable.includes('GA4 unavailable'));
  assert.ok(unavailable.includes('Search Console unavailable'));
});
