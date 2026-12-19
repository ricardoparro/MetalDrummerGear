// Read-only smoke test. No GitHub, issue access, rotation or raw speech in output.
import { drumCatalog } from '../../.agents/scripts/rig-editor.mjs';
import { guitarists } from '../../lib/guitar/catalog.js';
import { rigs } from '../../lib/guitar/rigs.js';
import { publisherEpisodes } from './feeds.mjs';
import { collect, configuration, inspect, receive, route } from './loop.mjs';
import { check, episodes, validId } from './sources.mjs';

const catalogs = { drums: drumCatalog, guitar: guitarists };
const today = new Date().toISOString().slice(0, 10);

async function preview([command, lane, id, slug]) {
  const config = configuration(process.env, lane);
  if (!command) {
    for (const [instrument, people] of Object.entries(catalogs)) {
      const db = { version: 1, window: null, rows: [] };
      const stats = await collect(db, { lane: instrument, people, today, slot: 'daily', search: () => [] });
      console.log(instrument, stats.found, 'available,', stats.matched, 'matched,', stats.offline, 'unavailable');
      for (const row of db.rows)
        console.log(
          row.id,
          row.slug || 'no matching profile',
          row.slug ? route(row, config) || 'needs transcript' : ''
        );
    }
    return;
  }
  check(['--check', '--review'].includes(command) && Object.hasOwn(catalogs, lane) && validId(id));
  const artist = catalogs[lane].find(item => item.slug === slug);
  check(artist);
  if (config.audio && !route({ id, slug }, config))
    config.episodes = { ...(await publisherEpisodes(lane, [artist])), ...episodes };
  const options = { lane, today, artist, config, entries: lane === 'guitar' ? rigs[slug] : artist.eras };
  check(route({ id, slug }, config));
  if (command === '--review') {
    check(process.env.CLAUDE_CODE_OAUTH_TOKEN);
    const review = await inspect({ id, slug }, options);
    console.log(id, slug, review.status, review.proposal?.source || '');
  } else {
    const { transcript } = await receive({ id, slug }, options);
    console.log(id, slug, transcript.kind, transcript.duration, 'seconds,', transcript.cues.length, 'cues');
  }
}

try {
  await preview(process.argv.slice(2));
} catch {
  console.error(
    'Preview unavailable. Check the source, transcript route, credentials and arguments in docs/rundowns.md.'
  );
  process.exitCode = 1;
}
