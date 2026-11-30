import { NextRequest, NextResponse } from "next/server";
import { currentQuota } from "@/lib/quota";
import { todaySlate } from "@/lib/categories";
import { createSlate, ensureSeed, todaySlateRows } from "@/lib/pipeline";
import { describeDbError } from "@/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeed();
    const [rows, quota] = await Promise.all([todaySlateRows(), currentQuota()]);
    return NextResponse.json({ categories: todaySlate(), rows, quota });
  } catch (err) {
    return NextResponse.json({ error: "database", message: describeDbError(err) }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureSeed();
    const body = await req.json().catch(() => ({} as Record<string, string>));

    if (body.action === "advance") {
      // Serial advance is gone — novels are complete when published.
      return NextResponse.json({ advanced: [], skipped: 0, message: "No serial advance needed: novels are written complete in one pass." });
    }

    const quota = await currentQuota();
    const existing = await todaySlateRows();
    const missing = 5 - existing.length;

    if (missing > 0 && quota.remaining <= 0) {
      return NextResponse.json(
        { error: "quota", message: `Daily slate spent — ${quota.plan.limit} novels a day on ${quota.plan.name}.`, quota },
        { status: 402 },
      );
    }

    const res = await createSlate(Math.max(0, quota.remaining));
    const rows = await todaySlateRows();
    return NextResponse.json({
      ...res, rows,
      quota: { ...quota, used: quota.used + res.created, remaining: Math.max(0, quota.remaining - res.created) },
    });
  } catch (err) {
    return NextResponse.json({ error: "database", message: describeDbError(err) }, { status: 503 });
  }
}
