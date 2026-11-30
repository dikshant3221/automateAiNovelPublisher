import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { categoryOf } from "@/lib/categories";
import { complete, extractJson } from "@/lib/providers";
import { localHooks, localTitles, postingSlot, scoreHook, scoreTitle, shelfTrends } from "@/lib/trends";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Generate title and hook variants for one imprint, then score every variant
 * with the objective instruments. With no key it returns the local set, and
 * the ranking is still real.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, string>));
    const novel = body.novelId ? (await db.select().from(novels).where(eq(novels.id, body.novelId)))[0] : undefined;
    const cat = categoryOf(novel?.categoryId ?? body.categoryId);

    let titles: { text: string; score: number }[] = [];
    let hooks: { text: string; score: number }[] = [];
    let source: "model" | "local" = "local";

    function p(novel0?: typeof novel) {
      const n = novel0 ?? novel;
      if (!n) return "";
      return `You are the launch desk of a serious novel press. The book must get clicked and finished.

TITLE: ${n.title}
SHELF: ${cat.name} (${cat.shelves[0]})
LOGLINE: ${n.logline}
TROPES READERS SEARCH: ${cat.tropes.join(", ")}
COMPS: ${cat.comps.join(", ")}
WHY THIS SHELF SELLS: ${cat.why}

Return ONLY JSON:
{"titles":["5 alternatives, 2–5 words each, under 34 characters, no stock phrases like "the story of"],
"hooks":["5 first lines for the product page, each 40–140 characters, each naming a trope and leaving a curiosity gap"]}`;
    }

    if (novel) {
      const prompt = p();
      const res = prompt ? await complete(prompt, 0.9) : null;
      const parsed = res ? extractJson<{ titles?: string[]; hooks?: string[] }>(res.text) : null;
      if (parsed?.titles?.length || parsed?.hooks?.length) {
        source = "model";
        titles = (parsed.titles ?? []).map(String).filter(Boolean).map((text) => ({ text, score: scoreTitle(text).score }));
        hooks = (parsed.hooks ?? []).map(String).filter(Boolean).map((text) => ({ text, score: scoreHook(text, cat).score }));
      }
    }

    if (!titles.length) titles = novel ? localTitles(novel) : [];
    if (!hooks.length && novel) hooks = localHooks(novel, cat);

    titles = titles.sort((a, b) => b.score - a.score).slice(0, 6);
    hooks = hooks.sort((a, b) => b.score - a.score).slice(0, 6);

    return NextResponse.json({
      source,
      titles,
      hooks,
      base: novel ? { title: scoreTitle(novel.title), hook: scoreHook(novel.logline.split(".")[0] + ".", cat) } : null,
      trends: shelfTrends(cat).slice(0, 4),
      slot: postingSlot(),
      shelf: cat.name,
    });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
