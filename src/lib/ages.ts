/**
 * Five age ranges, one per daily slot. Every day covers all five, so the
 * press ships a book for a child, a teenager, a twenty-something, an adult
 * and a mature reader — five different books, five different customers.
 */

export type AgeBand = {
  id: string;
  name: string;
  range: string;
  /** how the book must be written for this reader */
  tone: string;
  /** what is and is not allowed on the page */
  content: string;
  /** the KDP browse path that age-appropriately houses it */
  shelf: string;
};

export const AGE_BANDS: AgeBand[] = [
  {
    id: "middle",
    name: "Middle Grade",
    range: "8–12",
    tone: "Warm, quick, wonder-first. Short chapters, a child protagonist who solves the problem without adults, jokes that land, and a sentence a nine-year-old can read aloud.",
    content: "No gore, no explicit romance, no swearing. Fear comes from the situation, never from cruelty for its own sake.",
    shelf: "Children's Books > Ages 8-12 > Action & Adventure",
  },
  {
    id: "ya",
    name: "Young Adult",
    range: "13–17",
    tone: "Close, fast, identity-forward. First person or tight close third, a voice that sounds like the reader, and a first real stake — a choice that cannot be undone.",
    content: "Romance chaste to first-kiss; violence consequential, never gratuitous; no explicit sexual content.",
    shelf: "Teen & Young Adult > Coming of Age",
  },
  {
    id: "na",
    name: "New Adult",
    range: "18–25",
    tone: "First job, first love, first failure. Sharper edges and quicker dialogue; the protagonist is old enough to know better and does it anyway.",
    content: "On-page romance including intimacy, adult language, themes of work, money and belonging.",
    shelf: "Romance > New Adult",
  },
  {
    id: "adult",
    name: "Adult",
    range: "26–54",
    tone: "Full literary complexity: moral ambiguity, long consequence, interior life carried by clause rhythm rather than exclamation.",
    content: "Violence and intimacy as the shelf demands; nothing gratuitous, nothing hidden from the reader.",
    shelf: "Literary Fiction > Adult",
  },
  {
    id: "mature",
    name: "Mature",
    range: "55+",
    tone: "Legacy, memory and reckoning. Slower burn, intergenerational stakes, a protagonist looking back as well as forward, and prose that trusts the reader's patience.",
    content: "Clean by default; intimacy implied rather than described; violence remembered more than shown.",
    shelf: "Fiction > Sagas & Generations",
  },
];

export function ageBandOf(id: string | null | undefined): AgeBand {
  return AGE_BANDS.find((b) => b.id === id) ?? AGE_BANDS[3];
}

/** Slot n (0-based) owns band n — so a five-slot day always covers all five. */
export function bandForSlot(slot: number): AgeBand {
  return AGE_BANDS[slot % AGE_BANDS.length];
}
