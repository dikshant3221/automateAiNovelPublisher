import { NextRequest, NextResponse } from "next/server";
import { db, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { createNovel, startPipeline, uid } from "@/lib/pipeline";
import { CATEGORIES } from "@/lib/categories";
import { AGE_BANDS } from "@/lib/ages";
import { desc } from "drizzle-orm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export type SlotInput = {
  slot: number;
  categoryId: string;
  ageBand: string;
  customTitle?: string;
};

/** Run an entirely custom slate — user picks every shelf and age range. */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as { slots?: SlotInput[] }));
    const inputs: SlotInput[] = Array.isArray(body.slots) ? body.slots.slice(0, 5) : [];

    if (!inputs.length) {
      return NextResponse.json({ error: "Provide slots: [{slot,categoryId,ageBand,customTitle?}]" }, { status: 400 });
    }

    // validate
    const catIds = new Set(CATEGORIES.map((c) => c.id));
    const bandIds = new Set(AGE_BANDS.map((b) => b.id));
    for (const s of inputs) {
      if (!catIds.has(s.categoryId)) return NextResponse.json({ error: `Unknown categoryId: ${s.categoryId}` }, { status: 400 });
      if (!bandIds.has(s.ageBand)) return NextResponse.json({ error: `Unknown ageBand: ${s.ageBand}` }, { status: 400 });
    }

    const created: { id: string; slot: number }[] = [];
    for (const s of inputs) {
      const id = await createNovel({
        categoryId: s.categoryId,
        ageBand: s.ageBand,
        slot: s.slot ?? (inputs.indexOf(s) + 1),
        title: s.customTitle?.trim() || undefined,
      });
      startPipeline(id);
      created.push({ id, slot: s.slot });
    }

    const rows = await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(10);
    return NextResponse.json({ created, rows, message: `${created.length} novels queued` });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
