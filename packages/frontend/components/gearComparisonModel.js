import { calculateKitCost } from '../gearPrices.js';

const brands = [
  'Tama', 'Pearl', 'DW', 'Sonor', 'Ludwig', 'Mapex', 'Gretsch', 'Yamaha', 'SJC', 'ddrum',
  'Zildjian', 'Paiste', 'Sabian', 'Meinl', 'Vic Firth', 'Promark', 'Ahead', 'Vater', 'Remo',
  'Evans', 'Aquarian', 'Axis', 'Wincent', 'Gibraltar', 'ACD', 'Czarcie Kopyto', 'Trick',
  'OCDP', 'Noble & Cooley', 'British Drum', 'Attack', 'Code', 'Scorpion', 'Monolit',
];

function primaryBrand(text) {
  const name = text.replace(/^Orange County Drum/i, 'OCDP').replace(/^Pro-Mark/i, 'Promark');
  return brands.find(brand => name.toLowerCase().startsWith(brand.toLowerCase()));
}

// A missing item cannot be given the pricing module's fallback estimate.
// Each category describes a group of gear, not a single physical piece.
export function kitSummary(gear, categories) {
  const listed = {};
  const makers = {};
  for (const {key} of categories) {
    const value = gear?.[key]?.trim();
    if (!value || /^(unknown|unverified|not (?:publicly )?documented|cymbal brand\/model not)/i.test(value)) continue;
    listed[key] = value;
    makers[key] = primaryBrand(value);
  }
  const {items, totalEur} = calculateKitCost(listed);
  return {
    listed, makers, totalEur,
    priced: Object.keys(items).filter(key => items[key] > 0),
    brands: [...new Set(Object.values(makers).filter(Boolean))],
  };
}

export function estimateGap(first, second) {
  // Avoid calling one kit cheaper solely because fewer items are documented.
  if (!first.priced.length || first.priced.join() !== second.priced.join()) return null;
  return Math.abs(first.totalEur - second.totalEur);
}

export const searchKey = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
