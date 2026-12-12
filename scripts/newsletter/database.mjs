import { readFile } from 'node:fs/promises';
import { getDatabase } from '../../lib/newsletter/database.js';
import { NewsletterStore } from '../../lib/newsletter/store.js';

export async function migrate(db) {
  for (const file of ['001-newsletter.sql','002-newsletter-instruments.sql','003-newsletter-independent-signups.sql']) {
    const sql = await readFile(new URL('../../migrations/' + file, import.meta.url), 'utf8');
    for (const statement of sql.split(';').map(s=>s.trim()).filter(Boolean)) await db.query(statement);
  }
}
export async function openStore({local=false,memory=false}={}) {
  if(local||memory){
    if(process.env.NODE_ENV==='production')throw new Error('Local database is forbidden in production');
    const {PGlite}=await import('@electric-sql/pglite');
    const db=new PGlite(memory?undefined:new URL('../../.newsletter/postgres',import.meta.url).pathname);
    const connection={query:async(text,values=[]) => (await db.query(text,values)).rows};
    await migrate(connection);
    return {store:new NewsletterStore(connection),close:()=>db.close()};
  }
  const db=await getDatabase();
  return {store:new NewsletterStore(db),close:()=>db.close()};
}
