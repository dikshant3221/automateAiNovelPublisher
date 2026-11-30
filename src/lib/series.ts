import type { novels } from "@/db/schema";
import type { Category } from "@/lib/categories";

type Novel = typeof novels.$inferSelect;

/**
 * Series naming — the strongest read-through lever on Kindle. Book two only
 * sells if book one announces that a series exists, so the name is derived
 * from the title's own most distinctive word rather than invented.
 */

const SUFFIX: Record<string, string> = {
  romantasy: "Cycle",
  darkrom: "Chronicles",
  thriller: "Files",
  cozy: "Cases",
  litrpg: "Chronicles",
  paranormal: "Chronicles",
  revenge: "Sequence",
  scifi: "Cycle",
};

const STOP = new Set([
  "the","and","with","that","this","from","into","when","before","after","of","for","his","her","their","were","was","not","one","all","her","you","your","who","what","why","how","last","only","still","never","just",
]);

export function deriveSeries(novel: Novel, cat: Category): { name: string; book: number } {
  if (novel.meta?.series?.trim()) return { name: novel.meta.series.trim(), book: 1 };

  const tokens = novel.title
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 3 && !STOP.has(t.toLowerCase()));

  const key =
    [...tokens].sort((a, b) => b.length - a.length)[0] ??
    (cat.name.split(" ")[0] || "Imprint");

  const suffix = SUFFIX[cat.id] ?? "Cycle";
  return { name: `The ${key} ${suffix}`, book: 1 };
}

export type Sibling = { title: string; author: string };

/** "Also by" — the page that turns one sale into a series sale. */
export function alsoBy(novel: Novel, siblings: Sibling[]): Sibling[] {
  const mine = novel.title.toLowerCase();
  return siblings.filter((s) => s.title.toLowerCase() !== mine && s.title.trim()).slice(0, 4);
}
