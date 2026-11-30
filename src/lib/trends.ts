/**
 * Virality instruments — curated shelf signals (hand-maintained, never fake
 * telemetry) plus objective scorers for the two things that actually decide
 * a click: the title at 100 pixels and the first line of the description.
 */

import type { Category } from "@/lib/categories";
import type { novels } from "@/db/schema";

type Novel = typeof novels.$inferSelect;

export type Trend = {
  id: string;
  name: string;
  why: string;
  platform: "BookTok" | "Bookstagram" | "Kindle charts" | "Readers' shelves";
  strength: 1 | 2 | 3 | 4 | 5;
  shelves: string[];
};

/** Curated by hand from what the genre shelves are actually moving. */
export const TRENDING: Trend[] = [
  { id: "morally-grey", name: "Morally grey love interest", why: "The single most screenshot-quoted archetype on BookTok — one line of dialogue sells the whole book.", platform: "BookTok", strength: 5, shelves: ["romantasy", "darkrom", "paranormal"] },
  { id: "he-falls-first", name: "He falls first", why: "Short-form video hook that needs no context; the imbalance writes its own ad copy.", platform: "BookTok", strength: 5, shelves: ["romantasy", "darkrom", "revenge"] },
  { id: "only-one-bed", name: "Forced proximity", why: "Trope-first searching is how romance readers shop — the phrase belongs in the keywords, not just the prose.", platform: "Kindle charts", strength: 4, shelves: ["romantasy", "darkrom", "paranormal"] },
  { id: "unreliable", name: "Unreliable narrator", why: "Domestic thrillers convert on the question, not the plot: 'what is she not telling us'.", platform: "Kindle charts", strength: 4, shelves: ["thriller", "revenge"] },
  { id: "quiet-cozy", name: "Cosy comfort, low stakes", why: "Readers buy these monthly as a habit rather than once as an event — series loyalty is highest here.", platform: "Readers' shelves", strength: 4, shelves: ["cozy"] },
  { id: "numbers-up", name: "Progression & stat blocks", why: "LitRPG readers read 100 pages a day and want the next volume inside a fortnight; cadence beats everything.", platform: "Kindle charts", strength: 5, shelves: ["litrpg"] },
  { id: "chosen-again", name: "Second chance / rebuild", why: "The revenge arc performs across two shelves at once — women's fiction and drama readers overlap.", platform: "Bookstagram", strength: 4, shelves: ["revenge"] },
  { id: "big-idea", name: "One enormous idea", why: "Science fiction travels on a premise people repeat out loud; the logline is the marketing.", platform: "BookTok", strength: 3, shelves: ["scifi"] },
  { id: "series-readthrough", name: "Series with a free first book", why: "The strongest structural lever on the platform: book one cheap, everything after it paid.", platform: "Kindle charts", strength: 5, shelves: ["romantasy", "darkrom", "cozy", "litrpg", "paranormal", "thriller", "revenge", "scifi"] },
  { id: "cliffhanger-part", name: "Part-ending turn", why: "Serial readers convert at part boundaries; every part should end unresolved.", platform: "Readers' shelves", strength: 4, shelves: ["romantasy", "litrpg", "paranormal", "scifi"] },
  { id: "comfort-reread", name: "Reread comfort", why: "Books that get reread get recommended; quotable lines are what get screenshotted.", platform: "Bookstagram", strength: 3, shelves: ["cozy", "romantasy", "revenge"] },
  { id: "short-chapters", name: "Short, hard-cut chapters", why: "Phone reading favours chapters that end in under four minutes with the bottom line left hanging.", platform: "Readers' shelves", strength: 4, shelves: ["thriller", "darkrom", "revenge", "litrpg", "cozy", "scifi"] },
];

export function shelfTrends(cat: Category): Trend[] {
  return TRENDING.filter((t) => t.shelves.includes(cat.id)).sort((a, b) => b.strength - a.strength);
}

export type Signal = { label: string; ok: boolean; note: string };
export type Score = { score: number; max: number; band: "weak" | "good" | "viral"; signals: Signal[] };

function words(s: string) {
  return s.split(/\s+/).filter(Boolean);
}

const CLICHE = [
  "at the end of the day",
  "a story of",
  "journey of self",
  "nothing is what it seems",
  "everything changes",
  "little did she know",
  "will change everything",
  "one last chance",
];

const STAKES = /\b(dies?|death|never|forever|secret|must|before|until|unless|except|burn|blood|lose|lost|stolen|forbidden|last)\b/i;
const CURIOSITY = /\b(but|until|unless|except|before|except|nobody|no one|not once|refused|until)\b/i;

/** The description's first line — the one most people ever read. */
export function scoreHook(text: string, cat: Category): Score {
  const t = text.trim();
  const signals: Signal[] = [];

  signals.push({
    label: "Length",
    ok: t.length >= 40 && t.length <= 150,
    note: t.length > 150 ? `${t.length} chars — too long for an ad unit or a search snippet.` : `${t.length} chars — fits the snippet and the ad.`,
  });

  const tropeHits = cat.tropes.filter((x) => t.toLowerCase().includes(x.split(" ")[0].toLowerCase())).length;
  signals.push({
    label: "Trope match",
    ok: tropeHits >= 1,
    note: tropeHits ? `Names a trope the shelf searches for.` : `Names none of this shelf's tropes (${cat.tropes.slice(0, 3).join(", ")}).`,
  });

  signals.push({
    label: "Stakes",
    ok: STAKES.test(t),
    note: STAKES.test(t) ? "Carries a visible cost." : "No cost stated — a reader cannot feel the risk.",
  });

  signals.push({
    label: "Curiosity gap",
    ok: CURIOSITY.test(t) || t.includes("?"),
    note: CURIOSITY.test(t) || t.includes("?") ? "Leaves something open, which is what makes the click happen." : "Fully closed — nothing to discover by opening the book.",
  });

  const cine = /\d|—|—/.test(t) || /\b[A-Z][a-z]{3,}\b/.test(t);
  signals.push({
    label: "Specificity",
    ok: cine,
    note: cine ? "Concrete detail: a number, a name, a place." : "Abstract — 'a woman, a town, a secret' reads as every other book.",
  });

  signals.push({
    label: "Stock phrases",
    ok: !CLICHE.some((c) => t.toLowerCase().includes(c)),
    note: CLICHE.some((c) => t.toLowerCase().includes(c)) ? "Contains a phrase readers skip on sight." : "No stock phrasing.",
  });

  const score = signals.filter((s) => s.ok).length;
  const max = signals.length;
  const band: Score["band"] = score === max ? "viral" : score >= max - 2 ? "good" : "weak";
  return { score, max, band, signals };
}

/** The title, judged the way a browser judges it: at 100 pixels. */
export function scoreTitle(title: string): Score {
  const t = title.trim();
  const signals: Signal[] = [];
  const w = words(t).length;

  signals.push({
    label: "Thumbnail length",
    ok: t.length <= 34,
    note: t.length > 34 ? `${t.length} chars — Amazon truncates the jacket title around this point.` : `${t.length} chars — sets whole at 100 px.`,
  });

  signals.push({ label: "Word count", ok: w >= 2 && w <= 6, note: `${w} words — three to five reads as a novel, one reads as a word.` });

  signals.push({
    label: "Type rhythm",
    ok: /[A-Z]/.test(t) && !/^[A-Z\s]+$/.test(t),
    note: /^[A-Z\s]+$/.test(t) ? "All-caps runs together when scaled down." : "Mixed case holds its shape when small.",
  });

  signals.push({
    label: "Stock phrasing",
    ok: !CLICHE.some((c) => t.toLowerCase().includes(c)) && !/^(the (story|book|diary|secret) of)/i.test(t),
    note: CLICHE.some((c) => t.toLowerCase().includes(c)) || /^(the (story|book|diary|secret) of)/i.test(t) ? "Starts the way generic books start." : "Distinctive opening.",
  });

  const score = signals.filter((s) => s.ok).length;
  const max = signals.length;
  return { score, max, band: score === max ? "viral" : score >= max - 1 ? "good" : "weak", signals };
}

/** Deterministic alternates — works with no key at all. */
export function localTitles(novel: Novel): { text: string; score: number }[] {
  const base = novel.title.trim();
  const short = base.replace(/^(The|A|An)\s+/i, "").trim();
  const variants = [
    base,
    base.length > 34 ? short : base,
    `${short}${novel.subtitle ? ` — ${novel.subtitle}` : ""}`.trim(),
  ];
  const seen = new Set<string>();
  return variants
    .filter((v) => v && !seen.has(v) && seen.add(v))
    .map((text) => ({ text, score: scoreTitle(text).score }))
    .sort((a, b) => b.score - a.score);
}

export function localHooks(novel: Novel, cat: Category): { text: string; score: number }[] {
  const first = novel.logline.split(/(?<=[.!?])\s/)[0]?.trim() || novel.logline;
  const variants = [
    first.endsWith(".") ? `${first.slice(0, -1)}.` : first,
    `${first} ${cat.comps[0] ? `For readers of ${cat.comps[0]}.` : ""}`.trim(),
    novel.logline,
  ];
  const seen = new Set<string>();
  return variants
    .filter((v) => v && !seen.has(v) && seen.add(v))
    .map((text) => ({ text, score: scoreHook(text, cat).score }))
    .sort((a, b) => b.score - a.score);
}

/** When a daily serial should land. */
export function postingSlot(base = Date.now()) {
  const day = new Date(base).getDay(); // 0 Sun
  const pick = (d: number) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d];
  const best = day <= 1 ? "Thursday" : day <= 3 ? "Thursday" : "Sunday";
  const why =
    best === "Thursday"
      ? "Thursday evening ET: weekend reading starts on the Kindle screen by Friday, which is when new-release lists move."
      : "Sunday evening ET: the strongest single download day for serial readers starting a new book.";
  return { best, today: pick(day), why };
}
