import type { Chapter } from "@/db/schema";

/**
 * Manual pagination. Book interiors are not allowed to reflow: a printed page
 * has to be *a page*, so the press measures its own type instead of letting a
 * layout engine move a folio. These numbers are then used both to set the PDF
 * and to publish the page count on the ledger — they can never disagree.
 *
 * 6 × 9 in = 432 × 648 pt. Margins 62 / 62 / 64 / 74 pt — well inside the
 * 0.25 in minimum KDP allows, with a wider footer for the gutter.
 */
export const PAGE = { w: 432, h: 648, ml: 62, mr: 62, mt: 64, mb: 74 };
export const BODY = { size: 11.5, leading: 1.5, maxChars: 1120, maxParas: 6, openerChars: 700 };

export type Sheet =
  | { kind: "open"; n: number; title: string; folio: number; paras: string[] }
  | { kind: "cont"; folio: number; paras: string[] }
  | { kind: "plate"; slot: "mid" | "outro"; folio: number; caption: string };

/** Fill one page from the front of `src`, splitting a paragraph if needed. */
function fill(src: string[], capacity: number, maxParas: number): [string[], string[]] {
  const queue = [...src];
  const out: string[] = [];
  let used = 0;

  while (queue.length && out.length < maxParas) {
    const p = queue[0];
    const room = capacity - used;
    if (p.length <= room) {
      out.push(queue.shift()!);
      used += p.length + 14;
      continue;
    }
    if (room < 220) break;
    const words = p.split(" ");
    let acc = "";
    while (words.length && acc.length + words[0].length + 1 <= room - 8) {
      acc += (acc ? " " : "") + words.shift()!;
    }
    if (acc.length < 90) break;
    out.push(acc);
    queue[0] = words.join(" ");
    break;
  }
  return [out, queue];
}

export type Paged = { sheets: Sheet[]; bodyPages: number; interiorPages: number };

export function paginate(chapters: Chapter[]): Paged {
  const sheets: Sheet[] = [];
  const list = [...chapters].sort((a, b) => a.n - b.n);
  let folio = 1;

  list.forEach((ch, ci) => {
    const paras = ch.paragraphs.map((p) => p.trim()).filter(Boolean);
    if (!paras.length) return;
    let rest = paras;

    // Chapter opener page — the heading eats the top third.
    const [firstPage, afterFirst] = fill(rest, BODY.openerChars, BODY.maxParas);
    sheets.push({ kind: "open", n: ch.n, title: ch.title, folio: folio++, paras: firstPage });
    rest = afterFirst;

    while (rest.length) {
      const [page, after] = fill(rest, BODY.maxChars, BODY.maxParas);
      if (!page.length) break;
      sheets.push({ kind: "cont", folio: folio++, paras: page });
      rest = after;
    }

    // Mid plate sits at the turn, once the fourth chapter is spent.
    if (ci === 3) {
      sheets.push({
        kind: "plate",
        slot: "mid",
        folio: folio++,
        caption: "Plate II — The turn of the novel, seated at the midpoint.",
      });
    }
  });

  sheets.push({
    kind: "plate",
    slot: "outro",
    folio: folio++,
    caption: "Plate III — Closing plate, struck for the last page.",
  });

  const bodyPages = sheets.length;
  // half-title, title, copyright, epigraph, contents, frontispiece, colophon
  return { sheets, bodyPages, interiorPages: 6 + bodyPages + 1 };
}

/** Reading estimate used before a manuscript exists. */
export function estimatePages(words: number) {
  return 6 + Math.ceil(words / 205) + 1;
}
