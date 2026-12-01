let database;

// Production never falls back to process memory or the function filesystem.
export async function getDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('Newsletter DATABASE_URL is not configured');
  if (!database) {
    const { Pool } = await import('pg');
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 2,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 5000,
      allowExitOnIdle: true,
      ssl: { rejectUnauthorized: true, ...(process.env.DATABASE_CA_CERT ? { ca: process.env.DATABASE_CA_CERT } : {}) },
    });
    // Supabase's transaction pooler requires unnamed queries, not prepared statements.
    pool.on('error', () => console.error('Newsletter database idle connection failed'));
    database = {
      query: async (text, values = []) => (await pool.query(text, values)).rows,
      close: async () => { await pool.end(); database = undefined; },
    };
  }
  return database;
}
