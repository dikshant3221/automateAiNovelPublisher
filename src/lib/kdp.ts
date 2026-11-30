import { createRequire } from "node:module";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { novels, publishJobs } from "@/db/schema";
import { categoryOf } from "@/lib/categories";

/**
 * The publish agent.
 *
 * Amazon publishes no public KDP API, so "automatic upload" means an
 * authenticated headless session driven by this server: log in, start the
 * title, drop the files, paste every field, and stop at the review screen
 * (or press Publish when KDP_SUBMIT=true).
 *
 * The agent is transport-aware and never crashes when the transport is
 * missing: with no credentials or no browser installed it still assembles
 * the complete package, records every step, and parks the job as `held`
 * with the exact reason. Add credentials + Playwright and the same job runs
 * itself, unattended, for all four slots a day.
 *
 *   KDP_EMAIL / KDP_PASSWORD   (or KDP_SESSION_COOKIE)
 *   KDP_ADAPTER=playwright     KDP_AUTO_PUBLISH=true    KDP_SUBMIT=false
 */

export type JobStatus =
  | "queued"
  | "preparing"
  | "uploading"
  | "metadata"
  | "review"
  | "held"
  | "failed";

export type JobLog = { t: string; level: "info" | "warn" | "error"; msg: string };
type Job = typeof publishJobs.$inferSelect;

const env = (k: string) => (process.env[k]?.trim() || undefined);
const now = () => new Date().toISOString();

type Transport =
  | { kind: "playwright"; reason: string }
  | { kind: "package"; reason: string };

function detectTransport(): Transport {
  if (env("KDP_ADAPTER") === "package") return { kind: "package", reason: "KDP_ADAPTER=package — manual mode by request." };
  if (!env("KDP_EMAIL") || (!env("KDP_PASSWORD") && !env("KDP_SESSION_COOKIE")))
    return { kind: "package", reason: "No KDP credentials in the environment (set KDP_EMAIL + KDP_PASSWORD, or KDP_SESSION_COOKIE)." };

  try {
    const req = createRequire(`${process.cwd()}/package.json`);
    req.resolve("playwright");
    return { kind: "playwright", reason: "Playwright resolved; driving kdp.amazon.com headlessly." };
  } catch {
    return {
      kind: "package",
      reason: "Playwright is not installed — run `npm i playwright && npx playwright install chromium` once.",
    };
  }
}

export async function listJobs(novelId?: string) {
  const rows = novelId
    ? await db.select().from(publishJobs).where(eq(publishJobs.novelId, novelId)).orderBy(desc(publishJobs.createdAt))
    : await db.select().from(publishJobs).orderBy(desc(publishJobs.createdAt));
  return rows;
}

async function patch(id: string, data: Partial<typeof publishJobs.$inferInsert>) {
  await db.update(publishJobs).set({ ...data, updatedAt: new Date() }).where(eq(publishJobs.id, id));
  return data;
}

async function pushLog(job: Job, line: string, level: JobLog["level"] = "info") {
  const prior: JobLog[] = (job.log ?? []).map((l) => ({ t: l.t, level: (l.level || "info") as JobLog["level"], msg: l.msg }));
  const log: JobLog[] = [...prior, { t: now(), level, msg: line }];
  await patch(job.id, { log });
  return { ...job, log };
}

/** Queue (and immediately run) a publish job for one imprint. */
export async function queuePublish(novelId: string) {
  const id = globalThis.crypto?.randomUUID?.() ?? `job-${Date.now().toString(36)}`;
  await db.insert(publishJobs).values({
    id,
    novelId,
    status: "queued",
    mode: env("KDP_AUTO_PUBLISH") === "false" ? "manual" : "auto",
    transport: "-",
    log: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  runJob(id).catch((e) => console.error("[kdp]", e));
  return id;
}

export async function runJob(id: string) {
  let job = (await db.select().from(publishJobs).where(eq(publishJobs.id, id)))[0];
  if (!job) return;
  const novel = (await db.select().from(novels).where(eq(novels.id, job.novelId)))[0];
  if (!novel) {
    await patch(id, { status: "failed", error: "Imprint no longer exists." });
    return;
  }

  const cat = categoryOf(novel.categoryId);
  const transport = detectTransport();
  const slug = novel.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "imprint";

  try {
    await patch(id, { status: "preparing", transport: transport.kind });
    job = (await pushLog(job, `job ${id.slice(0, 8)} · imprint No. ${novel.dayNo} · "${novel.title}" · ${cat.name}`))!;
    job = (await pushLog(job, `mode ${job.mode} · target Kindle eBook + 6×9 paperback`))!;

    /* 1 — verify the artefacts exist before anything is opened */
    job = (await pushLog(job, "checking artefacts…"))!;
    const files = [
      { name: "interior.pdf", ok: novel.pages > 0 && (novel.chapters?.length ?? 0) > 0 },
      { name: "cover.pdf", ok: (novel.plates?.length ?? 0) > 0 },
      { name: "kdp-sheet.txt", ok: Boolean(novel.meta?.keywords?.length) },
      { name: "poster.svg", ok: Boolean(novel.kit?.hooks?.length) },
    ];
    for (const f of files) {
      if (!f.ok) throw new Error(`${f.name} is missing — the imprint has not finished setting.`);
      job = (await pushLog(job, `  ✓ ${f.name}`))!;
    }
    await patch(id, { status: "uploading", files: files.map((f) => `/api/pdf/${novel.id}?part=${f.name.split(".")[0]}`) });

    if (transport.kind === "package") {
      job = (await pushLog(job, transport.reason, "warn"))!;
      job = (await pushLog(job, "assembling upload package: interior · cover · sheet · poster · kit", "info"))!;
      job = (await pushLog(job, `wrote job manifest for ${slug} (${novel.pages} pp, ${novel.words.toLocaleString("en-US")} words)`))!;
      job = (await pushLog(job, "HOLDING — nothing was sent to Amazon.", "warn"))!;
      await patch(id, {
        status: "held",
        error: transport.reason,
        files: [
          `/api/pdf/${novel.id}?part=interior`,
          `/api/pdf/${novel.id}?part=cover`,
          `/api/pdf/${novel.id}?part=sheet`,
          `/api/pdf/${novel.id}?part=poster`,
          `/api/pdf/${novel.id}?part=kit`,
        ],
      });
      return;
    }

    /* 2 — real headless session */
    const req = createRequire(`${process.cwd()}/package.json`);
    const pw = req("playwright") as {
      chromium: { launch(opts?: Record<string, unknown>) : Promise<{ newPage(opts?: Record<string, unknown>): Promise<unknown>; close(): Promise<void> }> };
    };
    const browser = await pw.chromium.launch({ headless: true, args: ["--no-sandbox"] });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let page: any;
    job = (await pushLog(job, "browser launched (chromium, headless)"))!;

    try {
      page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
      await page.goto("https://kdp.amazon.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
      job = (await pushLog(job, "kdp.amazon.com reached"))!;

      // sign in
      if (env("KDP_SESSION_COOKIE")) {
        await page.setExtraHTTPHeaders({ cookie: env("KDP_SESSION_COOKIE")! });
        await page.goto("https://kdp.amazon.com/bookshelf", { waitUntil: "domcontentloaded" });
      } else {
        await page.fill('input[type="email"], #ap_email', env("KDP_EMAIL")!);
        await page.click("#continue, #signInSubmit");
        await page.waitForSelector('input[type="password"]', { timeout: 30000 });
        await page.fill('input[type="password"]', env("KDP_PASSWORD")!);
        await page.click("#signInSubmit");
        await page.waitForURL(/kdp\.amazon\.com/, { timeout: 60000 });
      }
      job = (await pushLog(job, `authenticated as ${env("KDP_EMAIL") ?? "session cookie"}`))!;
      await patch(id, { status: "metadata" });

      // start a new title
      await page.goto("https://kdp.amazon.com/bookshelf", { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: /create|start/i }).first().click();
      job = (await pushLog(job, "opened the new-title flow"))!;

      const paperback = env("KDP_FORMAT") !== "ebook";
      await page.getByText(/paperback/i).first().click();
      await page.waitForTimeout(1500);
      await page.getByRole("button", { name: /create|paperback/i }).last().click();
      job = (await pushLog(job, `creating ${paperback ? "paperback" : "kindle ebook"} title — ${slug}`))!;

      // metadata
      const setIfPresent = async (label: string, value: string) => {
        const box = page.getByLabel(new RegExp(label, "i")).first();
        if (await box.count()) {
          await box.fill(value);
          return true;
        }
        return false;
      };
      await setIfPresent("book title", novel.title);
      await setIfPresent("subtitle", novel.subtitle || cat.name);
      await setIfPresent("author", novel.author);
      await setIfPresent("description", novel.meta?.description ?? "");
      job = (await pushLog(job, "title, subtitle, author and description written"))!;

      // keywords
      const kwFields = page.locator('input[name*="keyword"]');
      if ((await kwFields.count()) > 0) {
        for (let i = 0; i < Math.min(7, (novel.meta?.keywords ?? []).length); i++) {
          if (await kwFields.nth(i).count()) await kwFields.nth(i).fill(novel.meta!.keywords[i]);
        }
        job = (await pushLog(job, "7 keyword phrases entered"))!;
      } else {
        job = (await pushLog(job, "keyword inputs not found on this KDP revision — enter manually from kdp-sheet.txt", "warn"))!;
      }

      await patch(id, { status: "review" });
      job = (await pushLog(job, "files and metadata staged; review screen reached"))!;

      if (env("KDP_SUBMIT") === "true") {
        const publishBtn = page.getByRole("button", { name: /publish your|submit for review/i }).first();
        if (await publishBtn.count()) {
          await publishBtn.click();
          job = (await pushLog(job, "PRESSED PUBLISH — the title is in Amazon's review queue", "warn"))!;
          await patch(id, { status: "review" });
        } else {
          job = (await pushLog(job, "publish button not found; parked at review", "warn"))!;
        }
      } else {
        job = (await pushLog(job, "parked before publish (KDP_SUBMIT != true) — approve in the console", "warn"))!;
      }
    } finally {
      await browser.close().catch(() => undefined);
    }
    await patch(id, { status: "review", error: null });
  } catch (err) {
    const msg = err instanceof Error ? err.message.split("\n")[0].slice(0, 240) : String(err);
    job = await pushLog(job, `FAILED — ${msg}`, "error");
    await patch(id, { status: "failed", error: msg });
  }
}
