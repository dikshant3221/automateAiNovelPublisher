/**
 * The voice brief — the single most important prompt instruction.
 *
 * The goal: a novel that a twelve-year-old can read comfortably, that a
 * forty-year-old reader finds gripping, and that a literary critic would
 * call "economical". That is a narrow target, and hitting it requires a
 * short, specific set of rules rather than a long one.
 *
 * The rule of thumb: use the SHORT word first, then ONE carefully chosen
 * BIG word per paragraph when it earns its place.
 */

export const VOICE_BRIEF = `
LANGUAGE & VOICE (apply to every paragraph, every sentence, every word):

SHORT WORDS FIRST
  — Default to common words: use "said" not "proclaimed", "looked" not
    "observed", "went" not "traversed", "afraid" not "apprehensive".
  — When you need a powerful word, one per paragraph is enough. That one
    word lands harder when everything around it is simple.
  — Sentence target: 10–18 words on average, never more than 30 words in a row.
    One punch-line sentence of 4–6 words per page. These short sentences carry
    the weight.

WHAT TO AVOID
  — Never use: furthermore, nevertheless, hitherto, aforementioned, discombobulate,
    perspicacious, labyrinthine, obsequious, ineffable, melancholy (overused),
    tremulous, inscrutable, ephemeral (unless it is exactly right).
  — Never use two big words in the same sentence.
  — Never explain a word you just used. Trust the reader.
  — Never start three paragraphs in a row with the same word.

WHAT TO USE INSTEAD
  — Strong verbs: "she ran" beats "she moved quickly"; "he grabbed" beats
    "he reached out and took hold of".
  — Concrete nouns: "the red door", "the cracked cup", "the worn shoe".
    Concrete things the reader can see, touch, smell.
  — One careful adverb per chapter, at most.

TONE BY AGE RANGE
  — Ages 8–12 (Middle Grade): short chapters, big feelings, quick jokes.
    Every scene has a clear good reason to happen. Adults are present but
    not in charge.
  — Ages 13–17 (Young Adult): voice sounds like the character's inner monologue.
    One real stake, one real choice, real consequences. First person or tight
    close third.
  — Ages 18–25 (New Adult): sharper edges, faster dialogue. The protagonist
    is old enough to know better. Romance, work, money, friendship — all at once.
  — Ages 26–54 (Adult): full complexity, moral grey areas, long consequence.
    Interior life through action and image, not through "she felt".
  — Ages 55+ (Mature): slow burn, deep memory, intergenerational weight.
    Trust the reader's patience. Restraint over decoration.

THE THREE TESTS
  1. Can a twelve-year-old read this sentence aloud without stumbling?
  2. Does every paragraph move something — a plot beat, a feeling, a revelation?
  3. Does the chapter's last line make it hard to stop?
  If a sentence fails test 1, shorten it. If a paragraph fails test 2, cut it.
  If the last line fails test 3, rewrite it.
`.trim();

/** Inject the voice brief into any existing prompt. */
export function withVoice(prompt: string) {
  return `${prompt}\n\n${VOICE_BRIEF}`;
}

/**
 * Full-novel chapter target. The novel is written all at once — not in 30
 * parts — but it is DESIGNED to take 30 days to read: each chapter ends with
 * enough tension that a reader naturally puts it down and picks it back up
 * the next evening.
 */
export const CHAPTER_TARGETS = {
  /** words per chapter to reach 60-100k across the whole book */
  wordsMin: 1800,
  wordsMax: 2600,
  /** how many chapters to write in a single novel */
  totalChapters: 30,
  /** minutes to read one chapter at 250 wpm — this IS the 30-night plan */
  minutesPerChapter: 10,
};
