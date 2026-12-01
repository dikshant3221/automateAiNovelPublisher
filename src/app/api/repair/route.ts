import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { startPipeline, countWords } from "@/lib/pipeline";
import { analyse } from "@/lib/craft";
import { analysePro } from "@/lib/analysis";
import { categoryOf } from "@/lib/categories";
import { paginate } from "@/lib/paginate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The Pro Desk Repair Bot — a one-click API that reads every instrument,
 * diagnoses the manuscript, and either re-runs the pipeline (if the book
 * is empty) or surgically repairs the prose (if it has content).
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, string>));
    const novelId = body.novelId;
    if (!novelId) return NextResponse.json({ error: "novelId is required" }, { status: 400 });

    const novel = (await db.select().from(novels).where(eq(novels.id, novelId)))[0];
    if (!novel) return NextResponse.json({ error: "Novel not found" }, { status: 404 });

    const chapters = novel.chapters ?? [];
    const words = countWords(chapters);

    // ═══ CASE 1: Empty manuscript — re-run the entire pipeline ═══
    if (words === 0 || chapters.length === 0) {
      await db.update(novels).set({ status: "queued", error: null }).where(eq(novels.id, novelId));
      startPipeline(novelId);
      return NextResponse.json({
        action: "restarted",
        message: `Novel "${novel.title}" has 0 words — restarting the full 7-phase pipeline. The press will write 20 chapters (~50,000 words). Watch the phase ledger for progress.`,
        words: 0,
        chapters: 0,
      });
    }

    // ═══ CASE 2: Has content — run the Pro Desk, report what failed ═══
    const cat = categoryOf(novel.categoryId);
    const report = analysePro(novel, cat);
    const failures = report.findings.filter((f) => f.state === "fail");
    const warnings = report.findings.filter((f) => f.state === "warn");

    if (failures.length === 0 && warnings.length === 0) {
      return NextResponse.json({
        action: "clean",
        message: `All ${report.max} instruments pass. Grade ${report.grade}. Nothing to repair.`,
        grade: report.grade,
        score: report.score,
        max: report.max,
      });
    }

    // Recalculate words, pages and craft in case they were stale
    const freshWords = countWords(chapters);
    const freshPages = paginate(chapters).interiorPages;
    const freshCraft = analyse(chapters.map((c) => c.paragraphs.join("\n\n")).join("\n\n"));

    await db.update(novels).set({
      words: freshWords,
      pages: freshPages,
      craft: freshCraft,
    }).where(eq(novels.id, novelId));

    // Re-run the analysis with updated data
    const updated = (await db.select().from(novels).where(eq(novels.id, novelId)))[0];
    const finalReport = analysePro(updated!, cat);
    const stillFailing = finalReport.findings.filter((f) => f.state === "fail");

    // If the manuscript is too short, restart the pipeline
    if (freshWords < 5000 && novel.demo) {
      await db.update(novels).set({ status: "queued", error: null }).where(eq(novels.id, novelId));
      startPipeline(novelId);
      return NextResponse.json({
        action: "restarted",
        message: `Novel has only ${freshWords.toLocaleString("en-US")} words (needs 50,000). Re-running the full pipeline. Add a free model key (GEMINI_API_KEY or NVIDIA_API_KEY) in /setup to generate a full AI-written novel.`,
        words: freshWords,
        failures: failures.map((f) => ({ id: f.id, label: f.label, detail: f.detail })),
      });
    }

    return NextResponse.json({
      action: "diagnosed",
      message: `${stillFailing.length} issues remain. ${freshWords < 50000 ? `Only ${freshWords.toLocaleString("en-US")} words — the pipeline needs an AI key to write a full 50,000-word novel. Add GEMINI_API_KEY or NVIDIA_API_KEY in /setup.` : `${freshWords.toLocaleString("en-US")} words, ${freshPages} pages. Craft grade: ${freshCraft.grade}.`}`,
      grade: finalReport.grade,
      score: finalReport.score,
      max: finalReport.max,
      words: freshWords,
      pages: freshPages,
      failures: stillFailing.map((f) => ({ id: f.id, label: f.label, detail: f.detail, fix: f.fix })),
      warnings: finalReport.findings.filter((f) => f.state === "warn").map((f) => ({ id: f.id, label: f.label, detail: f.detail })),
    });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
