import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { bytes, check, contains, videoId } from './sources.mjs';

const feeds = {
  drums: 'https://feeds.blubrry.com/feeds/3870550.xml',
  guitar: 'https://feeds.captivate.fm/rig-rundowns/',
};

async function get(url, max, request) {
  return bytes(await request(url, { redirect: 'error', signal: AbortSignal.timeout(12000) }), max);
}

// Require the same exact video on the publisher's page. A title match alone
// cannot establish that two episodes, or their time codes, correspond.
export async function publisherEpisodes(lane, people, request = fetch) {
  check(Object.hasOwn(feeds, lane));
  const result = spawnSync('python3', ['-I', fileURLToPath(new URL('./feed.py', import.meta.url))], {
    env: { PATH: process.env.PATH, LD_LIBRARY_PATH: process.env.LD_LIBRARY_PATH },
    input: await get(feeds[lane], 3_000_000, request),
    timeout: 5000,
    stdio: ['pipe', 'pipe', 'ignore'],
    encoding: 'utf8',
    maxBuffer: 1_000_000,
  });
  check(result.status === 0);
  const items = JSON.parse(result.stdout);
  check(items.length > 0);
  const episodes = {};
  let pages = 0;
  for (const { title, year, url, link, pages: links } of items) {
    if (!people.some(p => contains(title, p.name))) continue;
    if (lane === 'drums') {
      const id = videoId(link);
      if (id && url === 'https://media.blubrry.com/3870550/content.blubrry.com/3870550/cbr_' + id + '.mp3')
        episodes[id] = { channel: 'Modern Drummer Official', year, url };
      continue;
    }
    if (
      !/^https:\/\/(?:episodes\.captivate\.fm\/episode\/[\da-f-]{36}|podcasts\.captivate\.fm\/media\/[\da-f-]{36}\/[\w.-]+)\.mp3$/i.test(
        url
      ) ||
      links.length !== 1 ||
      !/^https:\/\/www\.premierguitar\.com\/(?:videos\/rig-rundowns?\/|rig-rundown-)[\w-]+$/.test(links[0])
    )
      continue;
    if (++pages > 6) break;
    try {
      const html = (await get(links[0], 4_000_000, request)).toString();
      const ids = new Set(
        [...html.matchAll(/https:\/\/www\.youtube\.com\/embed\/([\w-]{11})(?=["'?])/g)].map(m => m[1])
      );
      if (ids.size === 1) episodes[[...ids][0]] = { channel: 'Premier Guitar', year, url };
    } catch {
      /* Missing publisher proof. Keep discovery independent. */
    }
  }
  return episodes;
}
