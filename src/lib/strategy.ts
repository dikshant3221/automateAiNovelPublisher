export type Phase = {
  n: number;
  roman: string;
  name: string;
  role: string;
  provider: string;
  budget: string;
  artifact: string;
  strategy: string;
};

/**
 * The seven-phase imprint. Every phase carries the reason it exists —
 * the strategy note is what the operator is paying for, not the tokens.
 */
export const PHASES: Phase[] = [
  {
    n: 1,
    roman: "I",
    name: "Premise Engine",
    role: "Logline, hook, cast, setting",
    provider: "gemini-2.0-flash",
    budget: "1 pass · ~900 tok",
    artifact: "premise.json",
    strategy:
      "The premise is scored before a word of prose exists. A viral novel survives the 12-word thumbnail: one obvious want, one antagonist with a calendar, one setting that photographs. If the logline needs a subordinate clause, it is discarded and re-fired.",
  },
  {
    n: 2,
    roman: "II",
    name: "Structural Draft",
    role: "20-chapter full-novel outline",
    provider: "outline model",
    budget: "1 pass · ~6,000 tok",
    artifact: "spine.json",
    strategy:
      "Chapter one ends on an open question in its final line — the hook. The narrative structure is engineered for maximum engagement, with major turns at 20%, 50% and 85% to ensure reader retention from first page to last.",
  },
  {
    n: 3,
    roman: "III",
    name: "Line & Voice",
    role: "Full manuscript, tightened",
    provider: "nemotron-70b-instruct",
    budget: "8 passes · ~48,000 tok",
    artifact: "manuscript.json",
    strategy:
      "Filter words (felt, saw, seemed, wondered) are cut by a third — interiority is carried by clause rhythm instead. Sentences under five words are rationed: they are the whip-crack that makes a page screenshot-able.",
  },
  {
    n: 4,
    roman: "IV",
    name: "Plate Commission",
    role: "Cover + 3 interior plates",
    provider: "flux-1-schnell",
    budget: "4 images · 1024²",
    artifact: "plates/*.jpg",
    strategy:
      "Plates are seated at 14%, 47% and 86% of the text block so the Look Inside sample always opens and closes on an image. The cover is built for a 100px thumbnail: one light source, one silhouette, no type below 9pt equivalent.",
  },
  {
    n: 5,
    roman: "V",
    name: "Ornament & Border",
    role: "Headpieces, drop caps, frames",
    provider: "vector · deterministic",
    budget: "0 tok",
    artifact: "ornaments.svg",
    strategy:
      "Ornament is the cheapest possible signal of a real book. Border pages appear on the title, the epigraph and both plates — the pages a reader photographs. Nothing decorative is allowed inside the reading measure.",
  },
  {
    n: 6,
    roman: "VI",
    name: "Set & Proof",
    role: "6×9in interior, widowed",
    provider: "react-pdf · 6×9in",
    budget: "0 tok",
    artifact: "interior.pdf",
    strategy:
      "Formatting complaints are the single largest source of one-star reviews on KDP. Orphans and widows are controlled, leading runs 1.45×, and the gutter margin is set for a 100+ page cased binding.",
  },
  {
    n: 7,
    roman: "VII",
    name: "Imprint Sheet",
    role: "Keywords, categories, blurb",
    provider: "gemini-2.0-flash",
    budget: "1 pass · ~700 tok",
    artifact: "kdp-sheet.txt",
    strategy:
      "Seven keyword phrases of fifty characters each, stacked so the book competes where the bestseller it resembles is already selling. Three categories, ranked by median BSR. The description is under 400 words and its first line is written to be the only line most people read.",
  },
];

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
