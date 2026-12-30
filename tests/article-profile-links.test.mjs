import test from 'node:test';
import assert from 'node:assert/strict';
import { drummers } from '../api/drummers/index.js';
import { ALBUM_ARTICLES } from '../packages/frontend/data/albumArticles.js';
import { ALBUM_ARTICLES_META } from '../packages/frontend/data/albumArticles/albumArticlesCatalog.js';
import { register } from 'node:module';

register('../scripts/_ext-resolve-hook.mjs', import.meta.url);
const { getMetaForPath } = await import('../api/meta/[...path].js');

const active = Object.values(ALBUM_ARTICLES).filter(a => !a.noindex);
const roster = new Map(drummers.map(d => [d.name, d]));
const slug = d => d.name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/ß/g, 'ss').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

test('article credits agree with the live roster, lightweight catalog and profile links', () => {
  assert.equal(roster.size, drummers.length);
  for (const article of active) {
    const row = ALBUM_ARTICLES_META[article.slug];
    assert.equal(row.drummer, article.drummer, article.slug);
    assert.equal(row.drummerId, article.drummerId, article.slug);
    assert.equal(row.relatedDrummerSlug, article.relatedDrummerSlug, article.slug);
    const artist = roster.get(article.drummer);
    if (!artist) {
      // A programmed track or a guest without a profile cannot own another person's ID.
      assert.equal(article.drummerId ?? null, null, article.slug);
      continue;
    }
    assert.equal(article.drummerId, artist.id, article.slug);
    assert.equal(article.relatedDrummerSlug, slug(artist), article.slug);
    const meta = getMetaForPath('/articles/' + article.slug);
    if (article.articleSection !== 'HowTo') {
      assert.ok(meta.ssrLinks?.some(link => link.href === '/drummer/' + slug(artist)), article.slug);
    }
  }
});

test('each artist’s own articles lead the crawlable recommendations, excluding retired notices', () => {
  for (const artist of drummers) {
    const own = active.filter(a => a.drummer === artist.name);
    const meta = getMetaForPath('/drummer/' + slug(artist));
    const links = meta.ssrLinks.filter(l => l.href.startsWith('/articles/'));
    for (const { href } of links) assert.ok(active.some(a => href === '/articles/' + a.slug), href);
    assert.deepEqual(links.slice(0, Math.min(3, own.length)).map(l => l.href),
      own.slice(0, 3).map(a => '/articles/' + a.slug), artist.name);
  }
});

test('hand-tuned articles, lessons and retired notices keep their individual routing', () => {
  for (const article of Object.values(ALBUM_ARTICLES)) {
    const meta = getMetaForPath('/articles/' + article.slug);
    if (article.noindex) {
      assert.ok(meta.noindex);
      assert.ok(!meta.articleSchema);
    } else if (article.articleSection !== 'HowTo') {
      for (const lick of article.relatedLicks || []) {
        assert.ok(meta.ssrLinks.some(l => l.href === '/drummers/' + lick.drummerSlug + '/licks/' + lick.lickSlug));
      }
    }
  }
  assert.equal(getMetaForPath('/articles/vinnie-paul-pantera-arsenal').redirect,
    '/articles/whats-in-vinnie-pauls-kit');
});

test('Markdown resolves the same artist and article links by canonical ID and profile slug', async () => {
  const { default: handler } = await import('../api/drummer/[id]/markdown.js');
  const read = async id => {
    const response = {
      setHeader() {},
      status(code) { this.code = code; return this; },
      send(body) { this.body = body; },
    };
    await handler({ query: { id } }, response);
    return response;
  };
  for (const artist of drummers) {
    const key = slug(artist);
    const byId = await read(String(artist.id));
    const byName = await read(key);
    assert.equal(byId.code, 200);
    assert.equal(byName.code, 200);
    assert.equal(byId.body.split('\n')[0], '# ' + artist.name);
    assert.equal(byName.body, byId.body);
    assert.ok(byId.body.includes('https://metalforge.io/drummer/' + key + ')'));
    const articles = active.filter(a => a.drummer === artist.name).slice(0, 3);
    const links = Array.from(byId.body.matchAll(/\]\(https:\/\/metalforge\.io\/articles\/([a-z0-9-]+)\)/g), m => m[1]);
    assert.deepEqual(links.slice(0, articles.length), articles.map(a => a.slug), key);
  }
  assert.equal((await read('26')).body.split('\n')[0], '# Shannon Larkin');
  assert.equal((await read('42')).body.split('\n')[0], '# Scott Travis');
  assert.equal((await read('missing-drummer')).code, 404);
  assert.equal((await read(undefined)).code, 400);
});
