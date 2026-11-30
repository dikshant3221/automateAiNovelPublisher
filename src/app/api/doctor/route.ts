import { NextResponse } from "next/server";
import { describeDbError } from "@/db";
import { diagnose, repair } from "@/lib/doctor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await diagnose());
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

export async function POST() {
  try {
    return NextResponse.json(await repair());
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
