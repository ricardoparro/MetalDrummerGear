import test from 'node:test';
import assert from 'node:assert/strict';
import { drummers } from '../api/drummers/index.js';
import { kitSummary, estimateGap, searchKey } from '../packages/frontend/components/gearComparisonModel.js';

const categories = ['drums','snare','cymbals','hardware','sticks','heads'].map(key => ({key}));
const summary = gear => kitSummary(gear,categories);

test('prices are numeric and undocumented gear never receives the category fallback price', () => {
  const unknown = summary({drums:'Not publicly documented',hardware:'Unverified',snare:'Unknown'});
  assert.equal(unknown.totalEur,0);
  assert.deepEqual(unknown.priced,[]);
  const a = summary({drums:'Tama Starclassic Maple',heads:'Remo'});
  const b = summary({drums:'Tama Starclassic Walnut/Birch'});
  assert.equal(a.totalEur,3500);
  assert.equal(estimateGap(a,b),300);
  assert.equal(estimateGap(a,unknown),null);
  assert.equal(estimateGap(a,summary({snare:'Pearl Reference'})),null);
  assert.equal(estimateGap(a,a),0);
});

test('each catalog setup is comparable, including partial records and non-ASCII names', () => {
  for (const artist of drummers) {
    const kit = summary(artist.gear);
    assert.ok(Number.isFinite(kit.totalEur) && kit.totalEur >= 0,artist.name);
    assert.equal(kit.brands.length,new Set(kit.brands).size);
    assert.ok(!kit.priced.includes('heads'));
  }
  assert.equal(searchKey('  Alex Rüdinger '),'alex rudinger');
  assert.equal(summary({sticks:'Pro-Mark sticks'}).makers.sticks,'Promark');
});
