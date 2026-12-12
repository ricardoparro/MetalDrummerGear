import { getDatabase } from '../../lib/database.js';
import { rankingId } from '../../lib/tools/persistence.js';

export function createReadRankingHandler(connect = getDatabase) {
  return async function handler(req,res) {
    res.setHeader('Cache-Control','no-store');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'GET') return res.status(405).end();
    const {id} = req.query;
    if (!rankingId(id)) return res.status(400).json({error:'Invalid tier list ID'});
    try {
      const [row] = await (await connect()).query(`SELECT ranking,created_at FROM metalforge_tools.rankings
        WHERE id=$1 AND expires_at>now()`,[id]);
      if (!row) return res.status(404).json({error:'Ranking not found or expired'});
      return res.status(200).json({...row.ranking,createdAt:row.created_at});
    } catch {
      return res.status(503).json({error:'Unable to retrieve the ranking right now.'});
    }
  };
}
export default createReadRankingHandler();
