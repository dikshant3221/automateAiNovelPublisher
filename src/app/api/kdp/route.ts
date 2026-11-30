import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels, publishJobs } from "@/db/schema";
import { listJobs, queuePublish, runJob } from "@/lib/kdp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Every publish job, newest first, with the imprint each one belongs to. */
export async function GET() {
  try {
    const jobs = await db.select().from(publishJobs).orderBy(desc(publishJobs.createdAt)).limit(24);
    const books = await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(24);
    return NextResponse.json({ jobs, books });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

/**
 * `{novelId}`      → queue and start a publish job for that imprint
 * `{novelId, retry}` → re-run an existing job
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, string>));
    const novelId = body.novelId;
    if (!novelId) return NextResponse.json({ error: "novelId is required" }, { status: 400 });

    const novel = (await db.select().from(novels).where(eq(novels.id, novelId)))[0];
    if (!novel) return NextResponse.json({ error: "Imprint not found" }, { status: 404 });

    if (body.retry) {
      const jobs = await listJobs(novelId);
      const job = jobs[0];
      if (!job) return NextResponse.json({ error: "Nothing to retry" }, { status: 404 });
      await db
        .update(publishJobs)
        .set({ status: "queued", error: null, log: [], updatedAt: new Date() })
        .where(eq(publishJobs.id, job.id));
      runJob(job.id).catch(() => undefined);
      return NextResponse.json({ jobId: job.id, retried: true });
    }

    const id = await queuePublish(novelId);
    return NextResponse.json({ jobId: id });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
