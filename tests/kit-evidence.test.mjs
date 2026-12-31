import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { drummers } from '../api/drummers/index.js';
import { ALBUM_ARTICLES } from '../packages/frontend/data/albumArticles.js';
import { ALBUM_ARTICLES_META } from '../packages/frontend/data/albumArticles/albumArticlesCatalog.js';
import { getSnareForDrummer } from '../packages/frontend/data/snares.js';

register('../scripts/_ext-resolve-hook.mjs', import.meta.url);
const { getMetaForPath, generateMetaHtml } = await import('../api/meta/[...path].js');
const { getSongBySlug, getSongPageData, getSongPageSlugs } = await import('../packages/frontend/data/metalSongsBpm.js');
const profiles = ['mario-duplantier', 'eloy-casagrande', 'danny-carey', 'derek-roddy', 'bill-ward', 'igor-cavalera'];
const guides = ['whats-in-eloy-casagrandes-kit', 'whats-in-joey-jordisons-kit', 'john-otto-drum-setup', 'nick-menza-drum-setup'];
const markdown = (dir, slug) => readFileSync(new URL('../public/llms/' + dir + '/' + slug + '.md', import.meta.url), 'utf8');

test('kit notes, source links, full descriptions and canonical URLs agree across formats', () => {
  const descriptions = new Set();
  for (const slug of profiles.concat(guides)) {
    const profile = profiles.includes(slug);
    const path = (profile ? '/drummer/' : '/articles/') + slug;
    const meta = getMetaForPath(path);
    const record = profile ? drummers.find(d => d.image.endsWith('/' + slug + '.webp')) : ALBUM_ARTICLES[slug];
    const expected = profile ? record.kitEvidence : record.setupNote;
    const description = profile ? expected.description : record.description;
    assert.equal(meta.title, profile ? expected.title : record.title + ' | MetalForge');
    assert.equal(meta.description, description);
    assert.ok(description.length <= 156 && description.endsWith('.') && !description.endsWith('...'), slug);
    assert.ok(!descriptions.has(description));
    descriptions.add(description);
    assert.equal(meta.url, 'https://metalforge.io' + path);
    if (!profile) {
      assert.equal(meta.articleSchema.dateModified, record.dateModified);
      assert.equal(ALBUM_ARTICLES_META[slug].description, description);
    }
    const html = generateMetaHtml(meta, meta.url);
    assert.ok(html.includes('<link rel="canonical" href="' + meta.url + '">'));
    assert.equal(html.match(/<meta name="description"/g)?.length, 1);
    assert.ok(html.includes('<meta name="description" content="' + description + '">'));
    assert.doesNotMatch(html, /<meta name="robots"[^>]+noindex/i);
    assert.ok(html.includes('<h2>' + expected.heading + '</h2>'), slug);
    assert.equal(meta.setupNote.text, profile ? record.kitOverview : expected.text);
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      JSON.parse(match[1]);
    }
    const md = markdown(profile ? 'drummers' : 'articles', slug);
    assert.ok(md.includes(meta.setupNote.text), slug);
    assert.ok(expected.sources.length);
    for (const { url, label } of expected.sources) {
      assert.equal(new URL(url).protocol, 'https:');
      assert.ok(html.includes('<a href="' + url + '">' + label + '</a>'), slug);
      assert.ok(md.includes('[' + label + '](' + url + ')'), slug);
    }
  }
});

test('the 2024 tour report and manufacturer listing retain separate snare specifications', () => {
  const eloy = drummers.find(d => d.name === 'Eloy Casagrande');
  assert.equal(getSnareForDrummer('eloy-casagrande').summary, eloy.gear.snare);
  assert.match(eloy.gear.drums, /22"x16" Bass Drums x2 & 24"x14" Bass Drums x2/);
  for (const path of ['/drummer/eloy-casagrande', '/articles/whats-in-eloy-casagrandes-kit']) {
    const meta = getMetaForPath(path);
    const html = generateMetaHtml(meta, meta.url);
    assert.match(html, /5\.5-inch/);
    assert.match(html, /6\.5[ -]inch|two deeper snares/);
    assert.doesNotMatch(html, /\bBB146\b|dual bass drums|dual 22x18/i);
  }
  assert.doesNotMatch(markdown('drummers', 'eloy-casagrande'), /Signature snare \| Tama PBB146|\bBB146\b/);
});

test('source labels and text are escaped and non-HTTPS references are excluded', () => {
  const meta = getMetaForPath('/drummer/bill-ward');
  const setupNote = { heading: 'A & B', text: 'live <credit>', sources: [
    { label: 'Use & care', url: 'https://example.org/a?x=1&y=2' },
    { label: 'bad reference', url: 'http://example.org/b' },
  ] };
  const html = generateMetaHtml({ ...meta, setupNote }, meta.url);
  assert.ok(html.includes('<h2>A &amp; B</h2><p>live &lt;credit&gt;</p>'));
  assert.ok(html.includes('https://example.org/a?x=1&amp;y=2">Use &amp; care</a>'));
  assert.doesNotMatch(html, /bad reference/);
});

test('repairing article credits keeps songs pending editorial review out of all page lists', () => {
  for (const records of [ALBUM_ARTICLES, ALBUM_ARTICLES_META]) {
    const articles = Object.values(records);
    const slugs = new Set(getSongPageSlugs(articles));
    assert.ok(slugs.has('the-drapery-falls'));
    for (const slug of ['blackwater-park', 'bleak', 'symbolic']) {
      assert.ok(!slugs.has(slug));
      assert.equal(getSongPageData(slug, articles), null);
    }
  }
  assert.equal(getSongBySlug('bleak').album, 'Blackwater Park');
  assert.equal(getSongBySlug('dead-embryonic-cells').album, 'Arise');
});

test('the 2024 tour snare stays separate from TAMA’s current options on comparison and history pages', () => {
  for (const [dir, slug] of [
    ['vs', 'eloy-casagrande-vs-mario-duplantier'],
    ['gear-history', 'eloy-casagrande'],
    ['evolution', 'eloy-casagrande'],
  ]) {
    const md = markdown(dir, slug);
    assert.match(md, /PBB146/);
    assert.match(md, /BB156/);
    assert.match(md, /Beatit.*2024.*5\.5-inch/);
    assert.doesNotMatch(md, /\bBB146\b/);
  }
});
