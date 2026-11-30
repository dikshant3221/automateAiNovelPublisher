import { NextResponse } from "next/server";
import { zipSync } from "fflate";
import { eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { renderProof, sheetText } from "@/lib/pdf";
import { kitText, posterSvg } from "@/lib/kit";
import { categoryOf } from "@/lib/categories";
import { startOfToday } from "@/lib/pipeline";
import { gte } from "drizzle-orm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const enc = new TextEncoder();

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "imprint";

/**
 * One download for the whole day: four books, every file KDP and every
 * marketing asset the shelf needs, plus a CSV manifest for a browser session.
 */
export async function GET() {
  try {
    const rows = await db
      .select()
      .from(novels)
      .where(gte(novels.createdAt, startOfToday()))
      .orderBy(novels.slot);

    const books = rows.filter((r) => r.provider !== "ledger");
    if (!books.length) return NextResponse.json({ error: "No imprints yet today." }, { status: 404 });

    const files: Record<string, Uint8Array> = {};
    const manifest = [
      "no,slot,shelf,title,author,words,pages,price,status,keywords",
      ...books.map((b) =>
        [
          b.dayNo,
          b.slot,
          categoryOf(b.categoryId).name,
          `"${b.title}"`,
          `"${b.author}"`,
          b.words,
          b.pages,
          b.meta?.price ?? "",
          b.status,
          `"${(b.meta?.keywords ?? []).join(" | ")}"`,
        ].join(","),
      ),
    ].join("\n");

    files["manifest.csv"] = enc.encode(manifest);

    for (const b of books) {
      const cat = categoryOf(b.categoryId);
      const dir = `no-${String(b.dayNo).padStart(3, "0")}-${slug(b.title)}`;
      const interior = await renderProof(b, "interior");
      files[`${dir}/interior.pdf`] = new Uint8Array(interior);
      const cover = await renderProof(b, "cover");
      files[`${dir}/cover.pdf`] = new Uint8Array(cover);
      files[`${dir}/kdp-sheet.txt`] = enc.encode(sheetText(b));
      const kit = b.kit ?? null;
      files[`${dir}/marketing-kit.txt`] = enc.encode(
        kit ? kitText(b, cat, kit) : kitText(b, cat, { hooks: [], captions: [], aplus: [], email: "", backCover: "", bio: "", positioning: "" }),
      );
      files[`${dir}/poster.svg`] = enc.encode(
        posterSvg(b, cat, kit ?? { hooks: [b.logline], captions: [], aplus: [], email: "", backCover: "", bio: "", positioning: "" }),
      );
    }

    const zip = zipSync(files, { level: 6 });
    const day = startOfToday().toISOString().slice(0, 10);
    return new NextResponse(new Uint8Array(zip), {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="imprint-slate-${day}.zip"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[bundle]", err);
    return NextResponse.json({ error: describeDbError(err) }, { status: 500 });
  }
}
