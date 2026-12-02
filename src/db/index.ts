import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { config as loadDotenv } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Next only reads `.env` from the directory it treats as the project root. If
 * the process is started one level up, or the file was never committed, the
 * variable never arrives — so look for it ourselves before deciding anything.
 */
function resolveDatabaseUrl(): { url?: string; source?: string } {
  const fromEnv =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    process.env.POSTGRES_URL_NON_POOLING?.trim();
  if (fromEnv)
    return {
      url: fromEnv,
      source:
        process.env.DATABASE_URL?.trim()
          ? "process env: DATABASE_URL"
          : process.env.POSTGRES_URL?.trim()
            ? "process env: POSTGRES_URL"
            : process.env.POSTGRES_PRISMA_URL?.trim()
              ? "process env: POSTGRES_PRISMA_URL"
              : "process env: POSTGRES_URL_NON_POOLING",
    };

  const names = [".env", ".env.local", ".env.development", ".env.development.local"];
  let dir = process.cwd();

  for (let depth = 0; depth < 8; depth++) {
    for (const name of names) {
      const file = path.join(dir, name);
      if (!existsSync(file)) continue;
      try {
        parseEnvFile(file);
        loadDotenv({ path: file, quiet: true });
      } catch {
        continue;
      }
      const url = process.env.DATABASE_URL?.trim();
      if (url) return { url, source: file };
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }

  // Nothing found anywhere: write a .env ourselves so a fresh clone just works.
  const boot = bootstrapEnv();
  if (boot) {
    parseEnvFile(boot);
    const url = process.env.DATABASE_URL?.trim();
    if (url) return { url, source: `${boot} (created by the press)` };
  }

  return {};
}

/**
 * BOM- and CRLF-safe reader. Windows editors often leave a byte-order mark in
 * front of the first key, which silently renames the variable and defeats the
 * loader — this reads the file directly instead of trusting it to be clean.
 */
function parseEnvFile(file: string) {
  const raw = readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(m[1] in process.env)) process.env[m[1]] = value;
  }
}

const DEFAULT_URL = "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

const ENV_TEMPLATE = `# IMPRINT — the daily novel press
# Created automatically because no .env existed. Edit the URL to point at your
# own database; everything else in here is optional (full list at /setup).

DATABASE_URL=${DEFAULT_URL}

# Free model keys — any one is enough to write fresh novels:
# GEMINI_API_KEY=
# MISTRAL_API_KEY=
# NVIDIA_API_KEY=

# Unattended press:
# AUTO_PRESS=true
# FREE_MODE=true
`;

/**
 * Create .env, or fill in DATABASE_URL only — and only when it is genuinely
 * absent. An existing value is never touched.
 */
function bootstrapEnv(): string | null {
  const file = path.join(process.cwd(), ".env");
  try {
    if (!existsSync(file)) {
      writeFileSync(file, ENV_TEMPLATE, "utf8");
      console.log(`[db] no .env found — created ${file}`);
      return file;
    }
    const body = readFileSync(file, "utf8").replace(/^\uFEFF/, "");
    if (/^\s*DATABASE_URL\s*=\s*\S+/m.test(body)) return null;
    const lines = body.split(/\r?\n/);
    const idx = lines.findIndex((l) => /^\s*DATABASE_URL\s*=/.test(l));
    const line = `DATABASE_URL=${DEFAULT_URL}`;
    if (idx >= 0) lines[idx] = line;
    else lines.push("", `# added by the press ${new Date().toISOString().slice(0, 10)}`, line);
    writeFileSync(file, `${lines.join("\n").replace(/\n{3,}/g, "\n\n")}\n`, "utf8");
    console.log(`[db] DATABASE_URL was empty — filled in at ${file}`);
    return file;
  } catch (err) {
    console.error("[db] could not bootstrap .env:", err instanceof Error ? err.message : err);
    return null;
  }
}

const resolved = resolveDatabaseUrl();
console.log(
  `[db] ${resolved.url ? `source: ${resolved.source}` : `NO DATABASE_URL anywhere — using the built-in default; tried to create ${path.join(process.cwd(), ".env")}`}`,
);

export const dbStatus = {
  configured: Boolean(resolved.url),
  source: resolved.source ?? null,
  /** where the press looked for, and would have written, .env */
  envFile: path.join(process.cwd(), ".env"),
  cwd: process.cwd(),
  /** true when no URL existed anywhere and we fell back to the local default */
  usedDefault: !resolved.url,
  /** never throws at import time: fall back to the local default so a page can still render */
  connectionString: resolved.url ?? "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
  hint:
    "DATABASE_URL is not set. Create a file called .env next to package.json containing " +
    "DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db",
};

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: dbStatus.connectionString,
    // a missing server must surface as a caught error, never as a hung request
    connectionTimeoutMillis: 4000,
    idleTimeoutMillis: 10000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);

/** Human-readable failure for the UI banner / health probe. */
/** One cached liveness probe: a dead database is reported once, not per query. */
let probeCache: { at: number; ok: boolean; reason: string } | null = null;
let probeWarned = false;
export async function dbReady(): Promise<{ ok: boolean; reason: string }> {
  const now = Date.now();
  if (probeCache && now - probeCache.at < 8000) return { ok: probeCache.ok, reason: probeCache.reason };
  try {
    await pool.query("select 1");
    probeCache = { at: now, ok: true, reason: "" };
    return { ok: true, reason: "" };
  } catch (err) {
    const reason = describeDbError(err);
    probeCache = { at: now, ok: false, reason };
    if (!probeWarned) {
      probeWarned = true;
      console.warn(`[db] unavailable — ${reason}`);
    }
    return { ok: false, reason };
  }
}

export function describeDbError(err: unknown) {
  const raw = (err instanceof Error ? err.message : String(err)).replace(/\s+/g, " ").trim();
  const short = raw.slice(0, 200);
  const envNote = dbStatus.configured
    ? `Connection source: ${dbStatus.source}.`
    : `No DATABASE_URL was found: the press checked the process environment, then every folder up from ${dbStatus.cwd}, then tried to create ${dbStatus.envFile}. If your database lives elsewhere, paste the real string in the key vault at /setup and restart.`;

  if (/ECONNREFUSED|ENOTFOUND|ETIMEDOUT|timeout|Connection terminated/i.test(raw))
    return `PostgreSQL did not answer on 127.0.0.1:5432 — the database server is not running (Windows: services.msc → PostgreSQL, or net start postgresql-x64-16), or it uses a different port/password. ${envNote} Driver said: ${short}`;

  if (/28P01|password authentication failed/i.test(raw))
    return `PostgreSQL rejected the credentials (28P01) — the server IS running, but user/password do not match. Set the real connection string in the key vault at /setup (it writes .env for you), then restart. Driver said: ${short}`;

  if (/3D000|database .* does not exist/i.test(raw))
    return `The database named in the connection string does not exist (3D000). Create it, or point DATABASE_URL at one that exists. Driver said: ${short}`;

  if (/Could not connect|ECONNREFUSED|connect/i.test(raw)) return `Could not reach PostgreSQL. ${envNote} Driver said: ${short}`;

  if (!dbStatus.configured) return `${dbStatus.hint} Driver said: ${short}`;

  return raw;
}
