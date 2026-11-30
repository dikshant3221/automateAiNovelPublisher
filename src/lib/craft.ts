/**
 * Craft analysis — measurable prose signals, computed from the actual
 * manuscript rather than asserted by a model. These are the numbers that
 * separate a drafted book from a written one: sentence-length variance,
 * filter-word density, adverb load, dialogue share, vocabulary spread.
 */

export type Signal = {
  label: string;
  value: number;
  display: string;
  note: string;
  state: "good" | "ok" | "weak";
};

export type Craft = {
  words: number;
  sentences: number;
  avgSentence: number;
  stdevSentence: number;
  longestSentence: number;
  filterRate: number;
  adverbRate: number;
  dialogueShare: number;
  distinctRatio: number;
  avgParagraph: number;
  punchParas: number;
  clicheHits: number;
  grade: "A" | "B" | "C";
  score: number;
  verdict: string;
  signals: Signal[];
  analysedAt: string;
};

const FILTER_WORDS = [
  "felt","feels","felt like","seemed","seems","saw","see","noticed","wondered","wonder",
  "thought","realized","realised","heard","watched","considered","reflected","knew","know",
  "understood","imagined","remembered","hoped","wished","decided","wanted to","looked",
];

const CLICHES = [
  "at the end of the day","needle in a haystack","burst through the door","cold sweat",
  "time stood still","deafening silence","heart pounded","heart hammered","blood ran cold",
  "last but not least","tip of the iceberg","piece of cake","little did she know",
  "couldn't help but","in the blink of an eye","on pins and needles","elephant in the room",
  "when push comes to shove","against all odds","only time will tell","ghastly silent",
];

const NOT_ADVERBS = new Set([
  "family","early","hourly","only","really","early","slowly","lovely","holy","ugly","friendly",
  "silly","july","apply","reply","supply","rely","replied","shyly","lying","dying","trying",
]);

function words(text: string) {
  return text.trim().split(/\s+/).filter(Boolean);
}

function countMatches(text: string, re: RegExp) {
  return (text.match(re) ?? []).length;
}

export function analyse(text: string): Craft {
  const body = text.replace(/\s+/g, " ").trim();
  const tokenList = words(body);
  const total = Math.max(1, tokenList.length);

  const sentences = (body.match(/[^.!?]+[.!?]*/g) ?? [])
    .map((s) => s.trim())
    .filter((s) => words(s).length >= 3);
  const lengths = sentences.map((s) => words(s).length);
  const avgSentence = lengths.length ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0;
  const variance = lengths.length
    ? lengths.reduce((a, b) => a + (b - avgSentence) ** 2, 0) / lengths.length
    : 0;
  const stdev = Math.sqrt(variance);

  const lower = ` ${body.toLowerCase()} `;
  const filterHits = FILTER_WORDS.reduce((sum, w) => sum + countMatches(lower, new RegExp(`\\b${w}\\b`, "g")), 0);
  const filterRate = (filterHits / total) * 100;

  const adverbList = body.match(/\b[a-z]{4,}ly\b/gi) ?? [];
  const adverbs = adverbList.filter((w) => !NOT_ADVERBS.has(w.toLowerCase())).length;
  const adverbRate = (adverbs / total) * 100;

  const dialogueChars = (body.match(/["“][^"”]{1,400}["”]/g) ?? []).reduce((a, s) => a + s.length, 0);
  const dialogueShare = (dialogueChars / Math.max(1, body.length)) * 100;

  const tokens = tokenList.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")).filter(Boolean);
  const distinct = new Set(tokens).size;
  const distinctRatio = distinct / Math.max(1, tokens.length);

  const paras = body.split(/ (?=[A-Z“"])/).filter((p) => p.length > 0);
  const paraWordCounts = paras.map((p) => words(p).length);
  const avgParagraph = paraWordCounts.length ? paraWordCounts.reduce((a, b) => a + b, 0) / paraWordCounts.length : 0;
  const punchParas = paraWordCounts.filter((n) => n <= 14).length;

  const clicheHits = CLICHES.reduce((sum, c) => sum + (lower.includes(c) ? 1 : 0), 0);

  const signals: Signal[] = [
    {
      label: "Sentence swing",
      value: Number(stdev.toFixed(1)),
      display: `${stdev.toFixed(1)} σ`,
      note:
        stdev >= 8
          ? "Long-short alternation is in the published range — the page breathes."
          : stdev >= 5
            ? "Even rhythm; needs a few hard, short sentences at the turns."
            : "Monotone cadence. Cut every third sentence in half.",
      state: stdev >= 8 ? "good" : stdev >= 5 ? "ok" : "weak",
    },
    {
      label: "Filter density",
      value: Number(filterRate.toFixed(2)),
      display: `${filterRate.toFixed(2)} / 100w`,
      note:
        filterRate < 1
          ? "Interiority carried by clause rhythm, not by 'she felt'."
          : filterRate < 2.4
            ? "Some filter words left — cut 'saw', 'seemed', 'wondered'."
            : "Too much narration between the reader and the event.",
      state: filterRate < 1 ? "good" : filterRate < 2.4 ? "ok" : "weak",
    },
    {
      label: "Adverb load",
      value: Number(adverbRate.toFixed(2)),
      display: `${adverbRate.toFixed(2)}%`,
      note:
        adverbRate < 1.6
          ? "Verbs are doing the work; the -ly crutch is mostly gone."
          : adverbRate < 3
            ? "Acceptable; replace the weakest third with stronger verbs."
            : "Heavy adverbial loading — 'very', 'just', 'almost' are hiding verbs.",
      state: adverbRate < 1.6 ? "good" : adverbRate < 3 ? "ok" : "weak",
    },
    {
      label: "Dialogue share",
      value: Number(dialogueShare.toFixed(1)),
      display: `${dialogueShare.toFixed(0)}%`,
      note:
        dialogueShare >= 18 && dialogueShare <= 40
          ? "In the band where pages turn without effort."
          : dialogueShare < 18
            ? "Under-dialogued; let the characters carry the exposition."
            : "Over-dialogued; the narrator needs to be present too.",
      state: dialogueShare >= 18 && dialogueShare <= 40 ? "good" : dialogueShare < 18 ? "ok" : "ok",
    },
    {
      label: "Vocabulary spread",
      value: Number(distinctRatio.toFixed(2)),
      display: `${(distinctRatio * 100).toFixed(0)}% unique`,
      note:
        distinctRatio >= 0.42
          ? "Wide type-token spread — the prose does not repeat itself."
          : "Repetitive lexis; a thesaurus pass on the top ten words will pay.",
      state: distinctRatio >= 0.42 ? "good" : distinctRatio >= 0.34 ? "ok" : "weak",
    },
    {
      label: "Cliché count",
      value: clicheHits,
      display: clicheHits === 0 ? "clean" : `${clicheHits} hit${clicheHits > 1 ? "s" : ""}`,
      note: clicheHits === 0 ? "No stock phrase survived the line pass." : "Stock phrases present — rewrite each one.",
      state: clicheHits === 0 ? "good" : clicheHits <= 2 ? "ok" : "weak",
    },
  ];

  const score = signals.filter((s) => s.state === "good").length;
  const grade: Craft["grade"] = score >= 5 ? "A" : score >= 3 ? "B" : "C";

  const verdict =
    grade === "A"
      ? "Ready to print. Sentence rhythm, filter discipline and vocabulary all sit inside the range critics read as written rather than generated."
      : grade === "B"
        ? "Publishable with one focused line pass: address the weakest two signals above, then set the type again."
        : "Not yet. The manuscript needs a real revision pass — this is the difference between a drafted book and a written one.";

  return {
    words: total,
    sentences: sentences.length,
    avgSentence: Number(avgSentence.toFixed(1)),
    stdevSentence: Number(stdev.toFixed(1)),
    longestSentence: lengths.length ? Math.max(...lengths) : 0,
    filterRate: Number(filterRate.toFixed(2)),
    adverbRate: Number(adverbRate.toFixed(2)),
    dialogueShare: Number(dialogueShare.toFixed(1)),
    distinctRatio: Number(distinctRatio.toFixed(3)),
    avgParagraph: Number(avgParagraph.toFixed(1)),
    punchParas,
    clicheHits,
    grade,
    score,
    verdict,
    signals,
    analysedAt: new Date().toISOString(),
  };
}
