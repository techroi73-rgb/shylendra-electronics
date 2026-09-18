import { Pool, type PoolConfig, type QueryResult, type QueryResultRow } from "pg";

// Global singleton for dev hot-reload safety
declare global {
  // eslint-disable-next-line no-var
  var __pgPoolInstance: Pool | undefined;
}

const REMOTE_DEFAULT_HOST = "168.119.64.101";
const REMOTE_DEFAULT_PORT = 5432;
const REMOTE_DEFAULT_DB = "shyle879";
const REMOTE_DEFAULT_USER = "shyle879";
const REMOTE_DEFAULT_PASS = "mhYwv0VQC8NF3ioX9ZJ5mBazV";

export function resolveDbHost(): string {
  const custom = (process.env.DB_HOST || process.env.PGHOST || "").trim();
  if (!custom || custom === "127.0.0.1" || custom === "localhost") {
    return REMOTE_DEFAULT_HOST;
  }
  return custom;
}

function resolveConnectionString(): string | undefined {
  let url = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRESQL_URL;
  if (!url) return undefined;
  if (url.includes("@127.0.0.1:") || url.includes("@localhost:")) {
    url = url.replace("@127.0.0.1:", `@${REMOTE_DEFAULT_HOST}:`).replace("@localhost:", `@${REMOTE_DEFAULT_HOST}:`);
  }
  return url;
}

function createPool(): Pool {
  const connectionString = resolveConnectionString();
  const host = resolveDbHost();
  const isDirectRemote = host === REMOTE_DEFAULT_HOST || host === "127.0.0.1" || host === "localhost";

  // 168.119.64.101 does not support SSL. Only enable SSL for external cloud databases (e.g. Supabase/Neon)
  const sslEnabled = isDirectRemote
    ? false
    : (process.env.DB_SSL === "true" ||
       process.env.PGSSL === "true" ||
       (connectionString ? connectionString.includes("sslmode=require") : false));

  const poolConfig: PoolConfig = connectionString
    ? {
        connectionString,
        ssl: sslEnabled ? { rejectUnauthorized: false } : false,
        max: parseInt(process.env.DB_POOL_MAX || "10", 10),
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 5000,
      }
    : {
        host,
        port: parseInt(process.env.DB_PORT || process.env.PGPORT || String(REMOTE_DEFAULT_PORT), 10),
        database: process.env.DB_NAME || process.env.PGDATABASE || REMOTE_DEFAULT_DB,
        user: process.env.DB_USER || process.env.PGUSER || REMOTE_DEFAULT_USER,
        password: process.env.DB_PASSWORD || process.env.PGPASSWORD || REMOTE_DEFAULT_PASS,
        ssl: sslEnabled ? { rejectUnauthorized: false } : false,
        max: parseInt(process.env.DB_POOL_MAX || "10", 10),
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 5000,
      };

  const pool = new Pool(poolConfig);

  pool.on("error", (err) => {
    console.error("Unexpected error on idle PostgreSQL client:", err.message);
  });

  return pool;
}

export const pool: Pool = globalThis.__pgPoolInstance ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalThis.__pgPoolInstance = pool;
}

// Bind the original pool.query BEFORE any overrides to prevent infinite recursion
const _rawQuery = pool.query.bind(pool);

export async function query<R extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<R>> {
  const start = Date.now();
  const res = await _rawQuery(text, params) as QueryResult<R>;
  const duration = Date.now() - start;
  if (process.env.NODE_ENV === "development") {
    console.log("[PostgreSQL Query]", { text, duration, rows: res.rowCount });
  }
  return res;
}

export async function testDatabaseConnection(): Promise<{
  success: boolean;
  database?: string;
  serverTime?: string;
  version?: string;
  host?: string;
  error?: string;
}> {
  try {
    const client = await pool.connect();
    try {
      const res = await client.query(
        "SELECT current_database() as database, now() as server_time, version() as version;"
      );
      const row = res.rows[0];
      return {
        success: true,
        database: row.database,
        serverTime: row.server_time,
        version: row.version,
        host: resolveDbHost(),
      };
    } finally {
      client.release();
    }
  } catch (err: any) {
    console.error("PostgreSQL connection check failed:", err.message);
    return { success: false, host: resolveDbHost(), error: err.message };
  }
}

// Export pool as default — do NOT Object.assign query onto pool
// (that would override pool.query causing infinite recursion)
export default pool;
