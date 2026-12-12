import { getDatabase } from '../../lib/database.js';
import { cleanRanking } from '../../lib/tools/persistence.js';

export function createRankingHandler(connect = getDatabase) {
  return async function handler(req,res) {
    res.setHeader('Cache-Control','no-store');
    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).end();
    const data = cleanRanking(req.body);
    if (!data) return res.status(400).json({error:'Invalid ranking'});
    try {
      const db = await connect();
      await db.query('DELETE FROM metalforge_tools.rankings WHERE expires_at<=now()');
      const saved = await db.query(`INSERT INTO metalforge_tools.rankings(id,ranking)
        VALUES($1,$2::jsonb) ON CONFLICT DO NOTHING RETURNING id`,[data.id,JSON.stringify(data)]);
      if (!saved.length) return res.status(409).json({error:'Link already taken. Try again.'});
      return res.status(200).json({success:true,id:data.id,url:`https://metalforge.io/tier-list/${data.id}`});
    } catch {
      return res.status(503).json({error:'Unable to save the ranking right now.'});
    }
  };
}
export default createRankingHandler();
