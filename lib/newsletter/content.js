import Parser from 'rss-parser';
import { guitarists } from '../guitar/catalog.js';
import { instruments, edition } from './editions.js';
import { drummers } from '../../api/drummers/index.js';

export const FEEDS = [
  { name: 'Blabbermouth', url: 'https://blabbermouth.net/feed', host: 'blabbermouth.net' },
  { name: 'Metal Injection', url: 'https://metalinjection.net/feed', host: 'metalinjection.net' },
  { name: 'Loudwire', url: 'https://loudwire.com/feed/', host: 'loudwire.com' },
];
// Guitar World covers many genres. Only include its metal and high-gain guitar coverage.
export const GUITAR_FEED = { name: 'Guitar World', url: 'https://www.guitarworld.com/feeds/all', host: 'guitarworld.com' };
const parser = new Parser();
export function isDrummingStory(title) {
  return /\b(drums?|drummers?|drumming|cymbals?|blast beats?|double bass|drum kit|snare)\b/i.test(title) ||
    drummers.some(d => title.toLowerCase().includes(d.name.toLowerCase()));
}
const guitarNames = guitarists.map(g => g.name.toLowerCase());
export function isGuitarStory(title, source) {
  if (/\b(guitar hero|air guitar|bass guitar(?:ist)?s?)\b/i.test(title) && !/\b(lead|rhythm|electric) guitar/i.test(title)) return false;
  const known = guitarNames.some(name => title.toLowerCase().includes(name)) ||
    /\b(Dimebag Darrell|Dave Mustaine|Tony Iommi|Zakk Wylde|Marty Friedman|John Petrucci|Randy Rhoads)\b/i.test(title);
  const guitar = /\b(guitar(?:ist)?s?|riffs?|shredding|fretboards?|amps?|amplifiers?|pickups?|pedalboards?|pedals?|overdrive|[78][- ]strings?|Les Pauls?)\b/i.test(title);
  if (source === GUITAR_FEED.name) {
    return guitar && (known || /\b(metal(?:lica|core)?|high[- ]gain|thrash|djent|megadeth|slayer|pantera|iron maiden|black sabbath)\b/i.test(title));
  }
  // Avoid stories that merely give someone's job title before general gossip.
  const playing = /\b(riffs?|solo|tones?|rigs?|gear|technique|shred|lessons?|playthrough|tuning|strings?|tour gear|recording|album|favorite guitar)\b/i.test(title);
  if (/\bguitarists?\b/i.test(title) && !playing && !known && !/\b(guitars?|amps?|pedals?)\b/i.test(title)) return false;
  return known || guitar;
}
export function instrumentsFor({title, source}) {
  return instruments.filter(key => key === 'guitar' ? isGuitarStory(title,source)
    : source !== GUITAR_FEED.name && isDrummingStory(title));
}
export function normalizeStory(item, feed, now = new Date()) {
  let url;
  try { url = new URL(item.link); } catch { return null; }
  if (url.protocol !== 'https:' || ![feed.host, `www.${feed.host}`].includes(url.hostname)) return null;
  for (const key of [...url.searchParams.keys()]) if (key.startsWith('utm_') || key === 'fbclid') url.searchParams.delete(key);
  url.hash = '';
  const title = String(item.title || '').replace(/<[^>]*>/g, '').trim().slice(0, 220);
  const date = new Date(item.isoDate || item.pubDate);
  if (!title || !Number.isFinite(+date) || date > now || now - date > 35 * 86400000) return null;
  if (!instrumentsFor({title,source:feed.name}).length) return null;
  return { url: url.toString(), title, source: feed.name, publishedAt: date.toISOString(), note: '' };
}
export async function collectStories(fetcher = fetch, now = new Date()) {
  const results = await Promise.all([...FEEDS, GUITAR_FEED].map(async feed => {
    try {
      const response = await fetcher(feed.url, { signal: AbortSignal.timeout(10000), headers: { 'User-Agent': 'MetalForgeNewsletter/1.0 (+https://metalforge.io)' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const text = await response.text();
      if (text.length > 2000000) throw new Error('Feed too large');
      const parsed = await parser.parseString(text);
      return { source: feed.name, stories: parsed.items.slice(0, 80).map(item => normalizeStory(item, feed, now)).filter(Boolean) };
    } catch { return { source: feed.name, stories: [], failed: true }; }
  }));
  return { stories: [...new Map(results.flatMap(r => r.stories).map(s => [s.url, s])).values()], failed: results.filter(r => r.failed).map(r => r.source) };
}
export function selectStories(stories, instrument = 'drums') {
  edition(instrument);
  const counts = new Map();
  return stories.filter(story => {
    if (!instrumentsFor(story).includes(instrument)) return false;
    const count = counts.get(story.source) || 0;
    if (count >= 2) return false;
    counts.set(story.source, count + 1);
    return true;
  }).slice(0, 6);
}
export function editionPeriod(now = new Date(), cadence = 'monthly') {
  if (!['monthly', 'weekly'].includes(cadence)) throw new Error('NEWSLETTER_CADENCE must be monthly or weekly');
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 9));
  if (now < end) end.setUTCDate(end.getUTCDate() - 1);
  if (cadence === 'monthly') end.setUTCDate(1);
  else end.setUTCDate(end.getUTCDate() - (end.getUTCDay() + 6) % 7);
  const start = new Date(end);
  if (cadence === 'monthly') start.setUTCMonth(start.getUTCMonth() - 1);
  else start.setUTCDate(start.getUTCDate() - 7);
  return { key: `${cadence}-${end.toISOString().slice(0, 10)}`, start, end };
}
