import { Pool, type PoolConfig, type QueryResult, type QueryResultRow } from "pg";
import os from "os";

// Global singleton for dev hot-reload safety
declare global {
  // eslint-disable-next-line no-var
  var __pgPoolInstance: Pool | undefined;
  // eslint-disable-next-line no-var
  var __pgAltPoolInstance: Pool | undefined;
}

const REMOTE_DEFAULT_HOST = "168.119.64.101";
const LOCAL_DEFAULT_HOST = "127.0.0.1";
const REMOTE_DEFAULT_PORT = 5432;
const REMOTE_DEFAULT_DB = "shyle879";
const REMOTE_DEFAULT_USER = "shyle879";
const REMOTE_DEFAULT_PASS = "mhYwv0VQC8NF3ioX9ZJ5mBazV";

/**
 * Checks if the current Node process is executing on the production server (168.119.64.101).
 * When running ON the production server, connecting to 127.0.0.1 reaches local PostgreSQL with zero NAT/firewall latency.
 */
export function isRunningOnRemoteServer(): boolean {
  try {
    const ifaces = os.networkInterfaces();
    for (const name of Object.keys(ifaces)) {
      for (const net of ifaces[name] || []) {
        if (net.address === REMOTE_DEFAULT_HOST) return true;
      }
    }
  } catch {}
  return false;
}

export function resolveDbHost(): string {
  const custom = (process.env.DB_HOST || process.env.PGHOST || "").trim();
  
  // If explicitly running on the production server itself, 127.0.0.1 is the direct local loopback
  if (isRunningOnRemoteServer()) {
    return LOCAL_DEFAULT_HOST;
  }

  if (custom && custom !== "127.0.0.1" && custom !== "localhost") {
    return custom;
  }

  // If custom is 127.0.0.1 or localhost but we are on Linux server, respect 127.0.0.1
  if (process.platform === "linux" && (custom === "127.0.0.1" || custom === "localhost")) {
    return LOCAL_DEFAULT_HOST;
  }

  // External client (e.g. Vercel or developer machine) connecting to the remote VPS
  return REMOTE_DEFAULT_HOST;
}

function resolveConnectionString(targetHost?: string): string | undefined {
  let url = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRESQL_URL;
  if (!url) return undefined;
  if (targetHost) {
    url = url.replace(/@([^:]+):/, `@${targetHost}:`);
  }
  return url;
}

function createPoolConfig(targetHost: string): PoolConfig {
  const isDirect = targetHost === REMOTE_DEFAULT_HOST || targetHost === LOCAL_DEFAULT_HOST || targetHost === "localhost";
  const sslEnabled = isDirect
    ? false
    : (process.env.DB_SSL === "true" || process.env.PGSSL === "true");

  return {
    host: targetHost,
    port: parseInt(process.env.DB_PORT || process.env.PGPORT || String(REMOTE_DEFAULT_PORT), 10),
    database: process.env.DB_NAME || process.env.PGDATABASE || REMOTE_DEFAULT_DB,
    user: process.env.DB_USER || process.env.PGUSER || REMOTE_DEFAULT_USER,
    password: process.env.DB_PASSWORD || process.env.PGPASSWORD || REMOTE_DEFAULT_PASS,
    ssl: sslEnabled ? { rejectUnauthorized: false } : false,
    max: parseInt(process.env.DB_POOL_MAX || "10", 10),
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 4000,
  };
}

const primaryHost = resolveDbHost();
const alternateHost = primaryHost === LOCAL_DEFAULT_HOST ? REMOTE_DEFAULT_HOST : LOCAL_DEFAULT_HOST;

const primaryPool: Pool = globalThis.__pgPoolInstance ?? new Pool(createPoolConfig(primaryHost));
const altPool: Pool = globalThis.__pgAltPoolInstance ?? new Pool(createPoolConfig(alternateHost));

primaryPool.on("error", (err) => {
  console.error("[PostgreSQL Primary Pool Error]:", err.message);
});

altPool.on("error", (err) => {
  console.error("[PostgreSQL Alternate Pool Error]:", err.message);
});

if (process.env.NODE_ENV !== "production") {
  globalThis.__pgPoolInstance = primaryPool;
  globalThis.__pgAltPoolInstance = altPool;
}

let activePool = primaryPool;
let secondaryPool = altPool;
let dbOfflineUntil = 0;
const DB_OFFLINE_COOLDOWN_MS = 20000;

export const pool = activePool;

export async function query<R extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<R>> {
  const start = Date.now();
  if (dbOfflineUntil > Date.now()) {
    const err: any = new Error("PostgreSQL temporarily offline (cooldown active)");
    err.code = "ECONNREFUSED";
    throw err;
  }
  try {
    const res = await activePool.query(text, params) as QueryResult<R>;
    dbOfflineUntil = 0;
    if (process.env.NODE_ENV === "development") {
      console.log("[PostgreSQL Query]", { text: text.slice(0, 80), duration: Date.now() - start, rows: res.rowCount });
    }
    return res;
  } catch (err: any) {
    const isConnErr =
      err.code === "ECONNREFUSED" ||
      err.code === "ETIMEDOUT" ||
      err.code === "ENOTFOUND" ||
      err.message?.includes("timeout") ||
      err.message?.includes("Connection terminated") ||
      err.message?.includes("failed to connect");

    if (isConnErr && secondaryPool) {
      console.warn(`[PostgreSQL] Active pool failed (${err.message}). Retrying on secondary pool...`);
      try {
        const res = await secondaryPool.query(text, params) as QueryResult<R>;
        // Swap pools so subsequent queries hit the working pool immediately
        const temp = activePool;
        activePool = secondaryPool;
        secondaryPool = temp;
        dbOfflineUntil = 0;
        console.log(`[PostgreSQL] Swapped to healthy database pool.`);
        return res;
      } catch (altErr: any) {
        dbOfflineUntil = Date.now() + DB_OFFLINE_COOLDOWN_MS;
        console.error(`[PostgreSQL] Both database pools failed (cooling down 20s).`, altErr.message);
        throw altErr;
      }
    }
    throw err;
  }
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
    const res = await query(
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
  } catch (err: any) {
    console.error("PostgreSQL connection check failed:", err.message);
    return { success: false, host: resolveDbHost(), error: err.message };
  }
}

export default pool;
