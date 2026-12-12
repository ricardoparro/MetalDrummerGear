import { getDatabase } from '../../lib/database.js';
import { votes, validPoll } from '../../lib/tools/persistence.js';
import { generateWeeklyBattle } from '../../packages/frontend/data/battles.js';

export function createVoteHandler(connect = getDatabase) {
  return async function handler(req,res) {
    res.setHeader('Cache-Control','no-store');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (!['GET','POST'].includes(req.method)) return res.status(405).end();
    const poll = req.query.battleId ?? req.body?.battleId ?? generateWeeklyBattle().id;
    if (!validPoll(poll)) return res.status(400).json({error:'Invalid matchup'});
    const choice = req.method === 'POST' ? req.body?.choice : null;
    if (req.method === 'POST' && !['drummer1','drummer2'].includes(choice))
      return res.status(400).json({error:'Invalid vote'});
    try {
      return res.status(200).json(await votes(await connect(),req,poll,choice));
    } catch {
      return res.status(503).json({error:'Voting is temporarily unavailable.'});
    }
  };
}
export default createVoteHandler();
