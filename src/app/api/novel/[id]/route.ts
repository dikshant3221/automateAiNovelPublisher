import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels, phaseLogs } from "@/db/schema";
import { PHASES } from "@/lib/strategy";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const novel = (await db.select().from(novels).where(eq(novels.id, id)))[0];
    if (!novel) return NextResponse.json({ error: "not found" }, { status: 404 });
    const logs = await db.select().from(phaseLogs).where(eq(phaseLogs.novelId, id)).orderBy(phaseLogs.phase);
    const done = new Set(logs.filter((l) => l.status === "done").map((l) => l.phase));
    return NextResponse.json({ novel, logs, phases: PHASES, complete: done.size >= PHASES.length });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

/** No serial-continue endpoint any more — novels are written complete in one pass. */
export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json(
    { error: "not supported", message: `Novel ${id} is written complete in one pass. No continuation needed.` },
    { status: 410 },
  );
}
