import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import handler, { renderGuitar } from '../api/guitar.js';
import sharp from 'sharp';
import { portraits, portraitPath } from '../lib/guitar/portraits.js';
import { guitarists } from '../lib/guitar/catalog.js';
import instruments from '../packages/frontend/instruments.cjs';
import homeLinks from '../packages/frontend/home-links.cjs';
import gaLoader from '../packages/frontend/scripts/ga-loader.cjs';
import reports from '../.agents/scripts/instrument-metrics.cjs';
import { rigs } from '../lib/guitar/rigs.js';
import { drumCatalog, nextReview, proposal, reviewInput } from '../.agents/scripts/rig-editor.mjs';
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

test('featured artist links match the live catalogs, sitemap and homepage structured data', () => {
  const home = getMetaForPath('/');
  const graph = JSON.parse(home.articleSchema);
  assert.ok(graph.some(n => n['@type'] === 'WebSite' && n.potentialAction));
  assert.ok(graph.some(n => n['@type'] === 'Organization'));
  assert.deepEqual(graph.find(n => n['@type'] === 'ItemList'), homeLinks.itemList);
  assert.equal(new Set(homeLinks.artists.map(a => a.href)).size, 6);
  for (const [prefix, catalog] of [['/drummer/',drummers], ['/guitar/',guitarists]]) {
    const picks = homeLinks.artists.filter(a => a.href.startsWith(prefix));
    assert.equal(picks.length, 3);
    for (const { href, name } of picks) {
      const artist = catalog.find(a => a.name === name);
      assert.ok(artist, name);
      const slug = href.slice(prefix.length);
      if (prefix === '/guitar/') assert.equal(artist.slug, slug);
      else {
        assert.equal(artist.image, `/images/drummers/${slug}.webp`);
        assert.ok(readFileSync(new URL(`../public/images/drummers/${slug}-100w.webp`, import.meta.url)).length);
      }
      assert.ok(home.ssrLinks.some(l => l.href === href && l.label.includes(name)));
      assert.ok(xml.includes(`<loc>https://metalforge.io${href}</loc>`));
      assert.equal(getMetaForPath(href).url, 'https://metalforge.io' + href);
    }
  }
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
  const mature = Array(30).fill({slug:'jim-root'});
  assert.match(guitarBrief(ga.Guitar,gsc.Guitar,[],Date.now(),mature),/jim-root-intent/);
});

test('launch prioritizes new artists and allows one proposal per UTC date, including closed issues', () => {
  const now = Date.parse('2026-12-12T01:00Z');
  const start = {views:0,previous:0,users:0,clicks:0,impressions:0,top:[]};
  const popular = {...start,top:[{path:'/guitar/jim-root',views:12}]};
  const gap = {...start,top:[{path:'/guitar/jim-root',impressions:65,ctr:0,query:'tosin abasi guitar'}]};
  const old = {title:'[Guitar/gus-g] profile',state:'CLOSED',createdAt:'2026-12-11T22:59Z'};
  const run = (issues, ga=start, gsc=start) => guitarBrief(ga,gsc,issues,now,guitarists.slice(0,6));
  assert.match(run([], null), /paused/);
  assert.match(run([], start, null), /paused/);
  assert.match(run([{...old,state:'OPEN'}]), /paused/);
  assert.match(run([{...old,createdAt:'invalid'}]), /paused/);
  assert.match(run([{...old,createdAt:'2026-12-12T00:00Z'}]), /Daily/);
  assert.match(run([old], popular), /candidate \[Guitar\/synyster-gates\]/);
  assert.match(run([old], popular, gap), /candidate \[Guitar\/tosin-abasi\]/);
  assert.doesNotMatch(run([old]), /gus-g/);
  const catalog = guitarists.slice(0,6);
  for (let i=0; i<24; i++) {
    const brief = guitarBrief(start,start,[],now,catalog);
    const slug = brief.match(/candidate \[Guitar\/([a-z0-9-]+)\]/)?.[1];
    assert.ok(slug && !catalog.some(g => g.slug === slug), brief);
    catalog.push({slug});
  }
  const after = issues => guitarBrief(popular,gap,issues,now,catalog);
  assert.match(after([old]), /jim-root-intent/);
  assert.match(after([old,old,old]), /Weekly/);
  assert.match(guitarBrief(popular,start,[],now,catalog), /jim-root-depth/);
  assert.match(guitarBrief(start,start,[old],now,[...catalog,...catalog]), /Weekly/);
  assert.match(guitarBrief(start,start,[old],now+7*86400000,[...catalog,...catalog]), /Editorial seed/);
});

test('digest counts published profiles only and tolerates a directory outage', async () => {
  const {liveGuitarCount, buildTelegramText} = await import('../.agents/scripts/generate-digest.cjs');
  const count = await liveGuitarCount(async () => new Response(renderGuitar()));
  assert.equal(count, guitarists.length);
  assert.equal(await liveGuitarCount(async () => new Response('offline', {status:503})), null);
  assert.equal(await liveGuitarCount(async () => new Response('missing')), null);
  const gh = {openAiFix:[], openPRs:[], recentlyClosedPRs:[], closedIssues:[]};
  assert.match(buildTelegramText(gh, {}, '', 7), /Guitarists live: <b>7<\/b> \/ 30/);
  assert.doesNotMatch(buildTelegramText(gh, {}, '', 30), /goal Jan/);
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

test('every profile documents real use by year with source links, gear and matching structured data', () => {
  assert.deepEqual(Object.keys(rigs).sort(), guitarists.map(g => g.slug).sort());
  for (const g of guitarists) {
    const html = renderGuitar(g);
    const entries = rigs[g.slug];
    const page = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'][1];
    assert.equal(page.dateModified, g.dateModified);
    assert.deepEqual(page.citation, [...new Set([g.source, ...entries.map(r => r.url)])]);
    const keys = new Set(entries.flatMap(r => Object.keys(r.gear)));
    assert.ok(keys.has('Guitars') && ['Pedals','Amps','Modeling','Rack'].some(k => keys.has(k)), g.slug);
    let year = 1900;
    const seen = new Set();
    for (const r of entries) {
      assert.ok(Number.isInteger(r.year) && r.year >= year && r.year <= +g.dateModified.slice(0,4));
      year = r.year;
      assert.ok(['Live','Studio','Interview'].includes(r.context));
      assert.ok(r.title.trim() && r.ref.trim() && r.note.trim().length > 45);
      assert.ok(Object.entries(r.gear).length && Object.entries(r.gear).every(([k,v]) => k.trim() && v.trim()));
      assert.equal(new URL(r.url).protocol,'https:');
      assert.notEqual(r.url,g.source);
      const key = [year,r.context,r.title].join('/');
      assert.ok(!seen.has(key));
      seen.add(key);
      assert.ok(html.includes('href="' + r.url.replaceAll('&','&amp;') + '"'));
      assert.equal(html.split('id="rig-' + year + '"').length,2);
      assert.equal(html.split('href="#rig-' + year + '"').length,2);
    }
  }
  const james = rigs['james-hetfield'];
  assert.ok(james.some(r => r.year === 2023 && r.context === 'Live'));
  assert.ok(james.some(r => r.year === 2023 && r.context === 'Studio' && r.gear.Pedals.includes('Klon')));
  assert.match(renderGuitar(), /data-keywords="[^"]*Gibson Explorer[^"]*Klon Centaur/);
});

test('editor rotates including fruitless checks, honors holds and does not compete with growth', () => {
  const today = '2026-12-12';
  const catalog = guitarists.slice(0,5).map(g => ({...g,dateModified:today}));
  const pick = (history, issues=[], date=today) => nextReview(history, issues, date, '', catalog)?.slug;
  const first = pick({});
  assert.ok(first);
  assert.equal(pick({},[{title:'[Rig review/other] on hold'}]),undefined);
  assert.equal(pick({},[{title:'[Guitar/new-artist] new profile'}]),first);
  assert.notEqual(pick({},[{title:'[Guitar/' + first + '-intent] pending'}]),first);
  const state = { [first]: { date:today, outcome:'No new evidence' } };
  assert.equal(pick(state), undefined);
  for (let day=13;day<17;day++) {
    const date = '2026-12-' + day;
    const slug = pick(state,[],date);
    assert.ok(slug && !state[slug]);
    state[slug] = { date };
  }
  assert.equal(pick(state,[],'2026-12-18'),first);
});

test('editor only files well-formed dated evidence once', () => {
  const answer = {year:2023,context:'Live',summary:'Tour gear for this song',answer:'Jim Root used the stage rig in 2023.',checked:'Existing studio entry checked',
    evidence:'Artist interview with guitar tech', change:'Add the documented stage guitar', source:'https://example.org/rig'};
  const review = (data, issues=[]) => proposal('jim-root',data,issues,'2026-12-12');
  const issue = review(answer);
  assert.match(issue.title,/^\[Rig review\/jim-root\]/);
  assert.match(issue.body,/Draft answer — Jim Root/);
  assert.match(issue.body,/https:\/\/example.org\/rig/);
  const summary = 'Tour gear for this song with extended detail '.repeat(5).trim();
  const extended = review({...answer,summary});
  assert.ok(extended.title.length < 130 && extended.body.includes(summary));
  assert.ok(review({...answer,context:'Studio',evidence:'Used for the music video'}).skip);
  assert.ok(review({...answer,context:'Interview',evidence:'Borrowed for a video shoot'}).title);
  assert.ok(review(answer,[issue]).skip);
  assert.ok(review({skip:'No evidence found'}).skip);
  for (const bad of [{answer:'Missing name in 2023'},{answer:'Jim Root on tour in 2022'},{answer:'Jim Root 2023 '+ 'note '.repeat(71)},{year:2031},{context:'Rumor'},{source:'javascript:alert(1)'},{checked:''},{change:'<script>test'},{evidence:null}])
    assert.throws(() => review({...answer,...bad}));
});

test('drum editor covers every drummer, prioritizes inconsistencies, skips held artists and rotates independently', () => {
  assert.equal(drumCatalog.length,drummers.length);
  assert.equal(new Set(drumCatalog.map(d => d.slug)).size,drummers.length);
  for (const d of drumCatalog) {
    assert.ok(xml.includes('<loc>https://metalforge.io/drummer/' + d.slug + '</loc>'),d.slug);
    assert.ok(d.eras.length && d.gear,d.slug);
    for(const era of d.eras) for(const ref of era.evidence || []) {
      assert.equal(new URL(ref.url).protocol,'https:');
      assert.ok(ref.label.trim());
    }
  }
  const today = '2026-12-12';
  const drift = ['MISMATCH  lars-ulrich  hardware  example'];
  const pick = (open=[],state={}) => nextReview(state,open,today,'',drumCatalog,'drums',drift)?.slug;
  assert.equal(pick([{title:'[Rig review/jim-root] test'}]),'lars-ulrich');
  assert.equal(pick([{title:'[Drum review/other] on hold'}]),undefined);
  assert.notEqual(pick([{title:'Lars Ulrich needs human verification'}]),'lars-ulrich');
  assert.notEqual(pick([],{'lars-ulrich':{date:'2026-12-11'}}),'lars-ulrich');
  assert.equal(pick([],{'lars-ulrich':{date:today}}),undefined);
  const issue = proposal('lars-ulrich',{year:2023,context:'Live',summary:'Verified pedal change',answer:'Lars Ulrich used the touring setup in 2023.',checked:'Read the interview',
    evidence:'The drum tech described the change', change:'Update the tour pedal model', source:'https://example.org/kit'},[],today,'drums');
  assert.match(issue.title,/^\[Drum review\/lars-ulrich\]/);
  assert.match(issue.body,/\/drummer\/lars-ulrich/);
  assert.doesNotMatch(issue.body,/guitar/);
});

test('both scheduled jobs can assemble the real prompt and artist evidence', () => {
  for (const [lane,catalog,expected] of [['drums',drumCatalog,/Review a drummer/],['guitar',guitarists,/Review a guitarist/]]) {
    const target = nextReview({},[],'2026-12-12','',catalog,lane);
    const input = reviewInput(lane,target,{},[]);
    assert.match(input,expected);
    const record = JSON.parse(input.split('\n').at(-1));
    assert.equal(record.artist.slug,target.slug);
    assert.ok((record.entries || record.artist.eras).length);
  }
});
