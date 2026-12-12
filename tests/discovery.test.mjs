import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import articlePreview from '../api/article-preview/[slug].js';
import drummers from '../api/drummers/index.js';
import gearCategory from '../api/gear/category/[category].js';
import gearDetail from '../api/gear/[slug].js';
import { getDrummersByBrand, getDrummerBrandGear } from '../packages/frontend/data/brands.js';

function get(handler, query = {}) {
  let payload;
  handler({ method: 'GET', query }, {
    setHeader() {},
    status(code) {
      assert.equal(code, 200, JSON.stringify(query));
      return this;
    },
    json(data) { payload = data; },
  });
  return payload;
}

test('the brand directory can request current gear without inflating the default roster', () => {
  const roster = get(drummers);
  assert.ok(roster.length);
  assert.ok(roster.every(person => !('gear' in person)));
  const withGear = get(drummers, { include: 'gear' });
  assert.equal(roster.length, withGear.length);
  assert.ok(getDrummersByBrand('tama', withGear).some(person => person.name === 'Lars Ulrich'));
});

test('brand matching covers heads and multi-word names, and treats DW as a whole word', () => {
  const player = { gear: { drums: 'Ludwig Classic Maple', hardware: 'Gibraltar hardware', sticks: 'Vic Firth 5B, ProMark 2B', heads: 'Remo' } };
  assert.deepEqual(getDrummerBrandGear(player, 'dw'), []);
  assert.equal(getDrummerBrandGear(player, 'vic-firth')[0].item, 'Vic Firth 5B');
  assert.equal(getDrummerBrandGear(player, 'pro-mark')[0].item, 'ProMark 2B');
  assert.equal(getDrummerBrandGear(player, 'remo')[0].category, 'heads');
  assert.equal(getDrummerBrandGear({gear: {hardware: 'DW 9000'}}, 'dw').length, 1);
});

test('gear directory products reach the slug handler and return the selected product', () => {
  const { rewrites } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  const route = rewrites.find(rule => rule.source === '/api/gear/:slug');
  assert.equal(route?.destination, '/api/gear/[slug]?slug=:slug');
  for (const category of ['drums', 'hardware']) {
    const { items } = get(gearCategory, { category });
    assert.ok(items.length > 0);
    for (const { slug } of items) {
      assert.equal(get(gearDetail, { slug }).slug, slug);
    }
  }
});

test('article previews include both rankings and single-drummer features', () => {
  for (const slug of ['most-expensive-drum-setups', 'jocke-wallgren-drum-setup']) {
    const preview = get(articlePreview, { slug });
    assert.ok(preview.title && preview.description);
  }
});

test('product pages include the current roster portraits and only the four public artist fields', () => {
  const people = get(drummers);
  const pedal = get(gearDetail, {slug:'tama-iron-cobra-900-double-pedal'});
  assert.ok(pedal.usedBy.length > 0);
  assert.doesNotMatch(pedal.image || '', /Dixon/i);
  for (const artist of pedal.usedBy) {
    const {id, name, band, image} = people.find(person => person.id === artist.id);
    assert.deepEqual(artist, {id, name, band, image});
    assert.match(image, /^\/images\/drummers\//);
  }
});
