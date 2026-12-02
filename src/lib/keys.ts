import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * The key vault — paste a free model key into the app, press save, and the
 * press starts writing. No file editing, no restart: the value is written to
 * .env (so it survives a reboot) *and* injected into the running process.
 */

export const KEYABLE = [
  "DATABASE_URL",
  "GEMINI_API_KEY",
  "NVIDIA_API_KEY",
  "OPENROUTER_API_KEY",
  "OPENROUTER_BASE_URL",
  "OPENROUTER_MODEL",
  "AGNES_API_KEY",
  "AGNES_BASE_URL",
  "AGNES_MODEL",
  "BAZAARLINK_API_KEY",
  "BAZAARLINK_BASE_URL",
  "BAZAARLINK_MODEL",
  "GEMINI_IMAGE_MODEL",
  "NVIDIA_IMAGE_MODEL",
  "KDP_EMAIL",
  "KDP_PASSWORD",
  "KDP_SESSION_COOKIE",
  "KDP_SUBMIT",
  "KDP_AUTO_PUBLISH",
  "FREE_MODE",
] as const;

export type KeyName = (typeof KEYABLE)[number];

export const KEY_HINTS: Record<string, { label: string; get: string; blurb: string }> = {
  DATABASE_URL: {
    label: "Database connection",
    get: "postgresql://user:password@host:5432/dbname",
    blurb: "The press writes this into .env for you. Saving a new one needs a restart.",
  },
  GEMINI_API_KEY: {
    label: "Google Gemini (recommended)",
    get: "aistudio.google.com/apikey",
    blurb: "Uses gemini-3.8-flash (Sep 2026, free tier). Best JSON discipline and speed.",
  },
  NVIDIA_API_KEY: {
    label: "NVIDIA NIM",
    get: "build.nvidia.com",
    blurb: "Uses nemotron-3-ultra + llama-3.3-70b fallback (free tier). Also enables image generation.",
  },
  OPENROUTER_API_KEY: {
    label: "OpenRouter",
    get: "openrouter.ai/keys",
    blurb: "OpenAI-compatible router over many free models. Use model ids like openrouter/free or google/gemma-4-31b-it:free.",
  },
  AGNES_API_KEY: {
    label: "Agnes AI",
    get: "platform.agnes-ai.com",
    blurb: "OpenAI-compatible free provider. Suggested model: agnes-2.5-flash.",
  },
  BAZAARLINK_API_KEY: {
    label: "BazaarLink",
    get: "bazaarlink.ai/keys",
    blurb: "OpenAI-compatible free router. Suggested model: auto:free.",
  },
  KDP_EMAIL: { label: "KDP login email", get: "your Amazon KDP account", blurb: "With KDP_PASSWORD or KDP_SESSION_COOKIE this switches the agent to live publishing." },
  KDP_PASSWORD: { label: "KDP password", get: "your Amazon KDP password", blurb: "Leave empty if you use 2FA — paste a session cookie instead." },
  KDP_SESSION_COOKIE: { label: "KDP session cookie", get: "dev tools → kdp.amazon.com → cookie header", blurb: "The way in when your account has two-factor authentication." },
};

const NAME_RE = /^[A-Z][A-Z0-9_]{1,48}$/;

function envFile() {
  return path.join(process.cwd(), ".env");
}

export function mask(value: string) {
  if (!value) return "";
  const v = value.trim();
  return v.length <= 8 ? "••••" : `${"•".repeat(8)}${v.slice(-4)}`;
}

export function keyStatus() {
  return KEYABLE.map((name) => {
    const raw = process.env[name]?.trim() || "";
    return {
      name,
      present: Boolean(raw),
      masked: raw ? mask(raw) : "",
      label: KEY_HINTS[name]?.label ?? name,
      get: KEY_HINTS[name]?.get ?? "",
      blurb: KEY_HINTS[name]?.blurb ?? "",
      secret: name.includes("KEY") || name.includes("PASSWORD") || name.includes("COOKIE") || name === "DATABASE_URL",
    };
  });
}

/** Write or update a single variable in .env, preserving everything else. */
export function saveKey(name: string, value: string): { ok: boolean; error?: string; masked?: string } {
  if (!(KEYABLE as readonly string[]).includes(name)) return { ok: false, error: "That variable is not on the allow-list." };
  if (!NAME_RE.test(name)) return { ok: false, error: "Bad variable name." };

  const clean = value.trim().replace(/\r?\n/g, "");
  if (clean.length > 400) return { ok: false, error: "That value is too long." };
  if (/[^\x20-\x7E]/.test(clean)) return { ok: false, error: "Paste plain ASCII only." };

  // live, immediately — no restart required
  if (clean) process.env[name] = clean;
  else delete process.env[name];

  const file = envFile();
  try {
    const existing = existsSync(file) ? readFileSync(file, "utf8").replace(/^\uFEFF/, "") : "";
    const lines = existing.split(/\r?\n/);
    const idx = lines.findIndex((l) => l.trim().startsWith(`${name}=`));
    const line = `${name}=${clean}`;
    if (clean === "") {
      if (idx >= 0) lines.splice(idx, 1);
    } else if (idx >= 0) {
      lines[idx] = line;
    } else {
      while (lines.length && lines[lines.length - 1] === "") lines.pop();
      lines.push("", `# saved from the app ${new Date().toISOString().slice(0, 10)}`, line);
    }
    const tmp = `${file}.tmp`;
    writeFileSync(tmp, `${lines.join("\n").replace(/\n{3,}/g, "\n\n")}\n`, "utf8");
    renameSync(tmp, file);
    return { ok: true, masked: clean ? mask(clean) : "" };
  } catch (err) {
    // the process already has it, so the press works now even if the file didn't take
    return { ok: true, masked: clean ? mask(clean) : "", error: `Saved in memory; could not write .env (${err instanceof Error ? err.message : "unknown"}).` };
  }
}
