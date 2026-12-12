import { createHmac } from 'node:crypto';
import { drummers } from '../../api/drummers/index.js';
import { generateWeeklyBattle, resolveBattle } from '../../packages/frontend/data/battles.js';

const names = new Map(drummers.map(d => [d.id,d.name]));
const slugs = new Set(drummers.map(d => d.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')));
const categories = ['custom','technical','influence','speed','showmanship','versatility','power'];

export function validPoll(poll) {
  if (typeof poll !== 'string' || poll.length > 130) return false;
  const weekly = generateWeeklyBattle();
  if (poll === weekly.id) return true;
  if (poll.startsWith(weekly.id + '-')) {
    return resolveBattle(poll.slice(weekly.id.length + 1),drummers,weekly)?.id === poll;
  }
  const pair = poll.split('-vs-');
  return pair.length === 2 && pair[0] !== pair[1] && pair.every(s=>slugs.has(s));
}

// One pseudonymous key per poll. A network address cannot be read from it or
// used to connect a vote with a subscription or a vote in another poll.
export async function votes(db, req, poll, choice) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.headers['x-real-ip'] || 'unknown';
  const voter = createHmac('sha256',process.env.CRON_SECRET)
    .update(JSON.stringify(['vote',poll,ip,req.headers['user-agent'] || ''])).digest('hex');
  let accepted;
  if (choice) {
    const saved = await db.query(`INSERT INTO metalforge_tools.votes(poll,voter,choice)
      VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING choice`,[poll,voter,choice]);
    accepted = saved.length === 1;
  }
  const [row] = await db.query(`SELECT
      count(*) FILTER (WHERE choice='drummer1')::int AS drummer1,
      count(*) FILTER (WHERE choice='drummer2')::int AS drummer2,
      max(choice) FILTER (WHERE voter=$2) AS mine
    FROM metalforge_tools.votes WHERE poll=$1`,[poll,voter]);
  return {
    battleId:poll, votes:{ drummer1:row.drummer1, drummer2:row.drummer2 },
    total:row.drummer1 + row.drummer2, hasVoted:!!row.mine, choice:row.mine,
    ...(choice ? {success:accepted} : {}),
    ...(accepted===false ? {error:'Already voted'} : {}),
  };
}

export const rankingId = id => typeof id === 'string' && /^[a-z0-9]{6,12}$/.test(id);

// Only the selected roster positions are shareable. Discard client-supplied names,
// timestamps, photos, and arbitrary extra fields.
export function cleanRanking(body) {
  const {id, category='custom', tiers} = body || {};
  if (!rankingId(id) || !categories.includes(category)) return null;
  const seen = new Set();
  const ranking = {id,category,tiers:{}};
  for (const tier of ['S','A','B','C','D','F']) {
    if (!Array.isArray(tiers?.[tier]) || tiers[tier].length > names.size) return null;
    ranking.tiers[tier] = [];
    for (const d of tiers[tier]) {
      if (!names.has(d?.id) || seen.has(d.id)) return null;
      seen.add(d.id);
      ranking.tiers[tier].push({id:d.id,name:names.get(d.id)});
    }
  }
  return seen.size ? ranking : null;
}
