let database;

// Production never falls back to process memory or the function filesystem.
export async function getDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('Newsletter DATABASE_URL is not configured');
  if (!database) {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(process.env.DATABASE_URL);
    database = { query: (text, values = []) => sql.query(text, values) };
  }
  return database;
}
