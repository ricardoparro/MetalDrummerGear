import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { drummers } from '../api/drummers/index.js';
import { gearItems } from '../api/gear/[slug].js';
import { gearItems as categoryItems } from '../api/gear/category/[category].js';
import { extendedBios } from '../packages/frontend/data/extendedBios.js';
import { DRUMMER_EVOLUTION } from '../packages/frontend/data/drummerEvolution.js';
import {
  ENDORSEMENT_TIMELINE, ENDORSEMENT_CHANGE_TYPES, getChangeTypeLabel,
} from '../packages/frontend/data/endorsementNews.js';
import { ALBUM_ARTICLES } from '../packages/frontend/data/albumArticles.js';
import { ALBUM_ARTICLES_META } from '../packages/frontend/data/albumArticles/albumArticlesCatalog.js';
import { getSnareForDrummer } from '../packages/frontend/data/snares.js';

register('../scripts/_ext-resolve-hook.mjs', import.meta.url);
const { getMetaForPath, generateMetaHtml } = await import('../api/meta/[...path].js');
const { getSongBySlug, getSongPageData, getSongPageSlugs } = await import('../packages/frontend/data/metalSongsBpm.js');
const profiles = ['mario-duplantier', 'eloy-casagrande', 'danny-carey', 'derek-roddy', 'bill-ward', 'igor-cavalera', 'hellhammer'];
const guides = ['whats-in-eloy-casagrandes-kit', 'whats-in-joey-jordisons-kit', 'john-otto-drum-setup', 'nick-menza-drum-setup',
  'hellhammer-drum-setup', 'de-mysteriis-dom-sathanas-drum-setup'];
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

test('a dated statement on personal sticks or a secondhand kit is evidence of use, not a deal', () => {
  for (const [slug, year, brand, source] of [
    ['bill-ward', 2005, 'Vic Firth', 'https://www.billward.com/2005/04/disclaimer-not-the-sticks-i-use/'],
    ['hellhammer', 1993, 'Pearl', 'https://rock-metal-punk.org/satyricon/'],
    ['frost', 1993, 'Pearl', 'https://rock-metal-punk.org/satyricon/'],
  ]) {
    const records = ENDORSEMENT_TIMELINE[slug].timeline.filter(r => r.year === year && r.brand === brand);
    assert.equal(records.length, 1, slug);
    assert.equal(records[0].changeType, ENDORSEMENT_CHANGE_TYPES.USED);
    assert.equal(getChangeTypeLabel(records[0].changeType), 'Gear use');
    assert.ok(records[0].notes.includes(source));
    const entry = markdown('endorsements', slug).split('\n').find(line =>
      line.includes('**' + year + '**') && line.includes(brand));
    assert.ok(entry?.includes(brand + ' gear use') && entry.includes(source), slug);
  }
});

test('Ward’s 2005 statement does not identify a size, current deal or Sabbath session sticks', () => {
  const profile = drummers.find(d => d.name === 'Bill Ward');
  assert.match(profile.kitOverview, /2005/);
  assert.match(profile.kitOverview, /Vic Firth/);
  assert.equal(ENDORSEMENT_TIMELINE['bill-ward'].currentEndorsements.sticks, undefined);
  const items = Object.values(ALBUM_ARTICLES).filter(a => a.drummerId === profile.id);
  assert.ok(items.length >= 9);
  for (const record of [profile.gear, DRUMMER_EVOLUTION['bill-ward'], ...items]) {
    assert.doesNotMatch(JSON.stringify(record), /Ludwig (?:Standard )?2B|Pro-?Mark Standard 5[AB]/i);
  }
});

test('the Mayhem Pearl recording kit stays distinct from Hellhammer’s listed Sonor setup', () => {
  const profile = drummers.find(d => d.name === 'Hellhammer');
  const eras = DRUMMER_EVOLUTION.hellhammer.eras;
  assert.equal(extendedBios.hellhammer.metaDescription, profile.kitEvidence.description);
  assert.match(eras[0].gear.drums.item, /Pearl.*De Mysteriis/);
  assert.match(eras[0].gear.snare.item, /unconfirmed/i);
  assert.equal(eras.at(-1).gear.drums.item, profile.gear.drums);
  assert.equal(eras.at(-1).gear.snare.item, profile.gear.snare);
  assert.match(profile.gear.drums, /thin maple/i);
  assert.match(profile.gear.snare, /heavy beech/i);
  assert.match(profile.gear.hardware, /Axis A shortboard/i);
  assert.equal(getSnareForDrummer('hellhammer').summary, profile.gear.snare);
});

test('product pages, category counts and Markdown agree on the credited players', () => {
  for (const { slug, drummerIds } of gearItems) {
    const categoryItem = categoryItems.find(item => item.slug === slug);
    assert.equal(categoryItem?.drummerCount, drummerIds.length, slug);
    assert.equal(new Set(drummerIds).size, drummerIds.length);
    assert.ok(drummerIds.every(id => drummers.some(d => d.id === id)), slug);
  }

  // Check only the reviewed associations. An artist's brand alone cannot establish a model.
  for (const [slug, name, supported] of [
    ['tama-iron-cobra-900-double-pedal', 'Mario Duplantier', false],
    ['tama-starclassic-walnut-birch-drums', 'Mario Duplantier', false],
    ['meinl-byzance-series-cymbals', 'Mario Duplantier', false],
    ['meinl-byzance-series-cymbals', 'Hellhammer', false],
    ['vic-firth-american-classic-5b', 'Hellhammer', false],
    ['sonor-sq2-heavy-beech-drums', 'Hellhammer', false],
    ['paiste-rude-series-cymbals', 'Hellhammer', true],
  ]) {
    const { drummerIds } = gearItems.find(item => item.slug === slug);
    const { id } = drummers.find(d => d.name === name);
    const meta = getMetaForPath('/gear/item/' + slug);
    const md = markdown('gear/item', slug);
    assert.equal(drummerIds.includes(id), supported, slug);
    assert.equal(meta.ssrDrummerLinks.some(link => link.label.startsWith(name + ' (')), supported, slug);
    assert.equal(md.includes('[' + name + ']('), supported, slug);
  }
});
