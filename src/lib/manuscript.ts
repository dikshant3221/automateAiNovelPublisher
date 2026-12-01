import type { BookMeta, Chapter, Plate } from "@/db/schema";

/* ------------------------------------------------------------------ *
 * The specimen imprint — a complete, genuinely typeset literary novel
 * that ships with the press so the machine works before a key exists.
 * Every model call below turns this into something new.
 * ------------------------------------------------------------------ */

export const SPECIMEN_TITLE = "The Cartographer of Small Hours";
export const SPECIMEN_AUTHOR = "R. L. Marchetti";

// The specimen chapters live in specimen.ts for readability.
// Re-export them here so every import path stays the same.
export { SPECIMEN_CHAPTERS } from "@/lib/specimen";

const _UNUSED_OLD_CHAPTERS: Chapter[] = [
  {
    n: 1,
    title: "The Estate of Small Hours",
    paragraphs: [
      "The road into Aldeburgh Reach ended the way a sentence ends when a man has lost his nerve: abruptly, and with the sense of something withheld. Ismar Vell stopped the survey van where the tarpau gave out to shingle and sat with the engine ticking, reading the tide table somebody had chalked on a fence post in a hand he almost recognised.",
      "He was twenty-six and had been sent to draw a line. The Ordnance wanted the new shoreline by the fifteenth — a formality, they had called it in the warm room, the way men in warm rooms call other people's houses a formality. Three winters had taken forty metres of the Reach, and every map in the county still showed the old grass.",
      "Below him the town was putting its lights on one at a time, the way it did at five in the afternoon, as though darkness were a visitor to be greeted politely and shown out again at first light. It would not work. He had read the reports. Within nine years the Reach would be water, and the only question left in Aldeburgh was who would be told first.",
      "He took the notebook out, wrote the date, and under the date a single word he would not be able to explain to anyone later: received. Then he walked down into the town to be received.",
    ],
  },
  {
    n: 2,
    title: "What the Tide Returns",
    paragraphs: [
      "The tide gave back a bicycle, then a chair, then in February a crate of crates stencilled with the name of a shop that had closed before Ismar was born. The town had a word for this — answering — and used it without irony. The sea answers; you must be there to receive it.",
      "He walked the strand at low water with a levelling staff and a notebook kept for the wrong reasons. Each morning the beach was a different arrangement of the same losses, and each morning an old man named Coombe was already there before him, hands behind his back, reading the water the way another man reads a ledger.",
      "\"You'll want the parish side,\" Coombe said on the fourth day, without turning. \"The Ordnance side tells you where the water is. The parish side tells you where it's going.\" He said it mildly, as a courtesy, and Ismar spent the rest of the morning pretending he had not been told anything he did not already know.",
      "That evening he found the van's nearside tyre flat and no stone near enough to have done it. He did not mention this to anyone either. In a small place, being told something early is a kind of admission, and he had not decided yet what he was willing to admit.",
    ],
  },
  {
    n: 3,
    title: "A Room Kept for Letters",
    paragraphs: [
      "The sub-post office had been closed eleven months, but the key was still kept at the Seamans' Mission, and the mission still kept the woman who kept the key. Her name was Aisling Roche, she was thirty-one, and she had a habit of answering a question half a beat before it was finished, which made Ismar feel perpetually interrupted by someone more honest than he was.",
      "Behind the counter, in a room the size of a decent cupboard, were four sacks of mail. Not undelivered — the word on the forms was unclaimable. Addresses that had been dissolved. The Reach had two hundred and eleven houses on the 1958 map and one hundred and forty on the one Ismar had brought, and the difference was sitting in sacks, cancelled, indexed by year.",
      "\"Somebody signs for them still,\" Aisling said. \"Every Friday. It's on the form.\" She let that stand in the air until he understood that he was the somebody, and that the form had been waiting, with the patience of forms, for a signature he had not yet given.",
      "He signed. He told himself it was to gain access, that the signature was an instrument of the survey, and he kept telling himself this for as long as it took him to walk back to the van in the dark, which was not long at all.",
    ],
  },
  {
    n: 4,
    title: "The Surveyor's Objection",
    paragraphs: [
      "He wrote the objection at eleven at night in a boarding house that smelled of paraffin and boiled wool, and he made it technical on purpose, because the technical register is the only one in which a man may say what he actually means. The line, he wrote, is not where you have drawn it. The line is where the town believes it is, and you will not get the difference into a spreadsheet.",
      "The reply came in four days, on paper with a watermark, and it was kind. Kindness was what they had instead of an argument. The shoreline is a legal fact; the perception of residents, however understandable, cannot be surveyed. He read it twice, and then, because the boarding house was very quiet, he read it a third time to hear how it sounded coming from somebody else's mouth.",
      "In the morning he did not go to the van. He went to the sacks.",
    ],
  },
  {
    n: 5,
    title: "Salt in the Ledger",
    paragraphs: [
      "Open, they were worse than he expected and better than he had imagined. Bills. Announcements. A postcard from a hotel in Palermo in a hand that pressed hard on the downstrokes. And underneath, in a box dated the year of the flood, forty-one letters with no address at all — only a name, and beneath the name a word he had chalked himself on a fence post three days earlier.",
      "Aisling watched him work without offering to help, which he understood later was the largest kindness anyone in the Reach extended him that winter. At one point she said, \"They're not yours to open.\" He said he knew. Neither of them moved for a while.",
      "What he found was not a secret. Secrets are for towns with somewhere to go. It was an inventory of ordinary want: a father asking after a son, a woman withdrawing a kindness, a boy describing a bicycle in a detail that can only ever mean I am leaving. It broke him in a way that two hundred and eleven houses had never once managed.",
      "He worked until the paraffin lamp in the yard burnt out and the room went the colour of the sacks themselves. Sometime after three he heard the mission bell go for no reason he could later defend, and he stopped, and the silence that came in behind it was the first silence in eleven months that seemed to belong to the room.",
    ],
  },
  {
    n: 6,
    title: "The Woman Who Kept the Lights",
    paragraphs: [
      "There was a house on the north side with a lamp in the upstairs window that no one could account for. It burned from four in the afternoon until the tide turned, every day of that winter, in a room whose registered occupant had died in 1961.",
      "Ismar asked at the mission, at the shipyard, at the two remaining public houses. The answers were variations on a single answer: someone should turn it off; no one will be the one to turn it off. It was, he came to see, the entire constitution of Aldeburgh Reach — a series of refusals arranged to look like a custom.",
      "Aisling told him the rest on the harbour wall, coat pulled to her chin, speaking to the water rather than to him: the Coombe girl had gone out on the tide the year the letters stopped; the lamp was her mother's; her mother had been dead eight years; and still the window was warm. She said it flatly, the way you give a stranger news that has stopped being news to you.",
      "He wanted to say that a lamp left burning for thirty years is a machine for not-finishing something, because that was the register he had, and he had nothing better in it. Instead he said nothing, and they watched the window until it went grey with the morning, which is a thing two people do only when they have run out of easier things.",
    ],
  },
  {
    n: 7,
    title: "Charts of an Inland Sea",
    paragraphs: [
      "He spent six days drawing the wrong chart. Not wrong in method — in subject. He surveyed the town instead of the water: the pitch of roofs, the depth of doorsteps, the height at which a house had learned to expect the sea. It was the only survey he had ever made that nobody else could verify.",
      "The Ordnance wrote again, then telephoned, then stopped telephoning. In the warm room they said the word formality a second time and found it did not work as well as it had in October. Ismar answered courteously and kept drawing. On the fourteenth of February he finished, and the chart was beautiful, and it was of nothing.",
      "Coombe came to look at it. For a long time he said nothing at all, and Ismar understood that he was not being assessed but received — the way one receives a letter that has taken nine years to arrive.",
    ],
  },
  {
    n: 8,
    title: "Low Water",
    paragraphs: [
      "They came for the chart in March, and in April the first eleven houses came down, quietly, out of season, with a machine that sounded like an animal being polite. Aisling signed for the paperwork on a Friday, in the room the size of a cupboard, with the pen he had left behind on purpose.",
      "The lamp went out in the spring of that year. No one saw it happen; everybody knows the date. In the years after, when people in the Reach told the story of the surveyor — and they told it, though he had done nothing in it worth the telling — they always reached the same line and stopped: he came to measure the water, and he measured us instead.",
      "At low water you can still walk out to where the street was. The tide answers; you must be there to receive it. Some evenings, if you are the kind of person who is, the sand holds a little of the day's heat and the whole lost street is legible under your feet, running out from the shore in the direction the houses used to keep.",
    ],
  },
];

const _END_OLD = null;

export const SPECIMEN_PLATES: Plate[] = [
  { slot: "frontispiece", file: "images/plate-intro.jpg", caption: "Plate I — The marsh at first light, from the 1958 survey." },
  { slot: "mid", file: "images/plate-mid.jpg", caption: "Plate II — The unclaimable room, sub-post office, Aldeburgh Reach." },
  { slot: "outro", file: "images/plate-outro.jpg", caption: "Plate III — Low water, looking north along the lost street." },
];

export const SPECIMEN_META: BookMeta = {
  subtitle: "A Novel",
    keywords: [
    "literary fiction small town coastal",
    "novels about memory and grief",
    "british coastal literary fiction",
    "epistolary novel family secrets",
    "quiet literary fiction for book clubs",
    "historical fiction 1970s england",
    "coastal village mystery literary",
  ],
  categories: [
    "Literary Fiction > Small Town & Rural",
    "Fiction > Historical > 20th Century",
    "Fiction > Sagas & Generations",
  ],
  description:
    "<p><b>He came to measure the water. He measured them instead.</b></p><p>1974. Junior surveyor Ismar Vell is sent to Aldeburgh Reach to redraw a shoreline the sea has already taken — forty metres of it, in three winters. The town has nine years left on the maps and no intention of being the first to say so.</p><p>Behind the shuttered sub-post office are four sacks of mail the state calls <i>unclaimable</i>, and one of them carries a name he chalked on a fence post himself.</p><p>From the author of the Aldeburgh sequence comes a novel about the difference between a line on a chart and a line a town refuses to cross — and about the ordinary, unglamorous want that outlives a street.</p><p><i>For readers of Marilynne Robinson, Elizabeth Strout and Graham Swift.</i></p>",
  price: "$4.99",
  series: "",
};

export const SPECIMEN_LOGLINE =
  "A junior surveyor sent to redraw a drowning town's shoreline discovers its shuttered post office has kept every letter the sea made undeliverable — and one of them is addressed to him.";

export const SPECIMEN_PREMISE =
  "Aldeburgh Reach is losing the sea at forty metres a winter, and the Ordnance has nine years of maps left to sell. Ismar Vell arrives to draw the new shoreline and finds the town's real survey has already been kept: four sacks of unclaimable mail, a sub-postmistress who signs for them every Friday, and a lamp in a dead woman's window that nobody will be the one to switch off.";

export const SPECIMEN_CAST = [
  "Ismar Vell — junior surveyor, twenty-six, sent to draw a line",
  "Aisling Roche — sub-postmistress, keeper of the key",
  "Coombe — tide reader, eighty-one, reads the water like a ledger",
  "The lamp on the north side — a window kept warm since 1961",
];

export const SEED_TITLES: { title: string; author: string; genre: string; logline: string }[] = [
  {
    title: "The Cartographer of Small Hours",
    author: "R. L. Marchetti",
    genre: "Literary Fiction",
    logline: SPECIMEN_LOGLINE,
  },
  {
    title: "Nine Hours of Weather",
    author: "Cora Bellingham",
    genre: "Psychological Thriller",
    logline:
      "A meteorologist on a remote island station falsifies one fog report to protect a friend — and spends nine hours discovering who has been falsifying them for years.",
  },
  {
    title: "The Glass Almanac",
    author: "T. Okonkwo-Réis",
    genre: "Speculative",
    logline:
      "In a city that records every deed in etched glass, a teenage archivist finds a page that rewrites itself each night — and it is correcting her family.",
  },
  {
    title: "Vesper Lane, No. 6",
    author: "Marguerite Hale",
    genre: "Gothic Romance",
    logline:
      "A restorer hired to strip eleven layers of wallpaper from a shuttered townhouse uncovers, one layer at a time, the love letters of the woman she resembles.",
  },
  {
    title: "The Borrowed Verdict",
    author: "D. F. Aiken",
    genre: "Crime",
    logline:
      "A small-town solicitor wins a case with evidence she did not verify. Eighteen years later the man she freed comes back to thank her, and she has one night to decide what that means.",
  },
];

/* ------------------------------------------------------------------ *
 * Demo imprint metadata, one per shelf, so a day's slate of four reads
 * as four different books before a model key is ever supplied.
 * ------------------------------------------------------------------ */
export const DEMO_BOOKS: Record<
  string,
  { title: string; author: string; logline: string; premise: string }
> = {
  romantasy: {
    title: "The Vow of Ash and Ivy",
    author: "Seraphine Vale",
    logline:
      "A bride given to the enemy court to keep a fragile peace discovers her wedding gift is the only magic his family cannot bind — and that he has been hunting for her across three kingdoms.",
    premise:
      "Ivy is traded to the Hallow Court at nineteen to stop a war her mother started. Her husband is the man who burned her village's treaty, he keeps his dead brother's sword above their bed, and the mark on her wrist wakes on their wedding night.",
  },
  darkrom: {
    title: "Ledger of the Vanished",
    author: "Nadia Corvi",
    logline:
      "She was promised to settle a debt she never signed for — and the man collecting it is the only one in the city who has never lied to her.",
    premise:
      "Mira is handed over at twenty-three against a ledger entry written in her father's hand. Dario keeps the family's clean books and his own unfinished list, and the last name on it belongs to the man who sold her.",
  },
  thriller: {
    title: "The Neighbour Keeps the Lights On",
    author: "Halley Byrne",
    logline:
      "Every night at eleven the house opposite switches on an empty room — and the woman watching knows exactly who is supposed to be in it.",
    premise:
      "Ruth sees the light from her kitchen window for fourteen nights before she knocks. The house is sold, the family is abroad, and the only person with a key is the one who told Ruth's husband he was dead.",
  },
  cozy: {
    title: "Scones, Slander and a Suspect",
    author: "Mabel Hart",
    logline:
      "The village's kindest woman dies between two batches of scones, and the only witness is a cat who has never once been wrong.",
    premise:
      "Nell inherits a bakery, a debt and a cat named Biscuit on the same Tuesday. By Friday the parish council has three secrets, the new vicar has two alibis, and the flour bin has something that is not flour in it.",
  },
  litrpg: {
    title: "Floor Zero Was a Tutorial",
    author: "R. K. Ashdown",
    logline:
      "The system gave everyone a class. The janitor got the one that should have been deleted — and it levels faster than anything on the leaderboard.",
    premise:
      "When the tower opens, every player wakes with a build. Cal wakes with Debug, a skill the tutorial never mentions, and a notification that says the last person to hold it was erased from the rankings by name.",
  },
  paranormal: {
    title: "The Refused Bond",
    author: "Iona Wren",
    logline:
      "She refused the bond in front of the whole pack — which under their law makes her either free or property, and the tribunal sits at moonrise.",
    premise:
      "Sera says no to the alpha's son on the night of her choosing, a ceremony that has not produced a refusal in four hundred years. The pack has one month to decide what to do with a wolf that cannot be claimed.",
  },
  revenge: {
    title: "Everything She Wasn't Allowed To Keep",
    author: "Josephine Alder",
    logline:
      "He took the house, the company and the story of their marriage. She is going to take the wedding back.",
    premise:
      "On the morning of her twentieth anniversary, Lenore is served with a settlement that grants her nothing she built. Ninety days later she owns the venue where the reception is still booked.",
  },
  scifi: {
    title: "The Signal Was a Warning Label",
    author: "Oren Kade",
    logline:
      "The first message from the void was a set of instructions for dismantling a star — and Earth has already built the tool it describes.",
    premise:
      "Deep-field astronomer Wren Solano reads a repeating burst as interference for eleven months. Then it stops, and the silence is arithmetic: something has noticed that we finished reading it.",
  },
  horror: {
    title: "The House That Remembers",
    author: "Delia Cross",
    logline: "A family moves into a house that changes shape at night — and the blueprints match a building that burned down in 1943.",
    premise: "When the Calders find a room on the third floor that was not there when they bought the house, the estate agent insists the floor plan is correct. The room disagrees.",
  },
  dystopian: {
    title: "The Last Exam",
    author: "Yael Orin",
    logline: "In a city where your test score decides whether you live above ground or below, one student finds the answer key — and it is blank.",
    premise: "Mira has three days to pass the Assessment that will determine her entire life. The student who scored highest last year has disappeared. The examiner is her mother.",
  },
  historicalrom: {
    title: "The Scandal at Ashford",
    author: "Catherine Hale",
    logline: "A governess hired to teach a duke's daughter discovers the duke cannot read — and the season starts in six weeks.",
    premise: "Miss Eleanor Vane arrives at Ashford Hall expecting one pupil. She gets two: a twelve-year-old girl and her father, a duke who has hidden his secret behind a wall of servants for twenty years.",
  },
  selfhelp: {
    title: "The 5 AM Reset",
    author: "David Lam",
    logline: "A burned-out executive discovers that every successful habit he built was actually making him worse — and the fix takes five minutes a morning.",
    premise: "After his third promotion and his second divorce, David Lam stopped doing everything the productivity books told him to do. What happened next is the reason this book exists.",
  },
  "ya-fantasy": {
    title: "The Last Map Maker",
    author: "Priya Deshpande",
    logline: "A girl who draws maps that come true must chart a country that is trying to erase itself from every atlas on Earth.",
    premise: "Fourteen-year-old Kaia can draw a map of a place she has never been, and by morning the place will match her lines. When an entire country vanishes from every map overnight, she is the only person who can draw it back.",
  },
  mystery: {
    title: "The Cold Witness",
    author: "Frank Adler",
    logline: "A retired detective reopens the one case he could not solve — and discovers his own fingerprints at the scene.",
    premise: "Thirty years ago, a woman disappeared from a locked room and Walt Brogan failed to find her. Now the room has been demolished — and inside the wall is a tape recorder with his voice on it, speaking words he does not remember saying.",
  },
  comedy: {
    title: "The Worst Best Man",
    author: "Nina Chang",
    logline: "A best man who has never been in love must write the perfect wedding speech for a groom who stole his girlfriend — in a weekend.",
    premise: "When Leo's oldest friend asks him to be best man, Leo says yes before learning that the bride is his ex. The wedding is in four days. The speech must be funny, heartfelt, and must not, under any circumstances, include the word 'actually'.",
  },
  epic: {
    title: "The Throne of Broken Oaths",
    author: "Aric Voss",
    logline: "Three bloodlines claim a throne that kills anyone who sits on it — and the fourth heir, the one nobody counted, cannot die.",
    premise: "The Iron Seat has killed every ruler who claimed it for nine hundred years. The kingdom has learned to crown quickly and mourn faster. When a blacksmith's daughter survives the chair, the three great houses discover something worse than a living queen: a queen with no bloodline they can challenge.",
  },
};

/* --------------------------- prompt builders --------------------------- */

export const GENRES = [
  "Literary Fiction",
  "Psychological Thriller",
  "Gothic Romance",
  "Speculative",
  "Crime",
  "Historical Family Saga",
];

export function premisePrompt(genre: string, avoidTitles: string[], seed?: string) {
  const avoid = avoidTitles.length > 0 ? `\nCRITICAL: DO NOT use any of these existing plots or titles: ${avoidTitles.join(" | ")}.` : "";
  return `You are the premise engine of a professional novel press preparing a Kindle eBook.

Write ONE highly original premise for a ${genre}${seed ? ` inspired by this working title: "${seed}"` : ""}.${avoid}

Rules:
- The logline: one clear want, one threat, one setting. 12 words max. Plain words — no fancy vocabulary in the logline.
- The title: 2–5 words, easy to say out loud, easy to remember.
- Invent a pen name (two parts, any background).
- Four cast members: "Name — role, one sharp detail". Use simple language.
- No existing characters, no copyrighted material.
- Write as if a smart teenager could read it and a forty-year-old would still find it gripping.

Return ONLY JSON:
{"title":"","subtitle":"A Novel","author":"","genre":"${genre}","logline":"","premise":"","cast":[]}`;
}

export function spinePrompt(premise: {
  title: string;
  logline: string;
  premise: string;
  cast: string[];
  genre: string;
}) {
  return `You are the structural engine of a professional novel press. Target: a complete novel of roughly 45,000 words, 8 chapters.

PREMISE: ${premise.premise}
LOGLINE: ${premise.logline}
CAST: ${premise.cast.join(" | ")}

Design the 8-chapter spine. Chapter one must open in the middle of a problem and end on an unresolved question in its final line. Chapters 3 and 6 end on turns, never resolutions. The last chapter pays every debt.

Return ONLY JSON:
{"chapters":[{"n":1,"title":"","beats":["","",""]}],"engine":"<one sentence: what keeps a reader turning past 6% and past 41%>"}`;
}

export function chapterPrompt(
  premise: { title: string; logline: string; cast: string[]; genre: string },
  chapter: { n: number; title: string; beats: string[] },
) {
  return `You are a senior literary novelist at a professional press. Write chapter ${chapter.n} of "${premise.title}" (${premise.genre}).

LOGLINE: ${premise.logline}
CAST: ${premise.cast.join(" | ")}
CHAPTER TITLE: ${chapter.title}
BEATS: ${(chapter.beats || []).join(" → ")}

Requirements: 1,800–2,400 words. Close third person. Concrete nouns, no cliché, no purple prose, no meta commentary. Cut filter words (felt, saw, seemed, wondered). Vary sentence length; ration one-sentence paragraphs. The chapter must end on a line that makes stopping difficult.

Return ONLY JSON:
{"n":${chapter.n},"title":"${chapter.title}","paragraphs":[]}`;
}

export function platesPrompt(premise: { title: string; genre: string; logline: string }, slot: string) {
  const brief: Record<string, string> = {
    frontispiece: "the opening image of the novel, a wide establishing scene at dawn",
    mid: "the turning point of the novel, an interior scene, one shaft of light",
    outro: "the final image of the novel, resolution, low light, open horizon",
  };
  return `Masterpiece vintage book illustration. ${brief[slot]} for the novel "${premise.title}" (${premise.genre}). ${
    premise.logline
  } Rendered strictly as a high-end nineteenth-century steel engraving printed on warm ivory book stock. Exquisite detail, fine cross-hatched line work, ink black on cream paper, atmospheric lighting, photogravure quality. ABSOLUTELY NO TEXT, NO LETTERS, NO CAPTIONS, NO WATERMARK.`;
}

export function coverPrompt(premise: { title: string; genre: string; logline: string }) {
  return `Award-winning bestselling traditional publishing book cover art for the novel "${premise.title}". ${premise.logline}. Breathtaking cinematic composition, 8k resolution, highly detailed, striking silhouette, perfect lighting, moody atmosphere, rich textures. Epic and professional. ABSOLUTELY NO TEXT, NO LETTERS, NO WATERMARKS, NO TYPOGRAPHY. Clean empty space at the top.`;
}

export function kdpPrompt(premise: { title: string; genre: string; logline: string; premise: string }) {
  return `You are the imprint sheet of a professional novel press, preparing an Amazon KDP listing.

TITLE: ${premise.title}
GENRE: ${premise.genre}
LOGLINE: ${premise.logline}
PREMISE: ${premise.premise}

Produce:
- "keywords": exactly 7 distinct search phrases, each under 50 characters, no brand names, no repetition of the same leading word.
- "categories": exactly 3 real Amazon browse-node style paths, most specific first.
- "description": HTML under 400 words. First sentence must work as the only line a skimmer reads. One <p><b> hook, two body paragraphs, a closing italic line naming comparable authors.
- "price": a price string like "$4.99".

Return ONLY JSON:
{"subtitle":"A Novel","keywords":[],"categories":[],"description":"","price":"$4.99"}`;
}
