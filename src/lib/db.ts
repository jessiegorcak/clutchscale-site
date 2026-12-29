import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __csPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __csSchemaReady: Promise<void> | undefined;
}

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!global.__csPool) {
    global.__csPool = new Pool({
      connectionString: url,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000,
      ssl: url.includes("railway.internal") || url.includes("localhost")
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return global.__csPool;
}

export async function ensureLeadsTable(): Promise<Pool | null> {
  const pool = getPool();
  if (!pool) return null;
  if (!global.__csSchemaReady) {
    global.__csSchemaReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS leads (
          id TEXT PRIMARY KEY,
          full_name TEXT NOT NULL,
          email TEXT NOT NULL,
          company TEXT,
          phone TEXT,
          service TEXT NOT NULL,
          budget TEXT NOT NULL,
          message TEXT NOT NULL,
          sms_consent BOOLEAN NOT NULL DEFAULT FALSE,
          sms_consent_text TEXT,
          source_url TEXT,
          user_agent TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
      `)
      .then(() => undefined)
      .catch((err) => {
        global.__csSchemaReady = undefined;
        throw err;
      });
  }
  await global.__csSchemaReady;
  return pool;
}

export async function checkDbHealth(): Promise<{ connected: boolean; mode: "postgres" | "unconfigured"; error?: string }> {
  const pool = getPool();
  if (!pool) return { connected: false, mode: "unconfigured" };
  try {
    await ensureLeadsTable();
    await pool.query("SELECT 1");
    return { connected: true, mode: "postgres" };
  } catch (err) {
    return { connected: false, mode: "postgres", error: err instanceof Error ? err.message : "DB error" };
  }
}
