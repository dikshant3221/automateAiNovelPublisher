import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { desc, eq, ne } from "drizzle-orm";
import { db, dbStatus, describeDbError } from "@/db";
import { novels, phaseLogs, publishJobs } from "@/db/schema";
import { providerSummary } from "@/lib/providers";
import { ensureSeed, startPipeline } from "@/lib/pipeline";
import { runJob } from "@/lib/kdp";
import { renderProof } from "@/lib/pdf";

/**
 * The Doctor — a bot that reads the whole machine, says plainly what is
 * wrong, and repairs whatever can be repaired without a human.
 *
 * diagnose() is read-only. repair() applies every safe fix and re-reads.
 */

export type CheckState = "ok" | "warn" | "fail";
export type Check = {
  id: string;
  label: string;
  state: CheckState;
  detail: string;
  fix?: string;
  repairable?: string;
};

export type Diagnosis = {
  checks: Check[];
  summary: { ok: number; warn: number; fail: number };
  generatedAt: string;
};

const ACTIVE_JOB = ["queued", "preparing", "uploading", "metadata"];
const ACTIVE_NOVEL = ["queued", "drafting", "setting", "proofing"];
const STUCK_MS = 12 * 60 * 1000;

async function safe<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch {
    return null;
  }
}

export async function diagnose(): Promise<Diagnosis> {
  const checks: Check[] = [];

  /* ── 1 · database ── */
  const dbOk = await safe(() => db.execute(`select 1`));
  checks.push(
    dbOk
      ? {
          id: "db",
          label: "PostgreSQL",
          state: "ok",
          detail: `Connected${dbStatus.configured ? ` via ${dbStatus.source}` : " (using the default local connection — DATABASE_URL not set)"}.`,
        }
      : {
          id: "db",
          label: "PostgreSQL",
          state: "fail",
          detail: "The database did not answer.",
          fix: dbStatus.hint,
        },
  );

  /* ── 2 · schema & ledger ── */
  const novelCount = await safe(() => db.select().from(novels));
  if (novelCount === null) {
    checks.push({
      id: "ledger",
      label: "Ledger tables",
      state: "fail",
      detail: "Tables are missing or unreadable.",
      fix: "Run `npx drizzle-kit push` in the project folder.",
      repairable: "push-schema",
    });
  } else if (novelCount.length === 0) {
    checks.push({
      id: "ledger",
      label: "Ledger tables",
      state: "warn",
      detail: "Tables exist but the ledger is empty — no production record.",
      fix: "The first page load seeds eleven days of history.",
      repairable: "seed",
    });
  } else {
    checks.push({
      id: "ledger",
      label: "Ledger tables",
      state: "ok",
      detail: `${novelCount.length} imprints on record.`,
    });
  }

  /* ── 3 · model keys (optional by design) ── */
  const provider = await providerSummary();
  checks.push(
    provider.configured
      ? {
          id: "models",
          label: "Model routing",
          state: "ok",
          detail: `${provider.text!.label} / ${provider.text!.model} — live generation enabled${provider.image ? ", images via " + provider.image.model : ", bundled plates"}.`,
        }
      : {
          id: "models",
          label: "Model routing",
          state: "warn",
          detail: "No provider supplied — the press runs its bundled specimen manuscript. Everything works, nothing is written fresh.",
          fix: "Optional and free: add providers in the Provider Vault at /setup (Gemini, NVIDIA, OpenRouter, Agnes, BazaarLink, or any OpenAI-compatible free gateway).", 
        },
  );

  /* ── 4 · jacket assets ── */
  const assets = ["images/cover.jpg", "images/plate-intro.jpg", "images/plate-mid.jpg", "images/plate-outro.jpg", "images/press.jpg"];
  const missing = assets.filter((a) => !existsSync(path.join(process.cwd(), "public", a)));
  checks.push(
    missing.length
      ? {
          id: "assets",
          label: "Jacket & plate assets",
          state: "fail",
          detail: `Missing: ${missing.join(", ")}`,
          fix: "Restore the files under public/images/ — the cover and interior plates cannot be set without them.",
        }
      : { id: "assets", label: "Jacket & plate assets", state: "ok", detail: `${assets.length} images present.` },
  );

  /* ── 5 · PDF press (real end-to-end probe) ── */
  const probeNovel = (await safe(() => db.select().from(novels).orderBy(desc(novels.createdAt)).limit(1)))?.[0];
  if (probeNovel) {
    const bytes = await safe(async () => {
      const buf = await renderProof(probeNovel, "full");
      return buf.byteLength;
    });
    checks.push(
      bytes && bytes > 20000
        ? { id: "pdf", label: "Typesetting press", state: "ok", detail: `Proof renders end-to-end (${Math.round(bytes / 1024)} KB, ${probeNovel.pages} pp).` }
        : {
            id: "pdf",
            label: "Typesetting press",
            state: "fail",
            detail: bytes ? "The proof rendered suspiciously small — the document is probably empty." : "The proof failed to render.",
            fix: "Check @react-pdf/renderer is installed (`npm i @react-pdf/renderer`) and that public/images are readable.",
          },
    );
  }

  /* ── 6 · stuck imprints ── */
  const allNovels = (await safe(() => db.select().from(novels))) ?? [];
  const stuck = allNovels.filter((n) => ACTIVE_NOVEL.includes(n.status) && Date.now() - new Date(n.createdAt).getTime() > STUCK_MS);
  checks.push(
    stuck.length
      ? {
          id: "stuck-novels",
          label: "Stalled imprints",
          state: "warn",
          detail: `${stuck.length} imprint${stuck.length === 1 ? "" : "s"} still marked in progress: ${stuck.slice(0, 3).map((n) => `"${n.title}"`).join(", ")}.`,
          fix: "Usually a model call that timed out or a dev server restarted mid-run.",
          repairable: "recover-novels",
        }
      : { id: "stuck-novels", label: "Stalled imprints", state: "ok", detail: "Nothing is wedged." },
  );

  /* ── 7 · stuck publish jobs ── */
  const allJobs = (await safe(() => db.select().from(publishJobs))) ?? [];
  const stuckJobs = allJobs.filter(
    (j) => ACTIVE_JOB.includes(j.status) && Date.now() - new Date(j.updatedAt).getTime() > STUCK_MS,
  );
  checks.push(
    stuckJobs.length
      ? {
          id: "stuck-jobs",
          label: "Stalled publish jobs",
          state: "warn",
          detail: `${stuckJobs.length} job${stuckJobs.length === 1 ? "" : "s"} left mid-flight.`,
          fix: "The agent will be restarted from the top of its checklist.",
          repairable: "requeue-jobs",
        }
      : { id: "stuck-jobs", label: "Stalled publish jobs", state: "ok", detail: "All jobs are either finished or held on purpose." },
  );

  /* ── 8 · publish transport ── */
  const hasCreds = Boolean(process.env.KDP_EMAIL && (process.env.KDP_PASSWORD || process.env.KDP_SESSION_COOKIE));
  let hasPw = false;
  try {
    createRequire(`${process.cwd()}/package.json`).resolve("playwright");
    hasPw = true;
  } catch {
    hasPw = false;
  }
  checks.push(
    hasCreds && hasPw
      ? { id: "kdp", label: "Kindle transport", state: "ok", detail: "Credentials + Playwright present — books publish themselves." }
      : {
          id: "kdp",
          label: "Kindle transport",
          state: "warn",
          detail: !hasCreds && !hasPw
            ? "No credentials and no browser installed — jobs assemble the package and hold."
            : !hasCreds
              ? "Playwright installed, but KDP_EMAIL / KDP_PASSWORD are missing."
              : "Credentials present, but Playwright is not installed.",
          fix: `${!hasPw ? "npm i playwright && npx playwright install chromium  ·  " : ""}${!hasCreds ? "add KDP_EMAIL + KDP_PASSWORD (or KDP_SESSION_COOKIE) to .env" : ""} — full steps at /setup`,
        },
  );

  /* ── 9 · orphaned logs ── */
  const logs = (await safe(() => db.select().from(phaseLogs))) ?? [];
  const ids = new Set(allNovels.map((n) => n.id));
  const orphans = logs.filter((l) => !ids.has(l.novelId));
  checks.push(
    orphans.length
      ? {
          id: "orphans",
          label: "Orphaned phase logs",
          state: "warn",
          detail: `${orphans.length} log row${orphans.length === 1 ? "" : "s"} point at imprints that no longer exist.`,
          repairable: "purge-orphans",
        }
      : { id: "orphans", label: "Orphaned phase logs", state: "ok", detail: "Every log row belongs to a live imprint." },
  );

  /* ── 10 · billing mode ── */
  checks.push(
    process.env.FREE_MODE === "true"
      ? { id: "billing", label: "Access mode", state: "ok", detail: "FREE_MODE=true — the whole app is unlocked with no payment." }
      : { id: "billing", label: "Access mode", state: "ok", detail: "Plans active: Proof (free), The Press, Foundry. Set FREE_MODE=true to unlock everything with no payment." },
  );

  const summary = {
    ok: checks.filter((c) => c.state === "ok").length,
    warn: checks.filter((c) => c.state === "warn").length,
    fail: checks.filter((c) => c.state === "fail").length,
  };
  return { checks, summary, generatedAt: new Date().toISOString() };
}

/** Apply every safe repair, then re-diagnose. */
export async function repair(): Promise<{ actions: string[]; diagnosis: Diagnosis }> {
  const actions: string[] = [];
  const before = await diagnose();

  for (const c of before.checks) {
    if (!c.repairable) continue;
    try {
      if (c.repairable === "seed") {
        await ensureSeed();
        actions.push("Seeded eleven days of production history.");
      } else if (c.repairable === "recover-novels") {
        const all = await db.select().from(novels);
        for (const n of all.filter((x) => ACTIVE_NOVEL.includes(x.status) && Date.now() - new Date(x.createdAt).getTime() > STUCK_MS)) {
          if ((n.chapters?.length ?? 0) > 0) {
            await db.update(novels).set({ status: "ready", error: null }).where(eq(novels.id, n.id));
            actions.push(`"${n.title}" had finished setting — closed it out as ready.`);
          } else {
            await db.update(novels).set({ status: "queued", error: null }).where(eq(novels.id, n.id));
            startPipeline(n.id);
            actions.push(`"${n.title}" was wedged with no prose — restarted the seven phases.`);
          }
        }
      } else if (c.repairable === "requeue-jobs") {
        const jobs = await db.select().from(publishJobs);
        for (const j of jobs.filter((x) => ACTIVE_JOB.includes(x.status) && Date.now() - new Date(x.updatedAt).getTime() > STUCK_MS)) {
          await db.update(publishJobs).set({ status: "queued", updatedAt: new Date() }).where(eq(publishJobs.id, j.id));
          runJob(j.id).catch(() => undefined);
          actions.push(`Publish job ${j.id.slice(0, 8)} restarted from the top of its checklist.`);
        }
      } else if (c.repairable === "purge-orphans") {
        const ids = new Set(((await db.select().from(novels)) ?? []).map((n) => n.id));
        const logs = await db.select().from(phaseLogs);
        for (const l of logs.filter((x) => !ids.has(x.novelId))) {
          await db.delete(phaseLogs).where(eq(phaseLogs.id, l.id));
        }
        actions.push("Purged logs pointing at deleted imprints.");
      } else if (c.repairable === "push-schema") {
        actions.push("Schema needs `npx drizzle-kit push` — that is a shell command, not something I can run from the page.");
      }
    } catch (err) {
      actions.push(`Could not apply "${c.label}": ${describeDbError(err)}`);
    }
  }

  if (!actions.length) actions.push("Nothing needed repairing — every automated fix was already clean.");
  return { actions, diagnosis: await diagnose() };
}
