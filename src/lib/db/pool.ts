import dns from "node:dns";
import net from "node:net";
import { Pool } from "pg";

dns.setDefaultResultOrder("ipv4first");
if (typeof net.setDefaultAutoSelectFamily === "function") {
  net.setDefaultAutoSelectFamily(false);
}

declare global {
  var __mpPgPool: Pool | undefined;
}

/** Returns a shared pg.Pool instance or null when DATABASE_URL is not configured. */
export function getPgPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  if (!globalThis.__mpPgPool) {
    globalThis.__mpPgPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10_000,
    });

    globalThis.__mpPgPool.on("error", (err) => {
      console.error("[db/pool] idle client error:", err.message);
    });
  }

  return globalThis.__mpPgPool;
}

/** Runs a parameterized query with automatic retries on transient pooler connect drops. */
export async function dbQuery<R extends Record<string, unknown> = Record<string, unknown>>(
  pool: Pool,
  sql: string,
  params: unknown[] = []
) {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await pool.query<R>(sql, params);
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const transient =
        msg.includes("Connection terminated") ||
        msg.includes("timeout") ||
        msg.includes("ECONNRESET");
      if (!transient || attempt === 2) throw err;
    }
  }
  throw lastErr;
}

/** Runs a DB query safely with timeout protection and falls back on any failure. */
export async function queryWithFallback<T>(
  label: string,
  fn: (pool: Pool) => Promise<T>,
  fallback: () => T
): Promise<{ data: T; fromDb: boolean }> {
  const pool = getPgPool();
  if (!pool) {
    return { data: fallback(), fromDb: false };
  }

  try {
    const result = await Promise.race<T>([
      fn(pool),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Timeout (${label})`)), 7_500)
      ),
    ]);
    return { data: result, fromDb: true };
  } catch (err) {
    console.warn(
      `[cms/fallback] "${label}" failed, serving static data:`,
      err instanceof Error ? err.message : String(err)
    );
    return { data: fallback(), fromDb: false };
  }
}

export interface DbHealthStatus {
  connected: boolean;
  configured: boolean;
  latencyMs: number | null;
  error?: string;
}

/** Checks PostgreSQL connectivity for the Admin Dashboard status pill. */
export async function checkDbHealth(): Promise<DbHealthStatus> {
  const pool = getPgPool();
  if (!pool) {
    return {
      connected: false,
      configured: false,
      latencyMs: null,
      error: "DATABASE_URL is not set",
    };
  }

  const started = Date.now();
  try {
    await pool.query("SELECT 1");
    return {
      connected: true,
      configured: true,
      latencyMs: Date.now() - started,
    };
  } catch (err) {
    return {
      connected: false,
      configured: true,
      latencyMs: Date.now() - started,
      error: err instanceof Error ? err.message : "Database unreachable",
    };
  }
}
