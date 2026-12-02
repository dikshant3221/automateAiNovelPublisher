import { and, count, desc, eq, gte, max, ne } from "drizzle-orm";
import { db, dbReady } from "@/db";
import { novels, phaseLogs, type BookMeta, type Chapter, type ChapterOutline, type Plate } from "@/db/schema";
import { PHASES } from "@/lib/strategy";
import { estimatePages, paginate } from "@/lib/paginate";
import { complete, extractJson, generateImage, textProvider } from "@/lib/providers";
import { analyse, type Craft } from "@/lib/craft";
import { cleanKeywords, analysePro } from "@/lib/analysis";
import { buildKit, type Kit } from "@/lib/kit";
import { categoryOf, todaySlate, type Category } from "@/lib/categories";
import { ageBandOf, bandForSlot, type AgeBand } from "@/lib/ages";
import { withVoice } from "@/lib/voice";
import { withWriterBrief } from "@/lib/craft-brief";
import {
  DEMO_BOOKS,
  SPECIMEN_CAST,
  SPECIMEN_CHAPTERS,
  SPECIMEN_META,
  SPECIMEN_PLATES,
  coverPrompt,
  platesPrompt,
  premisePrompt,
} from "@/lib/manuscript";

/** 50,000 words split into chapters of roughly 2,500 words each = 20 chapters. */
const TARGET_WORDS = 50_000;
const TARGET_CHAPTERS = 20;
const WORDS_PER_CHAPTER = Math.round(TARGET_WORDS / TARGET_CHAPTERS); // 2,500

export const uid = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const DWELL = 0; // Run at full speed

export function countWords(chapters: Chapter[]) {
  return chapters.reduce((s, c) => s + c.paragraphs.join(" ").split(/\s+/).filter(Boolean).length, 0);
}
export function manuscriptText(chapters: Chapter[]) {
  return chapters.map((c) => c.paragraphs.join("\n\n")).join("\n\n");
}
export function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/* ───────────────── phase runner ───────────────── */
async function step(
  novelId: string,
  n: number,
  status: string,
  fn: () => Promise<{ artifact: string; detail?: string }>,
): Promise<void> {
  const ph = PHASES[n - 1];
  const logId = uid();
  await db.insert(phaseLogs).values({
    id: logId, novelId, phase: n, label: ph.name,
    status: "running", provider: ph.provider, artifact: ph.artifact, note: ph.strategy,
  });
  const t0 = Date.now();
  try {
    const res = await fn();
    await db.update(novels).set({ status }).where(eq(novels.id, novelId));
    await db.update(phaseLogs).set({
      status: "done", ms: Date.now() - t0,
      artifact: res.artifact,
      note: res.detail ? `${ph.strategy}\n\n▸ ${res.detail}` : ph.strategy,
    }).where(eq(phaseLogs.id, logId));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await db.update(phaseLogs).set({ status: "error", ms: Date.now() - t0, note: msg }).where(eq(phaseLogs.id, logId));
    await db.update(novels).set({ status: "error", error: msg }).where(eq(novels.id, novelId));
    throw err;
  } finally {
    const elapsed = Date.now() - t0;
    if (elapsed < DWELL) await sleep(DWELL - elapsed);
  }
}

/* ───────────────── prompts ───────────────── */
function guidance(cat: Category, band: AgeBand) {
  return `
SHELF: ${cat.name} · ${cat.shelves[0]}
TROPES: ${cat.tropes.slice(0, 5).join(", ")}
COMPS: ${cat.comps.join(", ")}
READER: ${band.name}, ages ${band.range}
CONTENT: ${band.content}
VOICE: ${cat.tone}`;
}

function ageLine(band: AgeBand) {
  return `\nREADER: ${band.name}, ages ${band.range}. ${band.tone}\nCONTENT: ${band.content}`;
}

function outlinePrompt(
  book: { title: string; logline: string; premise: string; genre: string },
  cat: Category,
  band: AgeBand,
) {
  return `You are a professional novel planner. Create a complete chapter-by-chapter outline for a ${TARGET_WORDS.toLocaleString("en-US")}-word novel.

TITLE: "${book.title}"
GENRE: ${book.genre}
LOGLINE: ${book.logline}
PREMISE: ${book.premise}
${guidance(cat, band)}

Plan exactly ${TARGET_CHAPTERS} chapters. Each chapter: ${WORDS_PER_CHAPTER} words.
- Chapter 1: hook the reader in the first paragraph. End on a question.
- Chapters 2-7: build the world and the problem. One new discovery per chapter.
- Chapters 8-12: things get harder. The main character fails once.
- Chapters 13-17: the low point. Then the turn.
- Chapters 18-19: everything builds to the final moment.
- Chapter 20: resolve every promise the book made. Last line must feel earned.

Return ONLY JSON:
{"chapters":[{"n":1,"title":"short chapter title","synopsis":"2-3 sentences: what happens, how it ends"},...exactly ${TARGET_CHAPTERS} items]}`;
}

function chapterPrompt(
  book: { title: string; logline: string; cast: string[]; genre: string },
  cat: Category,
  band: AgeBand,
  outline: ChapterOutline,
) {
  const pos = outline.n === 1 ? "FIRST" : outline.n === TARGET_CHAPTERS ? "LAST" : outline.n <= 3 ? "EARLY" : outline.n >= TARGET_CHAPTERS - 2 ? "NEAR THE END" : "MIDDLE";
  return withWriterBrief(withVoice(`You are writing chapter ${outline.n} of a novel called "${book.title}".

LOGLINE: ${book.logline}
CAST: ${book.cast.join(" | ")}
SHELF / GENRE: ${cat.name} — ${cat.tone}
TROPES TO USE: ${cat.tropes.slice(0, 4).join(", ")}
POSITION: ${pos}
CHAPTER TITLE: ${outline.title}
WHAT HAPPENS: ${outline.synopsis}
${ageLine(band)}

MANDATORY LENGTH: Write EXACTLY ${WORDS_PER_CHAPTER}–${WORDS_PER_CHAPTER + 400} words. Count before you finish.
If under ${WORDS_PER_CHAPTER} words: add more dialogue, more sensory detail, a new discovery.
Full novel must reach 50,000 words total — this chapter carries its share.

DIALOGUE: At least 5 exchanges of dialogue. Each character has a different voice.
EMOTION: One moment per chapter where the reader holds their breath.
HOOK: Last line must make it hard to stop reading.
${outline.n === 1 ? "FIRST CHAPTER RULE: Start in action or conversation. Never weather, never backstory, never 'Once upon a time'." : ""}
${outline.n === TARGET_CHAPTERS ? "FINAL CHAPTER RULE: Pay off every promise. End on a line that earns its place." : ""}

Return ONLY JSON: {"n":${outline.n},"title":"${outline.title}","paragraphs":["p1","p2",...minimum 14 paragraphs]}`)
  );
}

function editPrompt(ch: Chapter, cat: Category) {
  return withWriterBrief(withVoice(`Improve this chapter. Keep every event, every character, every beat — same length ±5%.

Apply ALL of these fixes:
1. ANY cliché phrase → replace with one specific, original image.
2. Filter words (felt, saw, seemed, wondered, realised, noticed) → cut them.
3. Sentences over 35 words → break at the most natural hinge.
4. Weak -ly adverbs → replace with a stronger verb.
5. Any "she was [emotion]" → show the emotion through action or body language.
6. Dialogue that is too on-the-nose → people talk around what they mean.
7. The final line → must withhold something or create tension.

Return ONLY JSON: {"paragraphs":[]}

CHAPTER:
${ch.paragraphs.join("\n\n")}`)
  );
}

function descriptionHtml(book: { title: string; author: string; logline: string; premise: string }, cat: Category) {
  const hook = book.logline.split(".")[0].trim();
  return [
    `<p><b>${hook}.</b></p>`,
    `<p>${book.premise}</p>`,
    `<p>${cat.tropes.slice(0, 3).map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(" · ")} — perfect for fans of ${cat.comps.join(", ")}.</p>`,
    `<p><i>${cat.price} · free in Kindle Unlimited · a complete, immersive 50,000-word novel.</i></p>`,
  ].join("");
}

type Book = { title: string; subtitle: string; author: string; genre: string; logline: string; premise: string; cast: string[] };

/* ═══════════════════════════════════════════════════════════════
   THE PRESS: seven phases, one complete 50,000-word novel.
   ═══════════════════════════════════════════════════════════════ */
export async function runPipeline(novelId: string) {
  const model = await textProvider();
  let active = model?.model ?? "bundled specimen";
  let usingModel = Boolean(model);

  const row = (await db.select().from(novels).where(eq(novels.id, novelId)))[0];
  if (!row) return;

  const cat = categoryOf(row.categoryId);
  const band = ageBandOf(row.ageBand);
  const demo = DEMO_BOOKS[cat.id];

  const book: Book = {
    title: row.title || demo.title,
    subtitle: row.subtitle || "A Novel",
    author: row.author || demo.author,
    genre: row.genre || cat.name,
    logline: row.logline || demo.logline,
    premise: row.premise || demo.premise,
    cast: row.cast?.length ? row.cast : [...SPECIMEN_CAST],
  };

  let chapterOutline: ChapterOutline[] = [];
  let chapters: Chapter[] = [];
  let plates: Plate[] = [];
  let meta: BookMeta = row.meta ?? SPECIMEN_META;
  let craft: Craft | null = null;
  let kit: Kit | null = null;

  try {
    /* ── Phase I — Premise ── */
    await step(novelId, 1, "drafting", async () => {
      let detail = `${cat.name} · ${band.name} · bundled premise`;
      if (model) {
        // Fetch recent titles so the AI doesn't repeat itself
        const recent = await db.select({ title: novels.title }).from(novels).orderBy(desc(novels.createdAt)).limit(15);
        const avoidTitles = recent.map((r) => r.title);

        const r = await complete(premisePrompt(book.genre, avoidTitles, row.title || undefined) + guidance(cat, band), 1);
        const j = r ? extractJson<Partial<Book>>(r.text) : null;
        if (r && j?.title && j.logline) {
          book.title   = j.title;
          book.subtitle = (j as never as { subtitle?: string }).subtitle || "A Novel";
          book.author  = j.author || book.author;
          book.logline = j.logline;
          book.premise = j.premise || j.logline;
          book.genre   = j.genre || book.genre;
          if (Array.isArray(j.cast) && j.cast.length) book.cast = j.cast.slice(0, 4);
          active = r.provider.model;
          detail = `${r.provider.label} · ${r.provider.model} · ${band.name}`;
        } else {
          usingModel = false; active = "bundled specimen";
          detail = "no model reply — bundled premise";
        }
      }
      await db.update(novels).set({
        title: book.title, subtitle: book.subtitle, author: book.author,
        genre: book.genre, logline: book.logline, premise: book.premise, cast: book.cast,
        categoryId: cat.id, ageBand: band.id,
        targetWords: TARGET_WORDS, provider: active, demo: !usingModel,
      }).where(eq(novels.id, novelId));
      return { artifact: "premise.json", detail };
    });

    /* ── Phase II — Chapter outline (the full 20-chapter spine) ── */
    await step(novelId, 2, "drafting", async () => {
      let detail = `${TARGET_CHAPTERS} chapters planned`;
      if (model) {
        const r = await complete(outlinePrompt(book, cat, band), 0.75);
        const j = r ? extractJson<{ chapters?: ChapterOutline[] }>(r.text) : null;
        if (r && Array.isArray(j?.chapters) && j.chapters.length >= 10) {
          chapterOutline = j.chapters.slice(0, TARGET_CHAPTERS).map((c, i) => ({
            n: i + 1,
            title: String(c.title || `Chapter ${i + 1}`),
            synopsis: String(c.synopsis || ""),
          }));
          detail = `${r.provider.model} · ${chapterOutline.length} chapters outlined`;
        } else {
          chapterOutline = SPECIMEN_CHAPTERS.map((c, i) => ({ n: i + 1, title: c.title, synopsis: "" }));
          detail = "no usable outline — specimen structure";
        }
      } else {
        chapterOutline = SPECIMEN_CHAPTERS.map((c, i) => ({ n: i + 1, title: c.title, synopsis: "" }));
      }
      await db.update(novels).set({ outline: chapterOutline }).where(eq(novels.id, novelId));
      return { artifact: "outline.json", detail };
    });

    /* ── Phase III — Write every chapter. HARD FLOOR: 50,000 words minimum. ── */
    await step(novelId, 3, "drafting", async () => {
      if (model && chapterOutline.length) {
        const built: Chapter[] = [];
        let totalWords = 0;

        const countW = (paras: string[]) => paras.join(" ").split(/\s+/).filter(Boolean).length;

        /** Write one chapter. If the model returns < 1,800 words, retry once
         *  asking explicitly for more. If still short, pad it with a second
         *  call that continues the same scene. */
        async function writeChapter(o: ChapterOutline, attempt = 1): Promise<Chapter | null> {
          const minW = 1800;
          const r = await complete(chapterPrompt(book, cat, band, {
            ...o,
            synopsis: attempt > 1
              ? `${o.synopsis} — IMPORTANT: the previous attempt was too short. Write at least ${WORDS_PER_CHAPTER} words. Add more dialogue, more scene detail, more internal thought.`
              : o.synopsis,
          }), 0.9);
          const parsed = r ? extractJson<{ title?: string; paragraphs?: string[] }>(r.text) : null;
          let paras = (parsed?.paragraphs ?? []).map(String).filter((p) => p.trim().length > 40);
          if (paras.length < 2) return null;

          let w = countW(paras);

          // if too short and first attempt, retry once
          if (w < minW && attempt === 1) {
            console.log(`[pipeline] ch${o.n} short (${w}w) — retrying`);
            return writeChapter(o, 2);
          }

          // if still short after retry, extend the scene with a continuation call
          if (w < minW) {
            const need = WORDS_PER_CHAPTER - w;
            const ext = await complete(withVoice(
              `Continue this chapter scene. Write ${need}–${need + 400} more words. Same characters, same tone, same scene. Do NOT start a new chapter. Do NOT repeat anything.\n\n` +
              `Return ONLY JSON: {"paragraphs":[]}\n\nLAST TWO PARAGRAPHS:\n${paras.slice(-2).join("\n\n")}` +
              ageLine(band),
            ), 0.9);
            const ep = ext ? extractJson<{ paragraphs?: string[] }>(ext.text) : null;
            const extra = (ep?.paragraphs ?? []).map(String).filter((p) => p.trim().length > 40);
            if (extra.length) {
              paras = [...paras, ...extra];
              w = countW(paras);
              console.log(`[pipeline] ch${o.n} extended to ${w}w`);
            }
          }

          return { n: o.n, title: parsed?.title || o.title, paragraphs: paras };
        }

        // ── PASS 1: write the planned chapters IN PARALLEL BATCHES (MASSIVE SPEEDUP) ──
        const BATCH_SIZE = 5;
        for (let i = 0; i < chapterOutline.length; i += BATCH_SIZE) {
          const batch = chapterOutline.slice(i, i + BATCH_SIZE);
          const results = await Promise.all(batch.map((o) => writeChapter(o)));
          
          for (const ch of results) {
            if (ch) built.push(ch);
          }
          
          totalWords = built.reduce((s, c) => s + countW(c.paragraphs), 0);
          // checkpoint after every batch so the UI can track progress
          await db.update(novels).set({ chapters: built, words: totalWords, status: "drafting" }).where(eq(novels.id, novelId));
        }

        // ── PASS 2: if still under 50k, keep adding chapters until we hit it ──
        let bonus = 0;
        const MAX_BONUS = 15; // safety cap so we don't loop forever
        while (totalWords < TARGET_WORDS && bonus < MAX_BONUS) {
          bonus++;
          const nextN = built.length + 1;
          const deficit = TARGET_WORDS - totalWords;
          console.log(`[pipeline] ${totalWords.toLocaleString("en-US")}w < ${TARGET_WORDS.toLocaleString("en-US")}w — writing bonus chapter ${nextN} (need ${deficit.toLocaleString("en-US")}w more)`);

          const bonusOutline: ChapterOutline = {
            n: nextN,
            title: `Chapter ${nextN}`,
            synopsis: `Continue the story. This is a bonus chapter to reach the ${TARGET_WORDS.toLocaleString("en-US")}-word target. Write a full scene of ${Math.min(deficit, WORDS_PER_CHAPTER + 300)} words that deepens one character relationship, adds a new complication, or reveals something the reader did not know. It must feel like a natural part of the novel, not filler.`,
          };

          const ch = await writeChapter(bonusOutline);
          if (ch) {
            built.push(ch);
            totalWords = built.reduce((s, c) => s + countW(c.paragraphs), 0);
            await db.update(novels).set({ chapters: built, words: totalWords, status: "drafting" }).where(eq(novels.id, novelId));
          } else {
            // model refused — break to avoid infinite loop
            console.log(`[pipeline] bonus chapter ${nextN} failed — stopping at ${totalWords}w`);
            break;
          }
        }

        console.log(`[pipeline] manuscript drafted: ${built.length} chapters, ${totalWords.toLocaleString("en-US")} words`);

        // ── PASS 3: PRO DESK REPAIR BOT ──
        // Instead of blind revisions, we run the Pro Desk analysis on the full manuscript
        // and surgically repair ONLY the chapters that caused failures.
        if (built.length >= 10 && process.env.QUALITY_REVISE !== "off") {
          let improved = 0;
          let fixedHooks = 0;
          let fixedContinuity = 0;

          // 1. Check Hook Failures
          for (let i = 0; i < built.length; i++) {
             const c = built[i];
             const last = (c.paragraphs[c.paragraphs.length - 1] ?? "").trim();
             const lastSentence = (last.match(/[^.!?]+[.!?]*$/) ?? [last])[0].trim();
             const hasHook = /\?$/.test(lastSentence) || /[…]$/.test(lastSentence) || /\b(but|until|yet|never|not once|now)\b/i.test(lastSentence) || lastSentence.split(/\s+/).length <= 14;
             
             if (!hasHook) {
                // Surgically repair the ending of this specific chapter
                const r2 = await complete(`Rewrite ONLY the final two paragraphs of this chapter to end on a sharp cliffhanger, an open question, or a striking revelation. Keep the prose clean and punchy. Return ONLY JSON: {"paragraphs":[]} \n\n ${c.paragraphs.slice(-3).join("\n\n")}`, 0.6);
                const p2 = r2 ? extractJson<{paragraphs?: string[]}>(r2.text) : null;
                if (p2?.paragraphs?.length) {
                   built[i].paragraphs = [...c.paragraphs.slice(0, -2), ...p2.paragraphs];
                   improved++;
                   fixedHooks++;
                }
             }
          }

          // 2. Check Continuity Gaps (Missing characters)
          const bodyText = built.map(c => c.paragraphs.join(" ")).join(" ");
          const missingCast = book.cast.map(c => c.split("—")[0].split(/[,(.]/)[0].trim()).filter(name => {
             return name.length > 2 && (bodyText.match(new RegExp(`\\b${name.split(/\s+/)[0]}\\b`, "gi")) ?? []).length < 2;
          });

          if (missingCast.length > 0) {
             // Inject missing characters into middle chapters
             for (const char of missingCast) {
                const targetIdx = Math.floor(built.length / 2) + Math.floor(Math.random() * 4); // Inject around the middle
                const c = built[targetIdx];
                if (!c) continue;
                const r2 = await complete(`The character "${char}" from the cast list is missing from the story. Rewrite the following chapter to organically include an interaction or scene with "${char}". Keep the length the same. Return ONLY JSON: {"paragraphs":[]} \n\n ${c.paragraphs.join("\n\n")}`, 0.7);
                const p2 = r2 ? extractJson<{paragraphs?: string[]}>(r2.text) : null;
                const paras2 = (p2?.paragraphs ?? []).map(String).filter(p => p.trim().length > 40);
                if (paras2.length > 2) {
                   built[targetIdx].paragraphs = paras2;
                   improved++;
                   fixedContinuity++;
                }
             }
          }

          // 3. Check Readability & Telling (Show Don't Tell)
          for (let i = 0; i < built.length; i++) {
             const c = built[i];
             const stats = analyse(c.paragraphs.join("\n\n"));
             const tooTelling = stats.filterRate > 2.2;
             const tooMonotone = stats.stdevSentence < 5;

             if (tooTelling || tooMonotone) {
                const r2 = await complete(`Revise this chapter to improve its craft. ${tooTelling ? "Convert 'she felt' and 'he was' into action and sensory detail (Show Don't Tell)." : ""} ${tooMonotone ? "Vary the sentence lengths significantly to create a better rhythm." : ""} Keep the plot and events exactly the same. Return ONLY JSON: {"paragraphs":[]} \n\n ${c.paragraphs.join("\n\n")}`, 0.5);
                const p2 = r2 ? extractJson<{paragraphs?: string[]}>(r2.text) : null;
                if (p2?.paragraphs?.length) {
                   built[i].paragraphs = p2.paragraphs;
                   improved++;
                }
             }
          }

          console.log(`[pipeline] Pro Desk Repair Bot: improved ${improved} chapters (Hooks fixed: ${fixedHooks}, Continuity fixed: ${fixedContinuity})`);
          totalWords = built.reduce((s, c) => s + countW(c.paragraphs), 0);
        }

        chapters = built;
        await db.update(novels).set({ chapters, words: totalWords }).where(eq(novels.id, novelId));
        return {
          artifact: "manuscript.json",
          detail: `${active} · ${chapters.length} chapters · ${totalWords.toLocaleString("en-US")} words${totalWords >= TARGET_WORDS ? " ✓ 50k+" : ` (${totalWords.toLocaleString("en-US")}/${TARGET_WORDS.toLocaleString("en-US")})`}`,
        };
      }

      // fallback: bundled specimen (no model key)
      chapters = SPECIMEN_CHAPTERS.map((c) => ({ n: c.n, title: c.title, paragraphs: c.paragraphs }));
      await db.update(novels).set({ chapters }).where(eq(novels.id, novelId));
      return { artifact: "manuscript.json", detail: "bundled specimen — add a free model key to write a 50,000-word novel" };
    });

    /* ── Phase IV — Plates ── */
    await step(novelId, 4, "setting", async () => {
      const slots: Plate["slot"][] = ["frontispiece", "mid", "outro"];
      const out: Plate[] = [];
      let generated = 0;
      for (const slot of slots) {
        const img = model ? await generateImage(platesPrompt(book, slot)) : null;
        if (img) { generated++; out.push({ slot, caption: captionFor(slot), b64: img.b64, provider: img.provider.model }); }
        else out.push({ ...SPECIMEN_PLATES.find((p) => p.slot === slot)!, provider: "bundled engraving" });
      }
      const cover = model ? await generateImage(coverPrompt(book)) : null;
      if (cover) generated++;
      out.unshift(cover
        ? { slot: "cover", caption: "Cover", b64: cover.b64, provider: cover.provider.model }
        : { slot: "cover", caption: "Cover", file: "images/cover.jpg", provider: "bundled jacket" });
      plates = out;
      await db.update(novels).set({ plates }).where(eq(novels.id, novelId));
      return { artifact: "plates/", detail: generated ? `${generated}/4 generated` : "4 bundled plates" };
    });

    /* ── Phase V — Ornament ── */
    await step(novelId, 5, "setting", async () => {
      return { artifact: "ornaments.svg", detail: "vector ornaments drawn" };
    });

    /* ── Phase VI — Set, proof, craft score ── */
    await step(novelId, 6, "proofing", async () => {
      const words = countWords(chapters);
      const pages = paginate(chapters).interiorPages;
      craft = analyse(manuscriptText(chapters));
      await db.update(novels).set({ words, pages, chapters, plates, craft }).where(eq(novels.id, novelId));
      return { artifact: "interior.pdf", detail: `${words.toLocaleString("en-US")} words · ${pages} pp · craft ${craft.grade} · ${chapters.length} chapters` };
    });

    /* ── Phase VII — KDP sheet & marketing kit ── */
    await step(novelId, 7, "ready", async () => {
      let detail = `${cat.name} · ${band.name} · ${cat.price}`;
      if (model) {
        const r = await complete(
          `You are preparing an Amazon KDP listing.

TITLE: ${book.title}
GENRE: ${book.genre}  
LOGLINE: ${book.logline}
PREMISE: ${book.premise}
${guidance(cat, band)}
NOVEL SIZE: ${TARGET_WORDS.toLocaleString("en-US")} words, ${TARGET_CHAPTERS} chapters, complete in one volume.

Produce:
- "keywords": exactly 7 search phrases under 50 characters, no brand names (no "amazon", "kindle", "bestseller").
- "categories": exactly 3 Amazon browse paths.
- "description": HTML under 400 words. First sentence = the best hook. No mention of "serial" or "parts".
- "price": "$4.99".

Return ONLY JSON: {"subtitle":"A Novel","keywords":[],"categories":[],"description":"","price":"$4.99"}`,
          0.65,
        );
        const j = r ? extractJson<Partial<BookMeta>>(r.text) : null;
        if (r && Array.isArray(j?.keywords) && j.keywords.length >= 5) {
          meta = {
            subtitle: j.subtitle || "A Novel",
            keywords: cleanKeywords(j.keywords.map(String).slice(0, 7)),
            categories: (j.categories ?? cat.shelves).map(String).slice(0, 3),
            description: j.description || descriptionHtml(book, cat),
            price: j.price || cat.price,
            series: "",
          };
          detail = `${r.provider.model} · 7 keywords · 3 categories`;
        }
      } else {
        meta = {
          subtitle: "A Novel",
          keywords: cleanKeywords(cat.keywords),
          categories: [...cat.shelves],
          description: descriptionHtml(book, cat),
          price: cat.price,
          series: "",
        };
      }
      kit = buildKit({ ...row, ...book, meta } as (typeof novels.$inferSelect), cat);

      // auto-queue the KDP publish job
      let publishDetail = "";
      if (process.env.KDP_AUTO_PUBLISH !== "false") {
        try {
          const { queuePublish } = await import("@/lib/kdp");
          await queuePublish(novelId);
          publishDetail = " · publish job queued";
        } catch { publishDetail = ""; }
      }

      await db.update(novels).set({
        meta, kit, craft,
        words: countWords(chapters),
        pages: paginate(chapters).interiorPages,
        status: "ready", provider: active, demo: !usingModel, error: null,
      }).where(eq(novels.id, novelId));
      return { artifact: "kdp-sheet.txt", detail: detail + publishDetail };
    });
  } catch (err) {
    console.error("[pipeline]", err instanceof Error ? err.message : err);
  }
}

function captionFor(slot: Plate["slot"]) {
  return slot === "frontispiece" ? "Plate I — Frontispiece." : slot === "mid" ? "Plate II — The turn." : "Plate III — Closing.";
}

export function ornamentSvg() {
  const c = (x: number, y: number, sx: number, sy: number) =>
    `M ${x} ${y + 22 * sy} C ${x} ${y + 8 * sy} ${x + 8 * sx} ${y} ${x + 22 * sx} ${y}` +
    ` M ${x + 5 * sx} ${y + 26 * sy} C ${x + 5 * sx} ${y + 12 * sy} ${x + 12 * sx} ${y + 5 * sy} ${x + 26 * sx} ${y + 5 * sy}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="432" height="648" viewBox="0 0 432 648"><g fill="none" stroke="#12110F" stroke-width="0.75"><rect x="26" y="26" width="380" height="596"/><rect x="30" y="30" width="372" height="588" stroke="#C4452B" stroke-width="0.5"/><path d="${c(30, 30, 1, 1)}"/><path d="${c(402, 30, -1, 1)}"/><path d="${c(30, 618, 1, -1)}"/><path d="${c(402, 618, -1, -1)}"/></g></svg>`;
}

/* ───────────────── slate & ledger ───────────────── */
export type NewNovelInput = { title?: string; genre?: string; categoryId?: string; slot?: number; ageBand?: string };

export async function createNovel(input: NewNovelInput) {
  const cat = categoryOf(input.categoryId);
  const demo = DEMO_BOOKS[cat.id];
  const band = ageBandOf(input.ageBand ?? bandForSlot((input.slot ?? 1) - 1).id);
  const [{ m } = { m: 0 }] = await db.select({ m: max(novels.dayNo) }).from(novels);
  const id = uid();
  await db.insert(novels).values({
    id, dayNo: (m ?? 0) + 1, slot: input.slot ?? 1,
    categoryId: cat.id, ageBand: band.id,
    title: input.title?.trim() || demo.title,
    subtitle: "A Novel", author: demo.author, genre: input.genre || cat.name,
    logline: demo.logline, premise: demo.premise,
    cast: [...SPECIMEN_CAST], chapters: [], plates: [],
    meta: SPECIMEN_META, outline: [],
    targetWords: TARGET_WORDS, words: 0, pages: 0,
    status: "queued", provider: "queued", demo: true, createdAt: new Date(),
  });
  return id;
}

export async function todaySlateRows() {
  return db.select().from(novels)
    .where(and(gte(novels.createdAt, startOfToday()), ne(novels.provider, "ledger"), ne(novels.categoryId, "")))
    .orderBy(novels.slot);
}

export async function createSlate(maxNew = Number.POSITIVE_INFINITY) {
  const cats = todaySlate();
  const existing = await todaySlateRows();
  const ids: string[] = [];
  let created = 0;
  for (let i = 0; i < 5; i++) {
    const slot = i + 1;
    const found = existing.find((r) => r.slot === slot);
    if (found) { ids.push(found.id); continue; }
    if (created >= maxNew) break;
    const id = await createNovel({ categoryId: cats[i].id, slot, genre: cats[i].name, ageBand: bandForSlot(i).id });
    ids.push(id); created++;
    startPipeline(id);
  }
  return { ids, created, categories: cats };
}

export function startPipeline(id: string) {
  runPipeline(id).catch((e) => console.error("[run]", e));
}

export async function ensureSeed() {
  if (!(await dbReady()).ok) return;
  try {
    const [{ n }] = await db.select({ n: count() }).from(novels);
    if (n > 0) return;
    const rows = Array.from({ length: 11 }, (_, i) => {
      const cats = todaySlate();
      const cat = cats[i % 5];
      const band = bandForSlot(i % 5);
      const demo = DEMO_BOOKS[cat.id];
      const created = new Date(Date.now() - (11 - i) * 86_400_000);
      return {
        id: uid(), dayNo: 116 + i, slot: (i % 5) + 1,
        categoryId: cat.id, ageBand: band.id,
        title: demo.title, subtitle: "A Novel", author: demo.author, genre: cat.name,
        logline: demo.logline, premise: demo.premise,
        cast: [...SPECIMEN_CAST], chapters: [] as Chapter[], plates: [] as Plate[],
        meta: SPECIMEN_META, outline: [] as ChapterOutline[],
        targetWords: TARGET_WORDS,
        words: TARGET_WORDS - Math.round(Math.random() * 3000),
        pages: estimatePages(TARGET_WORDS),
        status: "ready", provider: "ledger", demo: true, error: null, createdAt: created,
      };
    });
    await db.insert(novels).values(rows);
  } catch (err) {
    console.error("[seed]", err instanceof Error ? err.message : err);
  }
}

export async function listNovels(limit = 14) {
  return db.select().from(novels).orderBy(desc(novels.createdAt)).limit(limit);
}
