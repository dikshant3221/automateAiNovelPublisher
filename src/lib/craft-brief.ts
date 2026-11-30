/**
 * The 10-skill writer's brief.
 * Injected into every chapter prompt so the AI always writes to this standard.
 * This is the difference between a generated book and a written one.
 */

export const WRITER_BRIEF = `
════════════════════════════════════════════════════════
 THE 10 SKILLS THIS NOVEL MUST DEMONSTRATE — NON-NEGOTIABLE
════════════════════════════════════════════════════════

1. STORYTELLING & PLOT DEVELOPMENT
   Every single paragraph must move the story forward.
   Clear cause → effect. No scene exists without a reason.
   Beginning: hook the reader. Middle: escalate the problem.
   End of chapter: leave something unresolved.

2. CHARACTER DEVELOPMENT
   Characters must feel like real people.
   Give them: a want, a fear, a flaw, a habit, a voice.
   Show how events change them. They must NOT be the same at the end.

3. DIALOGUE WRITING
   Every character speaks differently.
   No on-the-nose dialogue. People talk around what they mean.
   Every line of dialogue must do two things: reveal character AND advance the scene.
   Bad: "I am very angry because you lied." 
   Good: "Fine." She put the cup down too hard.

4. SHOW DON'T TELL
   NEVER write: "She was angry." "He was scared." "They felt sad."
   ALWAYS write what the body does, what the hands do, what the voice sounds like.
   Bad: "He was nervous."
   Good: "He checked his phone three times in one minute."

5. PACING & READER ENGAGEMENT
   Short sentences = fast. Long sentences = slow.
   Action scenes: short sharp sentences.
   Quiet moments: longer, breathing sentences.
   Every chapter must have one moment that makes the reader lean forward.

6. EMOTIONAL CONNECTION
   Make the reader FEEL. Not just understand — feel.
   Write one moment per chapter that could make a reader:
   • hold their breath
   • smile unexpectedly
   • feel their chest tighten
   The reader should not want to put the book down.

7. DESCRIPTIVE WRITING & WORLD-BUILDING
   Use all five senses — not just sight.
   What does the place smell like? Sound like? Feel like underfoot?
   Three specific details are worth more than three paragraphs of description.
   Never describe anything the character would not notice.

8. ORIGINALITY & CREATIVITY
   FORBIDDEN: "heart pounded", "blood ran cold", "time stood still",
   "deafening silence", "butterflies in stomach", "needle in a haystack".
   Replace every cliché with one specific, true image.
   Avoid predictable outcomes. Surprise the reader once per chapter.

9. LANGUAGE, GRAMMAR & SENTENCE STRUCTURE
   Mix sentence lengths. Never three long sentences in a row.
   Every word must earn its place. Cut every word that does not add meaning.
   Prefer the specific word over the general word.
   Bad: "a vehicle" Good: "a dented red pickup"

10. EDITING STANDARD — WHAT GREAT WRITERS KNOW TO REMOVE
    A good writer writes interesting stories.
    A great writer makes readers FEEL something.
    A good writer creates characters.
    A great writer makes readers REMEMBER them.
    Write at this level. Every chapter. No exceptions.
════════════════════════════════════════════════════════
`.trim();

/** Inject into any prompt. */
export function withWriterBrief(prompt: string): string {
  return `${prompt}\n\n${WRITER_BRIEF}`;
}
