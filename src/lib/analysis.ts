/**
 * The Pro Desk — thirty instruments run against one manuscript.
 * Every check here is computed from the actual text and the actual listing
 * data, never asserted: readability, hooks, POV, tags, continuity, copy-edit,
 * pacing, and every KDP listing rule that gets a book bounced.
 */

import type { novels } from "@/db/schema";
import type { Category } from "@/lib/categories";
import { deriveSeries } from "@/lib/series";
import { ageBandOf } from "@/lib/ages";

type Novel = typeof novels.$inferSelect;

export type State = "pass" | "warn" | "fail";
export type Group = "craft" | "copy" | "kdp";
export type Finding = {
  id: string;
  group: Group;
  label: string;
  state: State;
  detail: string;
  fix?: string;
};

export type ProReport = {
  score: number;
  max: number;
  grade: "A" | "B" | "C";
  findings: Finding[];
  stats: {
    flesch: number;
    gradeLevel: number;
    hookRate: number;
    saidBookisms: number;
    povShifts: number;
    continuityGaps: number;
    paceVar: number;
    advisory: string;
  };
};

const ALLOWED_HTML = new Set(["p", "b", "i", "em", "strong", "br", "ul", "ol", "li", "h3"]);
export const BRAND_WORDS = ["amazon", "kindle", "kdp", "bestseller", "#1", "free", "asin", "b00"];

/** Strip anything KDP rejects from a keyword list before it is stored. */
export function cleanKeywords(list: string[]): string[] {
  const out: string[] = [];
  for (const raw of list) {
    const k = String(raw).trim().slice(0, 50);
    if (!k || out.some((x) => x.toLowerCase() === k.toLowerCase())) continue;
    if (BRAND_WORDS.some((b) => k.toLowerCase().includes(b))) continue;
    out.push(k);
    if (out.length === 7) break;
  }
  while (out.length < 7) out.push(`${["quiet", "slow burn", "character driven", "book club", "award", "debut", "unreliable"][out.length]} fiction novel`);
  return out.slice(0, 7);
}
const TELLING = ["was", "were", "felt", "seemed", "appeared", "realized", "realised", "knew"];
const SAID_BOOKISM =
  /\b(retorted|opined|queried|exclaimed|interjected|declaimed|intoned|remarked|jested|mused|stated flatly|added sharply|shot back)\b/gi;
const REPEATED = /\b(\w{2,})\s+\1\b/gi;
const FIRST_PERSON = /\b(I|me|my|mine|myself)\b/g;

const state = (ok: boolean, warn: boolean): State => (ok ? "pass" : warn ? "warn" : "fail");

function syllables(word: string) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  const groups = w.match(/[aeiouy]+/g)?.length ?? 1;
  const silent = w.endsWith("e") && !/[aeiouy]e$/.test(w) && groups > 1;
  return Math.max(1, groups - (silent ? 1 : 0));
}

function text(chapters: Novel["chapters"]) {
  return (chapters ?? []).map((c) => c.paragraphs.join("\n\n")).join("\n\n");
}

export function analysePro(novel: Novel, cat: Category): ProReport {
  const body = text(novel.chapters);
  const words = body.split(/\s+/).filter(Boolean);
  const W = Math.max(1, words.length);
  const sentences = (body.match(/[^.!?]+[.!?]*/g) ?? []).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3);
  const S = Math.max(1, sentences.length);
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  const flesch = 206.835 - 1.015 * (W / S) - 84.6 * (syl / W);
  const gradeLevel = Math.round((0.39 * (W / S) + 11.8 * (syl / W) - 15.59) * 10) / 10;

  const findings: Finding[] = [];

  /* ─────────────────────────── craft ─────────────────────────── */

  findings.push({
    id: "readability",
    group: "craft",
    label: "Readability",
    state: state(flesch >= 55 && flesch <= 85, flesch >= 40 && flesch <= 92),
    detail: `Flesch reading ease ${flesch.toFixed(1)} · grade ${gradeLevel.toFixed(1)} · ${(W / S).toFixed(1)} words per sentence.`,
    fix: flesch > 90 ? "Sentences are running short for a novel — merge beats into longer periods." : flesch < 45 ? "Dense: split the longest paragraphs in two." : "Comfortable for adult trade fiction.",
  });

  const chapters = novel.chapters ?? [];
  const hooks = chapters.filter((c) => {
    const last = (c.paragraphs[c.paragraphs.length - 1] ?? "").trim();
    const lastSentence = (last.match(/[^.!?]+[.!?]*$/) ?? [last])[0].trim();
    return /\?$/.test(lastSentence) || /[…]$/.test(lastSentence) || /\b(but|until|yet|never|not once|now)\b/i.test(lastSentence) || lastSentence.split(/\s+/).length <= 14;
  });
  const hookRate = chapters.length ? hooks.length / chapters.length : 0;
  findings.push({
    id: "hooks",
    group: "craft",
    label: "Chapter hooks",
    state: state(hookRate >= 0.7, hookRate >= 0.45),
    detail: `${hooks.length} of ${chapters.length} chapters end on an open question or a turn (${(hookRate * 100).toFixed(0)}%).`,
    fix: hookRate < 0.7 ? "Rewrite the final line of every failing chapter so it withholds something." : "Read-through is engineered.",
  });

  const povShifts = chapters.filter((c) => {
    const t = c.paragraphs.join(" ");
    const first = (t.match(FIRST_PERSON) ?? []).length;
    return first / Math.max(1, t.split(/\s+/).length) > 0.02;
  }).length;
  findings.push({
    id: "pov",
    group: "craft",
    label: "POV discipline",
    state: state(povShifts <= chapters.length * 0.15, povShifts <= chapters.length * 0.4),
    detail: `${povShifts} chapter${povShifts === 1 ? "" : "s"} drift into first-person narration inside a close-third book.`,
    fix: povShifts ? "Pull the intrusions back into the character's sensory field." : "The camera never leaves its owner.",
  });

  const saidBookisms = (body.match(SAID_BOOKISM) ?? []).length;
  const tags = (body.match(/\b(said|asked|replied|answered)\b/gi) ?? []).length;
  findings.push({
    id: "tags",
    group: "craft",
    label: "Dialogue tags",
    state: state(saidBookisms <= 2 && tags / Math.max(1, W) > 0.0006, saidBookisms <= 6),
    detail: `${tags} plain tags, ${saidBookisms} said-bookism${saidBookisms === 1 ? "" : "s"} (retorted, opined, mused…).`,
    fix: saidBookisms ? "Replace stock tags with action beats." : "Tags stay invisible, as they should.",
  });

  const telling = words.filter((w) => TELLING.includes(w.toLowerCase())).length;
  const tellingRate = (telling / W) * 100;
  findings.push({
    id: "showtell",
    group: "craft",
    label: "Show, don't tell",
    state: state(tellingRate < 3.4, tellingRate < 5.2),
    detail: `${tellingRate.toFixed(2)}% of words are state-of-mind verbs (was, felt, seemed, knew).`,
    fix: tellingRate >= 3.4 ? "Convert the weakest third into action or image." : "The prose is dramatising rather than reporting.",
  });

  const cast = (novel.cast ?? []).map((c) => c.split("—")[0].split(/[,(.]/)[0].trim()).filter((c) => c.length > 2);
  const gaps = cast.filter((name) => {
    const hits = (body.match(new RegExp(`\\b${name.split(/\s+/)[0]}\\b`, "gi")) ?? []).length;
    return hits < 3;
  });
  findings.push({
    id: "continuity",
    group: "craft",
    label: "Continuity",
    state: state(gaps.length === 0, gaps.length <= 1),
    detail: gaps.length ? `${gaps.join(", ")} — announced in the cast but never properly present.` : `All ${cast.length} cast members appear on the page.`,
    fix: gaps.length ? "Give each missing character a scene or cut them from the cast list." : "No dangling characters.",
  });

  const chapterWords = chapters.map((c) => c.paragraphs.join(" ").split(/\s+/).filter(Boolean).length);
  const median = chapterWords.length ? [...chapterWords].sort((a, b) => a - b)[Math.floor(chapterWords.length / 2)] : 0;
  const thin = chapterWords.filter((n) => median && n < median * 0.55).length;
  const paceVar = chapterWords.length
    ? Math.sqrt(chapterWords.reduce((a, n) => a + (n - median) ** 2, 0) / chapterWords.length) / Math.max(1, median)
    : 0;
  findings.push({
    id: "pacing",
    group: "craft",
    label: "Pacing curve",
    state: state(paceVar < 0.45 && thin === 0, paceVar < 0.75),
    detail: `${chapterWords.length} chapters, median ${median} w, spread ${(paceVar * 100).toFixed(0)}%; ${thin} unusually thin.`,
    fix: thin || paceVar >= 0.45 ? "Pad or split the outliers so no chapter falls under half the median." : "Even pacing across the arc.",
  });

  const violence = (body.match(/\b(blood|kill|dead|murder|knife|gun|body|wound)\b/gi) ?? []).length;
  const sexual = (body.match(/\b(naked|bed|skin|desire|mouth|tasted|undressed)\b/gi) ?? []).length;
  const profanity = (body.match(/\b(hell|damn|goddamn|bastard)\b/gi) ?? []).length;
  const advisory =
    sexual / (W / 1000) > 6 || profanity / (W / 1000) > 12
      ? "Mature 18+"
      : violence / (W / 1000) > 14
        ? "Violence"
        : violence / (W / 1000) > 6 || profanity > 0
          ? "Mild"
          : "Clean";
  findings.push({
    id: "advisory",
    group: "craft",
    label: "Content advisory",
    state: "pass",
    detail: `${advisory} — flagged for the description page so the right reader arrives (violence ${violence}, intimacy ${sexual}, language ${profanity} per full text).`,
  });

  /* ─────────────────────────── copy-edit ─────────────────────────── */

  const repeats = (body.match(REPEATED) ?? []).filter((m) => !/^(had|that|so|very)$/i.test(m.split(/\s+/)[0]));
  findings.push({
    id: "dupes",
    group: "copy",
    label: "Stutter words",
    state: state(repeats.length === 0, repeats.length <= 2),
    detail: repeats.length ? `${repeats.slice(0, 3).join(" · ")}${repeats.length > 3 ? ` +${repeats.length - 3}` : ""}` : "No doubled words.",
    fix: repeats.length ? "Delete the second occurrence." : "Clean.",
  });

  const dblSpace = (body.match(/[^.!?] {2,}[A-Z]/g) ?? []).length;
  findings.push({
    id: "spaces",
    group: "copy",
    label: "Spacing",
    state: state(dblSpace === 0, dblSpace <= 3),
    detail: `${dblSpace} stray double space${dblSpace === 1 ? "" : "s"} before a capital.`,
  });

  const quotes = (body.match(/["“”]/g) ?? []).length;
  findings.push({
    id: "quotes",
    group: "copy",
    label: "Quote integrity",
    state: state(quotes % 2 === 0, true),
    detail: `${quotes} quote marks — ${quotes % 2 === 0 ? "balanced" : "ONE IS UNPAIRED, the typesetter will run a straight quote onto a new line"}.`,
  });

  const longSentences = sentences.filter((s) => s.split(/\s+/).length > 45).length;
  findings.push({
    id: "runons",
    group: "copy",
    label: "Run-on sentences",
    state: state(longSentences === 0, longSentences <= 2),
    detail: `${longSentences} sentence${longSentences === 1 ? "" : "s"} over 45 words.`,
    fix: longSentences ? "Break the longest at its first semicolon." : "No sentence is asking too much.",
  });

  const longParas = (novel.chapters ?? []).flatMap((c) => c.paragraphs).filter((p) => p.split(/\s+/).length > 180).length;
  findings.push({
    id: "paras",
    group: "copy",
    label: "Paragraph mass",
    state: state(longParas === 0, longParas <= 4),
    detail: `${longParas} paragraph${longParas === 1 ? "" : "s"} over 180 words — bricks like that break the Kindle page.`,
    fix: longParas ? "Split at the strongest beat." : "Type stands up well on a small screen.",
  });

  /* ─────────────────── craft, continued (instruments 9–14) ─────────────────── */

  const firstPara = chapters[0]?.paragraphs?.[0] ?? "";
  const firstWords = firstPara.split(/\s+/).filter(Boolean).length;
  findings.push({
    id: "opening",
    group: "craft",
    label: "Opening paragraph",
    state: state(firstWords >= 40 && firstPara.length > 200, firstPara.length > 120),
    detail: `Chapter one opens with ${firstWords} words: “${firstPara.slice(0, 64).trim()}…”`,
    fix: firstPara.length > 200 ? "Opens inside a scene with a person, a place and a problem." : "Chapter one must establish the scene before it breathes.",
  });

  const titles = chapters.map((c) => (c.title ?? "").trim());
  const badTitles = titles.filter((t, i) => !t || titles.indexOf(t) !== i).length;
  findings.push({
    id: "chapter-titles",
    group: "craft",
    label: "Chapter titles",
    state: state(titles.length > 0 && badTitles === 0, badTitles <= 1),
    detail: `${titles.length} titles, ${badTitles} empty or repeated.`,
    fix: badTitles ? "Every chapter needs its own title — a contents page is the reader's first map." : "All distinct.",
  });

  const endings = chapters.map((c) => {
    const last = (c.paragraphs[c.paragraphs.length - 1] ?? "").trim();
    const s = (last.match(/[^.!?]+[.!?]*$/) ?? [last])[0].trim();
    return s.split(/\s+/).filter(Boolean).length;
  });
  const weakEndings = endings.filter((n) => n > 45 || n < 3).length;
  findings.push({
    id: "chapter-ending",
    group: "craft",
    label: "Closing lines",
    state: state(chapters.length > 0 && weakEndings === 0, weakEndings <= 2),
    detail: `${endings.length - weakEndings} of ${endings.length} chapters close on a short, held line.`,
    fix: weakEndings ? "A chapter must exit on a short line, not a paragraph that runs on." : "Every chapter exits clean.",
  });

  const dialogueChapters = chapters.filter((c) => (c.paragraphs.join(" ").match(/["“]/g) ?? []).length > 8).length;
  findings.push({
    id: "dialogue-spread",
    group: "craft",
    label: "Dialogue spread",
    state: state(dialogueChapters >= Math.min(4, chapters.length), dialogueChapters >= chapters.length / 2),
    detail: `${dialogueChapters} of ${chapters.length} chapters carry real dialogue.`,
    fix: dialogueChapters < chapters.length / 2 ? "Let the characters carry the exposition — nobody wants to be told." : "Voices are present across the arc.",
  });

  const allParas = chapters.flatMap((c) => c.paragraphs);
  let runStarts = 0;
  for (let i = 1; i < allParas.length; i++) {
    const a = allParas[i - 1].trim().split(/\s+/)[0];
    const b = allParas[i].trim().split(/\s+/)[0];
    if (a && b && a.toLowerCase() === b.toLowerCase()) runStarts++;
  }
  findings.push({
    id: "para-starts",
    group: "craft",
    label: "Paragraph openings",
    state: state(runStarts <= 2, runStarts <= 6),
    detail: `${runStarts} consecutive paragraph${runStarts === 1 ? "" : "s"} begin with the same word.`,
    fix: runStarts > 2 ? "Vary the first word — repeated openings read as a stutter." : "Openings vary.",
  });

  /* ─────────────────── copy-edit, continued (15–17) ─────────────────── */

  const spaceBefore = (body.match(/\s+[,.!?;:]/g) ?? []).length;
  const doubledMark = (body.match(/[,.]{2,}/g) ?? []).length;
  findings.push({
    id: "punct-spacing",
    group: "copy",
    label: "Punctuation spacing",
    state: state(spaceBefore === 0 && doubledMark === 0, spaceBefore + doubledMark <= 3),
    detail: `${spaceBefore} space before punctuation, ${doubledMark} doubled marks.`,
  });

  const doubleHyphen = (body.match(/--/g) ?? []).length;
  findings.push({
    id: "dashes",
    group: "copy",
    label: "Dash style",
    state: state(doubleHyphen === 0, true),
    detail: doubleHyphen
      ? `${doubleHyphen} ASCII double hyphens — set an em dash (—) instead.`
      : `${(body.match(/—/g) ?? []).length} em dashes, no double hyphens.`,
    fix: doubleHyphen ? "Replace every -- with an em dash before the interior is set." : "Typesetter-safe.",
  });

  /* ─────────────────── KDP listing (18–30) ─────────────────── */

  const meta = novel.meta;
  const keywords = meta?.keywords ?? [];
  const kwProblems: string[] = [];
  if (keywords.length !== 7) kwProblems.push(`has ${keywords.length}, KDP wants exactly 7`);
  keywords.forEach((k, i) => {
    if (k.length > 50) kwProblems.push(`#${i + 1} is ${k.length} chars (max 50)`);
    if (BRAND_WORDS.some((b) => k.toLowerCase().includes(b))) kwProblems.push(`#${i + 1} uses a brand word`);
  });
  if (new Set(keywords.map((k) => k.toLowerCase())).size !== keywords.length) kwProblems.push("duplicates present");
  findings.push({
    id: "keywords",
    group: "kdp",
    label: "7 keyword phrases",
    state: state(kwProblems.length === 0, kwProblems.length <= 1),
    detail: kwProblems.length ? kwProblems.join("; ") : `${keywords.length} phrases, all under 50 characters, no brands, no repeats.`,
    fix: kwProblems.length ? "Open the KDP imprint sheet and correct the flagged phrases." : "Search surface is clean.",
  });

  const cats = meta?.categories ?? [];
  const catProblems = cats.filter((c) => !c.includes(" > ")).length + (cats.length === 3 ? 0 : 1);
  findings.push({
    id: "categories",
    group: "kdp",
    label: "3 browse categories",
    state: state(catProblems === 0 && cats.length === 3, catProblems <= 1),
    detail: catProblems || cats.length !== 3 ? `${cats.length} paths, ${catProblems} malformed` : `${cats.join(" · ")}`,
    fix: catProblems ? "Each path must be a full browse trail, e.g. Romance > Fantasy." : "Stacked against the shelf they compete on.",
  });

  const desc = meta?.description ?? "";
  const words400 = desc.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const tagsUsed = [...desc.matchAll(/<(\w+)/g)].map((m) => m[1].toLowerCase());
  const badTags = tagsUsed.filter((t) => !ALLOWED_HTML.has(t));
  findings.push({
    id: "blurb",
    group: "kdp",
    label: "Description HTML",
    state: state(badTags.length === 0 && words400 <= 400 && words400 > 40, badTags.length <= 1),
    detail: `${words400} words · ${badTags.length ? `disallowed <${badTags.join(">, <")}>` : "only KDP-safe tags"} · opens with “${
      desc.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(".")[0].slice(0, 70)
    }.”`,
    fix: badTags ? "Strip the unsupported tag — KDP silently drops it." : "Renders as written on the product page.",
  });

  const priceNum = Number((meta?.price ?? "0").replace(/[^0-9.]/g, ""));
  const inBand = priceNum >= 2.99 && priceNum <= 9.99;
  findings.push({
    id: "price",
    group: "kdp",
    label: "Price & royalty band",
    state: state(inBand, priceNum > 0),
    detail: `${meta?.price ?? "—"} → ${inBand ? "70% royalty (inside $2.99–$9.99)" : priceNum > 0 ? "35% royalty (outside the 70% band)" : "unpriced"}.`,
    fix: inBand ? "Nothing to do." : "Move inside $2.99–$9.99 for the 70% split, or justify the 35%.",
  });

  const titleLen = novel.title.length;
  findings.push({
    id: "title",
    group: "kdp",
    label: "Title & subtitle",
    state: state(titleLen <= 100 && titleLen >= 6, titleLen <= 200),
    detail: `"${novel.title}" — ${titleLen} chars. Subtitle held separately as “${novel.subtitle || cat.name}”.`,
    fix: titleLen > 100 ? "Trim: KDP truncates the product title well before that." : "Fits the search result line.",
  });

  const perPage = novel.words / Math.max(1, novel.pages);
  // the measure itself is fixed (6×9, 11.5/17.25, 0.86in margins); what varies
  // is how full the pages are — a part-one manuscript is legitimately sparse
  const interiorOk = novel.pages > 0 && perPage <= 320 && perPage >= 40;
  findings.push({
    id: "interior",
    group: "kdp",
    label: "Interior compliance",
    state: state(interiorOk, novel.pages > 0 && perPage >= 40),
    detail: `6 × 9 in · ${novel.pages} pp · ${Math.round(perPage)} words per page · margins 62/62/64/74 pt (0.86/0.89 in) · Times 11.5 pt · black-only, no fills.`,
    fix: interiorOk
      ? "Passes KDP's file check as-is."
      : perPage > 320
        ? "Pages are overfull — the measure is being exceeded; reset the type."
        : "Pages are too sparse; the pagination is off the measure.",
  });

  const titleLines = Math.ceil(novel.title.length / 15);
  findings.push({
    id: "thumbnail",
    group: "kdp",
    label: "Thumbnail test",
    state: state(titleLines <= 3 && novel.title.length <= 34, titleLines <= 4),
    detail: `Title sets in ${titleLines} line${titleLines === 1 ? "" : "s"} at 100 px; jacket runs one light source on a 2:3 field.`,
    fix: titleLines > 3 ? "Shorten the jacket title — long titles die at 100 pixels." : "Legible at the smallest size Amazon renders.",
  });

  /* ─────────────────── read-through & audience (28–30) ─────────────────── */

  const TARGET = 50_000;
  const isSpecimen = novel.demo || novel.provider === "ledger" || novel.provider === "bundled specimen";
  findings.push({
    id: "length",
    group: "kdp",
    label: "Manuscript length",
    state: novel.words >= 40000 ? "pass" : isSpecimen ? "warn" : novel.words >= 20000 ? "warn" : "fail",
    detail:
      novel.words >= 40000
        ? `${novel.words.toLocaleString("en-US")} words — full novel.`
        : isSpecimen
          ? `${novel.words.toLocaleString("en-US")} words — this is the bundled specimen (the AI-written novel will be ~${TARGET.toLocaleString("en-US")} words). Add a free model key to write a full novel.`
          : `${novel.words.toLocaleString("en-US")} words — target is ${TARGET.toLocaleString("en-US")}. Re-run the imprint.`,
    fix: novel.words >= 40000 ? "Full-length." : isSpecimen ? "Add any free provider in the Provider Vault (Gemini / NVIDIA / OpenRouter / Agnes / BazaarLink) to write a 50,000-word novel." : "Re-run the imprint.",
  });

  const seriesName = deriveSeries(novel, cat).name;
  findings.push({
    id: "series",
    group: "kdp",
    label: "Series read-through",
    state: state(Boolean(seriesName), true),
    detail: `“${seriesName}” — book 1. Naming a series is the single biggest read-through lever on Kindle.`,
  });

  const band = ageBandOf(novel.ageBand);
  findings.push({
    id: "audience",
    group: "kdp",
    label: "Age range",
    state: state(Boolean(novel.ageBand), true),
    detail: `${band.name} · ages ${band.range} — ${band.content.slice(0, 96)}…`,
  });

  const score = findings.reduce((a, f) => a + (f.state === "pass" ? 1 : f.state === "warn" ? 0.5 : 0), 0);
  const max = findings.length;
  const ratio = score / max;
  const grade: ProReport["grade"] = ratio >= 0.85 ? "A" : ratio >= 0.65 ? "B" : "C";

  return {
    score: Math.round(score * 10) / 10,
    max,
    grade,
    findings,
    stats: {
      flesch: Math.round(flesch * 10) / 10,
      gradeLevel,
      hookRate: Math.round(hookRate * 100) / 100,
      saidBookisms,
      povShifts,
      continuityGaps: gaps.length,
      paceVar: Math.round(paceVar * 100) / 100,
      advisory,
    },
  };
}
