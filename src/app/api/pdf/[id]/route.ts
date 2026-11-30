import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { renderProof, renderWrap, sheetText, type Part } from "@/lib/pdf";
import { buildEpub } from "@/lib/epub";
import { buildKit, kitText, posterSvg } from "@/lib/kit";
import { categoryOf } from "@/lib/categories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "imprint";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const wanted = (req.nextUrl.searchParams.get("part") ?? "full") as Part | "sheet" | "kit" | "poster" | "epub" | "wrap";

  let novel: (typeof novels.$inferSelect) | undefined;
  try {
    novel = (await db.select().from(novels).where(eq(novels.id, id)))[0];
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
  if (!novel) return NextResponse.json({ error: "not found" }, { status: 404 });

  try {
    if (wanted === "sheet") {
      return new NextResponse(sheetText(novel), {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Content-Disposition": `attachment; filename="${slug(novel.title)}-kdp-sheet.txt"`,
        },
      });
    }

    if (wanted === "kit" || wanted === "poster") {
      const cat = categoryOf(novel.categoryId);
      const kit = novel.kit ?? buildKit(novel, cat);
      if (wanted === "kit") {
        return new NextResponse(kitText(novel, cat, kit), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Content-Disposition": `attachment; filename="${slug(novel.title)}-marketing-kit.txt"`,
          },
        });
      }
      return new NextResponse(posterSvg(novel, cat, kit), {
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Content-Disposition": `attachment; filename="${slug(novel.title)}-poster.svg"`,
        },
      });
    }

    if (wanted === "epub") {
      const siblings = (await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(6)).map((s) => ({
        title: s.title,
        author: s.author,
      }));
      const bytes = buildEpub(novel, siblings);
      return new NextResponse(new Uint8Array(bytes), {
        headers: {
          "Content-Type": "application/epub+zip",
          "Content-Disposition": `attachment; filename="${slug(novel.title)}.epub"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (wanted === "wrap") {
      const buf = await renderWrap(novel);
      return new NextResponse(new Uint8Array(buf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${slug(novel.title)}-cover-wrap.pdf"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const siblings = (await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(6)).map((s) => ({
      title: s.title,
      author: s.author,
    }));
    const part: Part = wanted === "interior" || wanted === "cover" ? wanted : "full";
    const buf = await renderProof(novel, part, siblings);
    const file =
      part === "cover"
        ? `${slug(novel.title)}-cover.pdf`
        : part === "interior"
          ? `${slug(novel.title)}-interior.pdf`
          : `${slug(novel.title)}-proof.pdf`;

    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${file}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[pdf]", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "render failed" }, { status: 500 });
  }
}
