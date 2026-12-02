import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels, phaseLogs } from "@/db/schema";
import { createNovel, startPipeline, ensureSeed } from "@/lib/pipeline";
import { currentQuota } from "@/lib/quota";
import { providerSummary } from "@/lib/providers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeed();
    const list = await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(16);
    const quota = await currentQuota();

    const running = list.find((n) => ["queued", "drafting", "setting", "proofing"].includes(n.status));
    const logs = running
      ? await db.select().from(phaseLogs).where(eq(phaseLogs.novelId, running.id)).orderBy(phaseLogs.phase)
      : [];

    return NextResponse.json({
      novels: list,
      quota,
      provider: await providerSummary(),
      running: running ? { id: running.id, logs } : null,
    });
  } catch (err) {
    return NextResponse.json({ error: "database", message: describeDbError(err) }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureSeed();
    const body = await req.json().catch(() => ({} as Record<string, string>));
    const title = typeof body.title === "string" ? body.title.slice(0, 90) : "";
    const genre = typeof body.genre === "string" ? body.genre.slice(0, 60) : "";

    const quota = await currentQuota();
    if (quota.remaining <= 0) {
      return NextResponse.json(
        {
          error: "quota",
          message:
            quota.plan.id === "proof"
              ? `Your ${quota.plan.name} window is spent — one imprint every seven days. The Press opens one every day.`
              : `Daily imprint spent — ${quota.plan.limit} per day on ${quota.plan.name}.`,
          quota,
        },
        { status: 402 },
      );
    }

    const id = await createNovel({ title, genre });
    startPipeline(id);
    const novel = (await db.select().from(novels).where(eq(novels.id, id)))[0];
    return NextResponse.json({
      novel,
      quota: { ...quota, used: quota.used + 1, remaining: Math.max(0, quota.remaining - 1) },
    });
  } catch (err) {
    return NextResponse.json({ error: "database", message: describeDbError(err) }, { status: 503 });
  }
}
