/**
 * The shelf engine. Four slots a day, drawn from eight of the shelves that
 * actually move units on Kindle, each carrying its own tropes, comps, length
 * target and virality strategy. The slate rotates by day-of-year so no two
 * days publish the same four.
 */

export type Category = {
  id: string;
  name: string;
  shelves: [string, string, string];
  why: string;
  tropes: string[];
  comps: string[];
  targetWords: number;
  minutesPerDay: number;
  parts: number;
  price: string;
  keywords: string[];
  adAdvice: string;
  tone: string;
};

export const CATEGORIES: Category[] = [
  /* ═══════ ORIGINAL EIGHT ═══════ */
  {
    id: "romantasy",
    name: "Romantasy",
    shelves: [
      "Romance > Fantasy",
      "Fantasy > Romantic",
      "Young Adult > Fantasy > Romance",
    ],
    why: "Fantasy romance is the fastest-turning shelf on Kindle Unlimited — TikTok drives backlist, so a series hook sells book one and book two from a single read.",
    tropes: [
      "fated mates",
      "morally grey love interest",
      "only one bed",
      "arranged marriage to the enemy",
      "curse with a cost",
      "touch her and die",
    ],
    comps: ["Rebecca Yarros", "Sarah J. Maas", "Jennifer L. Armentrout"],
    targetWords: 50000,
    minutesPerDay: 15,
    parts: 20,
    price: "$4.99",
    keywords: [
      "fantasy romance kindle unlimited",
      "fae romance arranged marriage",
      "morally grey love interest romance",
      "romantasy enemies to lovers",
      "fated mates spicy fantasy",
      "booktok fantasy romance 2026",
      "dragon shifter romance series",
    ],
    adAdvice:
      "Open on the wish and the threat in the same paragraph. The ad image is the kiss that hasn't happened; the ad copy is the line he says first. Run it to a 99¢ first-in-series and let the read-through pay.",
    tone:
      "Close third, sensual, high-stakes, one engineered cliffhanger per part. Visceral detail over abstraction. No purple prose, no fae-name dumps before chapter two.",
  },
  {
    id: "darkrom",
    name: "Dark Romance",
    shelves: [
      "Romance > Suspense",
      "Romance > Contemporary",
      "Fiction > Crime > Organized Crime",
    ],
    why: "The most screenshot-able shelf on the platform: readers quote one line to sell it, so every chapter has to contain a line worth quoting.",
    tropes: [
      "arranged marriage to a stranger",
      "the bodyguard who is forbidden",
      "he took her, he keeps her",
      "dynasty with a clean ledger",
      "one name on the ledger that must go",
    ],
    comps: ["Penelope Douglas", "H.D. Carlton", "Ana Huang"],
    targetWords: 50000,
    minutesPerDay: 13,
    parts: 20,
    price: "$4.99",
    keywords: [
      "dark romance kindle unlimited",
      "mafia arranged marriage romance",
      "possessive antihero romance",
      "bratva romance series",
      "forbidden bodyguard romance",
      "morally grey hero dark romance",
      "age gap dark romance novel",
    ],
    adAdvice:
      "Sell the transgression, not the crime: one line of dialogue, black background, no faces. The reader who wants it knows the shelf by heart — give her the exact trope on the first line of the description.",
    tone:
      "Lean, present-tense beats inside past tense. Dialogue carries power; the narrator never apologises for him. Sharp paragraph breaks, no moralising.",
  },
  {
    id: "thriller",
    name: "Domestic Thriller",
    shelves: [
      "Mystery, Thriller & Suspense > Psychological",
      "Fiction > Thrillers > Domestic",
      "Fiction > Suspense",
    ],
    why: "The highest-converting paid shelf outside romance: readers finish in two sittings and immediately buy the author's next one — so a series name matters more than a title.",
    tropes: [
      "the unreliable wife",
      "one lie at the dinner table",
      "the perfect neighbour",
      "prologue that cannot be explained",
      "missing person, present tense",
    ],
    comps: ["Lisa Jewell", "Freida McFadden", "Shari Lapena"],
    targetWords: 50000,
    minutesPerDay: 12,
    parts: 20,
    price: "$3.99",
    keywords: [
      "psychological thriller kindle",
      "domestic noir novel",
      "unreliable narrator thriller",
      "next door neighbour suspense",
      "books like the girl on the train",
      "family secrets thriller kindle",
      "twist ending thriller free",
    ],
    adAdvice:
      "The first line of the description is the only line most people read — make it a question the reader answers wrong. Ads are the prologue image: a lit window, a half-packed bag, a phone face down.",
    tone:
      "Tight close POV, one page per beat, hard cuts. The lie must be planted before it is pulled. Short sentences rationed for the reveals only.",
  },
  {
    id: "cozy",
    name: "Cozy Mystery",
    shelves: [
      "Mystery, Thriller & Suspense > Cozy > Amateur Sleuth",
      "Mystery, Thriller & Suspense > Cozy > Small Town",
      "Fiction > Humor > Sitcoms",
    ],
    why: "Cozy readers buy monthly, not once: they subscribe to a town, a bakery and a dog. Series loyalty is the highest of any Kindle shelf, so book one only has to be lovable.",
    tropes: [
      "amateur sleuth with a trade",
      "animal sidekick with opinions",
      "no gore, all gossip",
      "a town with one secret per book",
      "found family over romance",
    ],
    comps: ["Agatha Christie", "M.C. Beaton", "Louise Penny"],
    targetWords: 50000,
    minutesPerDay: 10,
    parts: 20,
    price: "$2.99",
    keywords: [
      "cozy mystery kindle unlimited",
      "small town amateur sleuth",
      "bakery mystery series",
      "clean cozy mystery box set",
      "cat cozy mystery novel",
      "british village mystery",
      "feel good mystery books",
    ],
    adAdvice:
      "Warmth converts, gore loses. The ad is the shopfront at dusk with one police tape; the copy is the animal. Run free-first-in-series to list-build and price the rest at $3.99.",
    tone:
      "Warm comic third, local colour, dialogue-forward. Threat stays off-page. Every chapter ends on a kindness or a clue — never on violence.",
  },
  {
    id: "litrpg",
    name: "LitRPG & GameLit",
    shelves: [
      "Science Fiction > GameLit",
      "Science Fiction > Space Opera",
      "Fantasy > GameLit",
    ],
    why: "The most ravenous daily-reading audience on Kindle — they read 100 pages a day and demand the next volume inside a fortnight.",
    tropes: [
      "numbers go up",
      "system awakening at the worst moment",
      "class choice with a hidden cost",
      "solo dungeon, no party",
      "guild politics and a public scoreboard",
    ],
    comps: ["Luke Chmilenko", "Dakota Krout", "Andrew Seiple"],
    targetWords: 50000,
    minutesPerDay: 18,
    parts: 20,
    price: "$4.99",
    keywords: [
      "litrpg kindle unlimited",
      "game lit progression fantasy",
      "system apocalypse novel",
      "dungeon crawl rpg book",
      "stats and skills fantasy",
      "litRPG series box set",
      "op protagonist progression",
    ],
    adAdvice:
      "Show the stat block in the creative — this audience reads numbers as narrative. Publish on a strict cadence; a LitRPG reader who waits two weeks finds another series.",
    tone:
      "First or close third, system windows set in monospace lines, real arithmetic. Progress must be earned on-page, never narrated after the fact.",
  },
  {
    id: "paranormal",
    name: "Paranormal Romance",
    shelves: [
      "Romance > Paranormal",
      "Romance > Vampires",
      "Fantasy > Urban Fantasy",
    ],
    why: "Evergreen rather than viral: this shelf never cools, and the reader who finishes one series starts the next on the same day.",
    tropes: [
      "the bond she refused",
      "hidden town with a charter",
      "witch with a forbidden bloodline",
      "vampire with a badge",
      "academy with a death list",
    ],
    comps: ["Kresley Cole", "Nalini Singh", "Patricia Briggs"],
    targetWords: 50000,
    minutesPerDay: 14,
    parts: 20,
    price: "$4.99",
    keywords: [
      "paranormal romance kindle unlimited",
      "vampire romance series",
      "witch academy romance",
      "rejected mate romance",
      "urban fantasy romance adult",
      "shifter romance box set",
      "slow burn paranormal romance",
    ],
    adAdvice:
      "Sell the rule, not the monster: 'the bond was refused, and that is a crime'. Cover art must read as a silhouette at thumbnail size — paranormal thumbnails live or die at 100 pixels.",
    tone:
      "Sensual close third with worldbuilding rationed to half a page per part. The rule broken in chapter one must still matter at the end.",
  },
  {
    id: "revenge",
    name: "Revenge & Book-Club Drama",
    shelves: [
      "Literary Fiction > Women's Fiction",
      "Fiction > Family Life > Sagas",
      "Literary Fiction > Sagas",
    ],
    why: "The shelf that gets chosen by reading groups: one strong female protagonist and a wedding to destroy will out-earn a cleverer book every time.",
    tropes: [
      "she rebuilds from nothing",
      "the husband who underestimated her",
      "a wedding to destroy",
      "old money, new grudge",
      "the one who got away comes back",
    ],
    comps: ["Liane Moriarty", "B.A. Paris", "Lucy Foley"],
    targetWords: 50000,
    minutesPerDay: 14,
    parts: 20,
    price: "$4.99",
    keywords: [
      "womens fiction kindle unlimited",
      "revenge novel bestseller",
      "books like big little lies",
      "family drama novel",
      "second chance women fiction",
      "grip lit domestic drama",
      "book club fiction 2026",
    ],
    adAdvice:
      "Chapter-one injustice is the ad: one sentence of what he said to her. Book-club shelves convert on endorsement copy — put the comp title in the description, not the keyword field.",
    tone:
      "Literary but propulsive: interior life in short bursts, consequences in long ones. Let the injustice be small enough to be believable.",
  },
  {
    id: "scifi",
    name: "First-Contact Science Fiction",
    shelves: [
      "Science Fiction > First Contact",
      "Science Fiction > Exploration",
      "Science Fiction > Hard Science Fiction",
    ],
    why: "The most screenshot-shared non-genre shelf — a single beautiful idea travels further than any ad, and Kindle readers pay full price for the idea.",
    tropes: [
      "the signal was a warning",
      "generation ship with a caste secret",
      "one engineer, one impossible repair",
      "first contact misread as invasion",
      "progression through discovery",
    ],
    comps: ["Becky Chambers", "Dennis E. Taylor", "Andy Weir"],
    targetWords: 50000,
    minutesPerDay: 15,
    parts: 20,
    price: "$4.99",
    keywords: [
      "first contact science fiction",
      "hard sci fi kindle unlimited",
      "generation ship novel",
      "space exploration thriller",
      "first contact with aliens book",
      "engineering science fiction",
      "big idea scifi 2026",
    ],
    adAdvice:
      "The idea is the creative: one line of the discovery set in type over a quiet image. Science-fiction readers buy the premise and forgive nothing that contradicts it.",
    tone:
      "Cold precise prose, wonder earned by accuracy, character first and physics second. Never explain the idea twice.",
  },

  /* ═══════ EIGHT NEW SHELVES ═══════ */
  {
    id: "horror",
    name: "Horror",
    shelves: [
      "Literature & Fiction > Horror",
      "Literature & Fiction > Dark Fiction",
      "Mystery, Thriller & Suspense > Supernatural",
    ],
    why: "Horror converts on dread, not on gore — a reader who sleeps badly after one book buys the next one to prove they can handle it.",
    tropes: [
      "the house that should not exist",
      "children who know too much",
      "a door that was not there yesterday",
      "wrong turn, no signal",
      "the thing that follows you home",
    ],
    comps: ["Stephen King", "Paul Tremblay", "T. Kingfisher"],
    targetWords: 50000,
    minutesPerDay: 12,
    parts: 20,
    price: "$4.99",
    keywords: [
      "horror novel page turner",
      "supernatural suspense thriller",
      "haunted house novel",
      "creepy psychological horror",
      "dark fiction new release",
      "horror books like stephen king",
      "gothic horror atmospheric",
    ],
    adAdvice: "One image, one shadow: the ad is the moment before the scare, never the scare itself.",
    tone: "Slow dread over jump-scares. Build the wrong feeling paragraph by paragraph. When the horror arrives it should feel inevitable, not surprising.",
  },
  {
    id: "dystopian",
    name: "Dystopian & Post-Apocalyptic",
    shelves: [
      "Science Fiction > Dystopian",
      "Science Fiction > Post-Apocalyptic",
      "Teen & Young Adult > Dystopian",
    ],
    why: "Dystopian readers are politically engaged and share the premise as a warning — virality is built into the genre.",
    tropes: [
      "one rule that must not be broken",
      "the test that decides your life",
      "a wall with two sides",
      "rebellion led by the wrong person",
      "the world ended but someone is in charge",
    ],
    comps: ["Suzanne Collins", "Margaret Atwood", "Veronica Roth"],
    targetWords: 50000,
    minutesPerDay: 14,
    parts: 20,
    price: "$4.99",
    keywords: [
      "dystopian novel new release",
      "post apocalyptic fiction",
      "dystopian ya crossover adult",
      "survival fiction series",
      "totalitarian society novel",
      "rebellion dystopian book",
      "dark future science fiction",
    ],
    adAdvice: "The rule is the ad. State the law the society enforces, then show the person who breaks it.",
    tone: "Urgent close third, concrete sensory detail about what is different. Never lecture — the world teaches itself through what the character sees and touches.",
  },
  {
    id: "historicalrom",
    name: "Historical Romance",
    shelves: [
      "Romance > Historical",
      "Romance > Regency",
      "Literature & Fiction > Historical",
    ],
    why: "Regency and Victorian romance readers consume by the dozen — they are loyal to a period, not to an author, so a consistent shelf outperforms a single hit.",
    tropes: [
      "the duke who must marry by spring",
      "a governess with a secret",
      "the scandal that would ruin them both",
      "a ball where nothing is what it seems",
      "enemies at the estate, lovers by winter",
    ],
    comps: ["Julia Quinn", "Tessa Dare", "Lisa Kleypas"],
    targetWords: 50000,
    minutesPerDay: 13,
    parts: 20,
    price: "$3.99",
    keywords: [
      "regency romance novel",
      "historical romance duke",
      "victorian romance novel",
      "enemies to lovers historical",
      "bridgerton style romance",
      "clean historical romance",
      "arranged marriage regency",
    ],
    adAdvice: "The scandal is the hook: 'She was not supposed to be in that room.' Cover art = one silhouette against candlelight.",
    tone: "Warm, witty, period-appropriate without being stiff. Dialogue carries the tension. The love story drives every scene.",
  },
  {
    id: "selfhelp",
    name: "Self-Help & Personal Growth",
    shelves: [
      "Self-Help > Personal Transformation",
      "Self-Help > Motivational",
      "Business & Money > Personal Finance",
    ],
    why: "Non-fiction self-help is the highest-margin Kindle category: readers pay more, read faster, and gift the book — one buyer becomes three.",
    tropes: [
      "the morning routine that changed everything",
      "five rules nobody told you",
      "the one habit holding you back",
      "a framework with a name",
      "real stories from real people",
    ],
    comps: ["James Clear", "Mark Manson", "Brené Brown"],
    targetWords: 50000,
    minutesPerDay: 12,
    parts: 20,
    price: "$4.99",
    keywords: [
      "self help personal growth",
      "motivational book habits",
      "personal development guide",
      "life changing books",
      "mindset success book",
      "self improvement new release",
      "practical advice daily habits",
    ],
    adAdvice: "The title IS the ad. If the title does not make someone screenshot it, change the title.",
    tone: "Direct, warm, conversational. Short paragraphs. Stories first, frameworks second. Every chapter opens with a person, not a principle.",
  },
  {
    id: "ya-fantasy",
    name: "YA Fantasy Adventure",
    shelves: [
      "Teen & Young Adult > Fantasy > Epic",
      "Teen & Young Adult > Action & Adventure",
      "Children's Books > Fantasy & Magic",
    ],
    why: "YA fantasy is the crossover shelf — adults read it too, and BookTok promotes it harder than any adult genre.",
    tropes: [
      "the chosen one who does not want it",
      "a school where the rules are deadly",
      "magic that costs something real",
      "a quest with a team of misfits",
      "the mentor who is hiding something",
    ],
    comps: ["Rick Riordan", "Leigh Bardugo", "Cassandra Clare"],
    targetWords: 50000,
    minutesPerDay: 14,
    parts: 20,
    price: "$4.99",
    keywords: [
      "ya fantasy adventure novel",
      "teen fantasy magic school",
      "young adult epic fantasy",
      "chosen one ya book",
      "fantasy quest adventure",
      "booktok ya fantasy",
      "coming of age fantasy novel",
    ],
    adAdvice: "The team photo is the ad: five characters, one line about each. Readers buy the group, not the hero.",
    tone: "Fast, funny, high-stakes. The protagonist's voice carries everything. Keep descriptions short. Let action do the worldbuilding.",
  },
  {
    id: "mystery",
    name: "Detective & Police Procedural",
    shelves: [
      "Mystery, Thriller & Suspense > Police Procedural",
      "Mystery, Thriller & Suspense > Hard-Boiled",
      "Mystery, Thriller & Suspense > Private Investigators",
    ],
    why: "Procedural readers read in strict series order and never skip — a detective with a name and a city is a franchise, not a book.",
    tropes: [
      "the cold case that just got warm",
      "a detective with a personal stake",
      "evidence that does not add up",
      "the witness who is lying",
      "a partner you cannot trust",
    ],
    comps: ["Michael Connelly", "Tana French", "Robert Galbraith"],
    targetWords: 50000,
    minutesPerDay: 13,
    parts: 20,
    price: "$4.99",
    keywords: [
      "detective mystery novel",
      "police procedural thriller",
      "cold case mystery book",
      "private investigator novel",
      "crime fiction new release",
      "hard boiled detective series",
      "whodunit mystery page turner",
    ],
    adAdvice: "The evidence is the ad: one object, one question. 'The witness said she was alone. The footage says otherwise.'",
    tone: "Lean, present-tense investigation beats. Dialogue is interrogation. The detective earns every answer. Clues are planted for the reader, not hidden from them.",
  },
  {
    id: "comedy",
    name: "Humorous Fiction & Satire",
    shelves: [
      "Literature & Fiction > Humor & Satire",
      "Literature & Fiction > Humorous",
      "Romance > Romantic Comedy",
    ],
    why: "Funny books are the most-gifted category on Kindle — one reader buys it for three friends, so the multiplier is built in.",
    tropes: [
      "the worst day becomes the best story",
      "a family reunion from hell",
      "accidental fame",
      "one lie that spirals for 300 pages",
      "the fish out of water who stays",
    ],
    comps: ["Fredrik Backman", "Jasmine Guillory", "Kevin Kwan"],
    targetWords: 50000,
    minutesPerDay: 11,
    parts: 20,
    price: "$3.99",
    keywords: [
      "funny novel feel good",
      "humorous fiction book",
      "romantic comedy novel",
      "satire fiction new release",
      "lighthearted comedy book",
      "funny books for adults",
      "witty fiction kindle",
    ],
    adAdvice: "The funniest line in the book is the ad. If nobody screenshots a line, the book is not funny enough.",
    tone: "Warm, fast, dialogue-heavy. The joke is in the gap between what a character says and what they mean. Never punch down. Endings must be earned, not silly.",
  },
  {
    id: "epic",
    name: "Epic Fantasy",
    shelves: [
      "Science Fiction & Fantasy > Fantasy > Epic",
      "Science Fiction & Fantasy > Fantasy > Sword & Sorcery",
      "Literature & Fiction > Action & Adventure",
    ],
    why: "Epic fantasy readers accept the longest books on the platform and are the most loyal to a series — a first volume that hooks them locks in five more sales.",
    tropes: [
      "a throne contested by three bloodlines",
      "the weapon that chooses its owner",
      "a map with one blank region",
      "the alliance that cannot hold",
      "magic with a blood cost",
    ],
    comps: ["Brandon Sanderson", "Joe Abercrombie", "Robin Hobb"],
    targetWords: 50000,
    minutesPerDay: 16,
    parts: 20,
    price: "$4.99",
    keywords: [
      "epic fantasy novel series",
      "sword and sorcery adventure",
      "high fantasy world building",
      "fantasy war novel",
      "magic system fantasy book",
      "dark epic fantasy adult",
      "fantasy quest kingdom novel",
    ],
    adAdvice: "The map is the ad. If the world is not interesting enough to look at as a map, the book is not epic enough.",
    tone: "Rich but clear. Big world, small moments. The politics must be felt through individual characters. Never drown the reader in names on page one.",
  },
];

/** Five distinct shelves for a given day — rotates across the eight. */
export function todaySlate(base: Date = new Date()): Category[] {
  const dayIndex = Math.floor(
    (Date.UTC(base.getFullYear(), base.getMonth(), base.getDate()) - Date.UTC(2026, 0, 1)) / 86400000,
  );
  const start = ((dayIndex % CATEGORIES.length) + CATEGORIES.length) % CATEGORIES.length;
  const stride = 7; // coprime with 16 → five distinct shelves in any run of five
  return [0, 1, 2, 3, 4].map((i) => CATEGORIES[(start + i * stride) % CATEGORIES.length]);
}

export function categoryOf(id: string | null | undefined): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

export function readingPlan(cat: Category) {
  const chapters = cat.parts;
  const perChapter = Math.round(cat.targetWords / chapters);
  const minutes = Math.round(perChapter / 250);
  return {
    perDay: perChapter,
    minutes,
    percentPerDay: Number(((1 / chapters) * 100).toFixed(1)),
    totalHours: Math.round((cat.targetWords / 250 / 60) * 10) / 10,
    parts: chapters,
  };
}
