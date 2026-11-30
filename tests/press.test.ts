import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { unzipSync } from "fflate";

/* ─────────── fixtures ─────────── */
import { SPECIMEN_CHAPTERS, SPECIMEN_META, SPECIMEN_PLATES } from "@/lib/manuscript";
import type { Chapter, Plate } from "@/db/schema";

const chapters: Chapter[] = SPECIMEN_CHAPTERS;
const plates: Plate[] = [...SPECIMEN_PLATES];

const novel = {
  id: "test-book",
  dayNo: 127,
  slot: 1,
  categoryId: "romantasy",
  ageBand: "adult",
  title: "The Cartographer of Small Hours",
  subtitle: "A Novel",
  author: "R. L. Marchetti",
  genre: "Literary Fiction",
  logline: "A surveyor redraws a drowning town's shoreline and finds its shuttered post office has kept every letter the sea made undeliverable.",
  premise: "Aldeburgh Reach is losing the sea at forty metres a winter and the Ordnance has nine years of maps left to sell.",
  cast: ["Ismar Vell — junior surveyor", "Aisling Roche — sub-postmistress"],
  chapters,
  plates,
  meta: SPECIMEN_META,
  serial: { targetWords: 90000, minutesPerDay: 12, partsTotal: 30, partDone: 1, chapterStart: 8, arcs: [] },
  craft: null,
  kit: null,
  targetWords: 90000,
  words: 1664,
  pages: 25,
  status: "ready",
  provider: "test",
  demo: true,
  error: null,
  createdAt: new Date("2026-01-05T00:00:00Z"),
} as unknown as Parameters<typeof import("@/lib/pdf").renderProof>[0];

/* ─────────── 1 · pagination is the source of truth ─────────── */
describe("paginate", () => {
  it("derives interior pages from the sheets it actually produced", async () => {
    const { paginate } = await import("@/lib/paginate");
    const out = paginate(chapters);
    expect(out.bodyPages).toBeGreaterThan(chapters.length);
    expect(out.interiorPages).toBe(6 + out.bodyPages + 1);
    expect(out.sheets.filter((s) => s.kind === "open")).toHaveLength(chapters.length);
  });

  it("numbers every folio without a gap or a repeat", async () => {
    const { paginate } = await import("@/lib/paginate");
    // plates carry folios too — the sequence must be contiguous across all sheets
    const sheets = paginate(chapters).sheets as { folio: number }[];
    const folios = sheets.map((s) => s.folio);
    expect(folios).toEqual(folios.map((_, i) => i + 1));
  });

  it("never emits an empty page", async () => {
    const { paginate } = await import("@/lib/paginate");
    for (const s of paginate(chapters).sheets) {
      if (s.kind === "open" || s.kind === "cont") expect(s.paras.length).toBeGreaterThan(0);
    }
  });

  it("keeps the word-to-page ratio inside the print measure", async () => {
    const { paginate } = await import("@/lib/paginate");
    const words = chapters.reduce((a, c) => a + c.paragraphs.join(" ").split(/\s+/).length, 0);
    const pages = paginate(chapters).interiorPages;
    // never overfull; part one of a serial is legitimately sparse
    expect(words / pages).toBeLessThan(320);
    expect(words / pages).toBeGreaterThan(40);
    expect(pages).toBeGreaterThan(6);
  });
});

/* ─────────── 2 · craft metrics are computed, not asserted ─────────── */
describe("craft analysis", () => {
  it("returns six signals and a grade from real text", async () => {
    const { analyse } = await import("@/lib/craft");
    const c = analyse(chapters.map((x) => x.paragraphs.join(" ")).join(" "));
    expect(c.words).toBeGreaterThan(1200);
    expect(c.signals).toHaveLength(6);
    expect(["A", "B", "C"]).toContain(c.grade);
    expect(c.score).toBeGreaterThanOrEqual(0);
    expect(c.stdevSentence).toBeGreaterThan(0);
    expect(c.dialogueShare).toBeGreaterThanOrEqual(0);
  });

  it("flags stock prose as weak and clean prose as good", async () => {
    const { analyse } = await import("@/lib/craft");
    const bad = analyse(
      "He felt the cold sweat run. At the end of the day, she seemed to know that nothing is what it seems. It was a needle in a haystack, and time stood still, and his heart pounded.",
    );
    const good = analyse(
      "The lock gave before the second tug. Salt got into the hinge, then into the bread, then into everything the woman owned. She counted the boats instead of the years. Nineteen went out; nineteen came back, unless the weather took one, and the weather often took one.",
    );
    expect(bad.clicheHits).toBeGreaterThan(0);
    expect(bad.grade).not.toBe("A");
    expect(good.clicheHits).toBe(0);
    expect(good.score).toBeGreaterThanOrEqual(bad.score);
  });
});

/* ─────────── 3 · the thirty-instrument pro desk ─────────── */
describe("pro desk", () => {
  it("runs exactly thirty findings with a bounded score", async () => {
    const { analysePro } = await import("@/lib/analysis");
    const { categoryOf } = await import("@/lib/categories");
    const r = analysePro(novel, categoryOf(novel.categoryId));
    expect(r.findings).toHaveLength(30);
    expect(r.max).toBe(30);
    expect(r.score).toBeLessThanOrEqual(r.max);
    expect(["A", "B", "C"]).toContain(r.grade);
    expect(new Set(r.findings.map((f) => f.id)).size).toBe(30);
  });

  it("enforces KDP listing rules on the shipped metadata", async () => {
    const { analysePro } = await import("@/lib/analysis");
    const { categoryOf } = await import("@/lib/categories");
    const r = analysePro(novel, categoryOf(novel.categoryId));
    const byId = Object.fromEntries(r.findings.map((f) => [f.id, f]));
    expect(byId.keywords.state).toBe("pass");
    expect(byId.categories.state).toBe("pass");
    expect(byId.price.state).toBe("pass");
    expect(byId.blurb.state).toBe("pass");
    expect(byId.interior.state).toBe("pass");
    expect(SPECIMEN_META.keywords).toHaveLength(7);
    for (const k of SPECIMEN_META.keywords) expect(k.length).toBeLessThanOrEqual(50);
  });

  it("catches a deliberately broken listing", async () => {
    const { analysePro } = await import("@/lib/analysis");
    const { categoryOf } = await import("@/lib/categories");
    const broken = {
      ...novel,
      meta: { ...SPECIMEN_META, keywords: ["too long ".repeat(9), "amazon kindle bestseller"], categories: ["bad path"], price: "$19.99" },
    };
    const r = analysePro(broken, categoryOf(novel.categoryId));
    const byId = Object.fromEntries(r.findings.map((f) => [f.id, f]));
    expect(byId.keywords.state).toBe("fail");
    expect(byId.categories.state).toBe("fail");
    expect(byId.price.state).not.toBe("pass");
  });
});

/* ─────────── 4 · virality scoring ─────────── */
describe("virality instruments", () => {
  it("scores titles and hooks inside their bounds", async () => {
    const { scoreTitle, scoreHook } = await import("@/lib/trends");
    const { categoryOf } = await import("@/lib/categories");
    const cat = categoryOf("romantasy");
    const t = scoreTitle("The Vow of Ash and Ivy");
    expect(t.score).toBeGreaterThanOrEqual(0);
    expect(t.score).toBeLessThanOrEqual(t.max);
    const h = scoreHook("A bride given to the enemy court discovers her wedding gift is the only magic his family cannot bind.", cat);
    expect(h.score).toBeGreaterThanOrEqual(0);
    expect(h.band).toMatch(/weak|good|viral/);
  });

  it("penalises a long, clichéd title", async () => {
    const { scoreTitle } = await import("@/lib/trends");
    const weak = scoreTitle("The Story of Everything That Will Change Everything Forever");
    const strong = scoreTitle("Vesper Lane");
    expect(weak.score).toBeLessThanOrEqual(strong.score);
  });

  it("offers ranked local variants with no key configured", async () => {
    const { localTitles, localHooks } = await import("@/lib/trends");
    const { categoryOf } = await import("@/lib/categories");
    const ts = localTitles(novel);
    const hs = localHooks(novel, categoryOf("romantasy"));
    expect(ts.length).toBeGreaterThan(1);
    expect(hs.length).toBeGreaterThan(1);
    expect(new Set(ts.map((x) => x.text)).size).toBe(ts.length);
    for (let i = 1; i < ts.length; i++) expect(ts[i - 1].score).toBeGreaterThanOrEqual(ts[i].score);
  });
});

/* ─────────── 5 · the five shelves and five ages ─────────── */
describe("daily slate", () => {
  it("returns five distinct shelves for any day", async () => {
    const { todaySlate, CATEGORIES } = await import("@/lib/categories");
    for (const d of ["2026-01-01", "2026-06-15", "2026-12-31", "2027-03-09"]) {
      const slate = todaySlate(new Date(d));
      expect(slate).toHaveLength(5);
      expect(new Set(slate.map((c) => c.id)).size).toBe(5);
      for (const c of slate) expect(CATEGORIES.some((x) => x.id === c.id)).toBe(true);
    }
  });

  it("rotates so no two days are identical", async () => {
    const { todaySlate } = await import("@/lib/categories");
    const a = todaySlate(new Date("2026-01-01")).map((c) => c.id).join(",");
    const b = todaySlate(new Date("2026-01-02")).map((c) => c.id).join(",");
    expect(a).not.toBe(b);
  });

  it("covers all five age ranges across five slots", async () => {
    const { AGE_BANDS, bandForSlot, ageBandOf } = await import("@/lib/ages");
    expect(AGE_BANDS).toHaveLength(5);
    const bands = [0, 1, 2, 3, 4].map((i) => bandForSlot(i).id);
    expect(new Set(bands).size).toBe(5);
    expect(bands).toEqual(AGE_BANDS.map((b) => b.id));
    expect(ageBandOf("nope").id).toBe(AGE_BANDS[3].id);
    for (const b of AGE_BANDS) {
      expect(b.range).toMatch(/\d/);
      expect(b.tone.length).toBeGreaterThan(40);
      expect(b.content.length).toBeGreaterThan(20);
      expect(b.shelf.includes(">")).toBe(true);
    }
  });

  it("keeps every shelf at a readable chapter length", async () => {
    const { CATEGORIES, readingPlan } = await import("@/lib/categories");
    for (const c of CATEGORIES) {
      const p = readingPlan(c);
      expect(p.parts).toBe(20);
      expect(p.perDay).toBeGreaterThan(1500); // 2,500 words per chapter
      expect(p.perDay).toBeLessThan(4000);
      expect(p.totalHours).toBeGreaterThan(2);
    }
  });
});

/* ─────────── 6 · plans, quota and the free mode ─────────── */
describe("plans", () => {
  it("gives The Press five imprints a day", async () => {
    const { PLANS, FREE_PLAN } = await import("@/lib/plans");
    expect(PLANS.press.limit).toBe(5);
    expect(PLANS.press.windowDays).toBe(1);
    expect(FREE_PLAN.limit).toBe(5);
    expect(PLANS.proof.limit).toBe(1);
    expect(PLANS.foundry.limit).toBeGreaterThan(5);
  });

  it("computes a rolling window quota", async () => {
    const { quotaOf, PLANS } = await import("@/lib/plans");
    const q = quotaOf(PLANS.press, 3);
    expect(q.allowed).toBe(5);
    expect(q.remaining).toBe(2);
    expect(q.renewsInHrs).toBeGreaterThan(0);
    expect(quotaOf(PLANS.press, 99).remaining).toBe(0);
  });

  it("falls back to the free plan for unknown ids", async () => {
    const { planOf } = await import("@/lib/plans");
    expect(planOf("nonsense").id).toBe("proof");
    expect(planOf(null).id).toBe("proof");
    expect(planOf("foundry").id).toBe("foundry");
  });
});

/* ─────────── 7 · series and read-through ─────────── */
describe("series engine", () => {
  it("derives a series name from the book's own title", async () => {
    const { deriveSeries } = await import("@/lib/series");
    const { categoryOf } = await import("@/lib/categories");
    const s = deriveSeries(novel, categoryOf(novel.categoryId));
    expect(s.name.startsWith("The ")).toBe(true);
    expect(s.name.length).toBeGreaterThan(6);
    expect(s.book).toBe(1);
  });

  it("respects an explicit series override and filters itself out of Also-by", async () => {
    const { deriveSeries, alsoBy } = await import("@/lib/series");
    const { categoryOf } = await import("@/lib/categories");
    const cat = categoryOf("cozy");
    expect(deriveSeries({ ...novel, meta: { ...SPECIMEN_META, series: "The Reach Sequence" } }, cat).name).toBe("The Reach Sequence");
    const list = alsoBy(novel, [
      { title: novel.title, author: novel.author },
      { title: "Nine Hours of Weather", author: "Cora Bellingham" },
      { title: "", author: "" },
    ]);
    expect(list.map((s) => s.title)).toEqual(["Nine Hours of Weather"]);
  });
});

/* ─────────── 8 · EPUB: what KDP's Kindle slot actually accepts ─────────── */
describe("epub package", () => {
  it("is a valid EPUB 3 with an uncompressed leading mimetype", async () => {
    const { buildEpub } = await import("@/lib/epub");
    const bytes = buildEpub(novel, [{ title: "Nine Hours of Weather", author: "Cora Bellingham" }]);
    expect(bytes.byteLength).toBeGreaterThan(20000);

    const zip = unzipSync(bytes);
    const names = Object.keys(zip);
    expect(names[0]).toBe("mimetype");
    expect(new TextDecoder().decode(zip["mimetype"])).toBe("application/epub+zip");

    for (const required of ["META-INF/container.xml", "OEBPS/content.opf", "OEBPS/nav.xhtml", "OEBPS/toc.ncx", "OEBPS/style.css", "OEBPS/ch1.xhtml"]) {
      expect(names).toContain(required);
    }

    const opf = new TextDecoder().decode(zip["OEBPS/content.opf"]);
    expect(opf).toContain(`<dc:title>${novel.title}</dc:title>`);
    expect(opf).toContain('<item id="nav" href="nav.xhtml"');
    expect(opf.match(/<itemref /g)?.length).toBeGreaterThan(chapters.length);
    expect(opf.match(/<dc:subject>/g)?.length).toBe(SPECIMEN_META.keywords.length + 1);

    // every chapter must be well-formed: tags balanced
    const ch = new TextDecoder().decode(zip["OEBPS/ch1.xhtml"]);
    expect(ch.match(/<p[ >]/g)?.length).toBe(ch.match(/<\/p>/g)?.length);
    expect(ch.startsWith("<?xml")).toBe(true);
  });

  it("keeps the title, author and every chapter reachable from the spine", async () => {
    const { buildEpub } = await import("@/lib/epub");
    const zip = unzipSync(buildEpub(novel));
    const opf = new TextDecoder().decode(zip["OEBPS/content.opf"]);
    for (let i = 1; i <= chapters.length; i++) expect(opf).toContain(`href="ch${i}.xhtml"`);
    expect(opf).toContain(`<dc:creator>${novel.author}</dc:creator>`);
  });
});

/* ─────────── 9 · paperback cover wrap geometry ─────────── */
describe("cover wrap", () => {
  it("computes KDP's width from trim, bleed and page count", async () => {
    const { wrapSize } = await import("@/lib/pdf");
    for (const pages of [24, 100, 360, 800]) {
      const w = wrapSize(pages);
      const spine = Math.round((pages * 0.002252 * 72) * 10) / 10;
      expect(w.spine).toBe(Math.max(6, spine));
      expect(w.width).toBeCloseTo(882 + w.spine, 1);
      expect(w.height).toBe(666);
      expect(w.width).toBeGreaterThan(w.height); // a wrap is landscape
    }
    expect(wrapSize(10).spine).toBe(6); // never below a usable minimum
  });
});

/* ─────────── 10 · the assistant works with no key ─────────── */
describe("assistant", () => {
  it("answers from the local knowledge base without any model", async () => {
    const { localAnswer, KB } = await import("@/lib/assistant");
    expect(KB.length).toBeGreaterThanOrEqual(20);
    for (const q of ["does this cost anything", "how do I publish to kindle", "my book is stuck", "what is the doctor"]) {
      const a = localAnswer(q);
      expect(a.entry).not.toBeNull();
      expect(a.reply.length).toBeGreaterThan(60);
    }
  });

  it("degrades honestly on a question it does not know", async () => {
    const { localAnswer } = await import("@/lib/assistant");
    const a = localAnswer("zzz qqq nonsense");
    expect(a.entry).toBeNull();
    expect(a.reply).toContain("do not have a confident answer");
    expect(a.suggestions.length).toBeGreaterThan(0);
  });

  it("never returns an empty answer", async () => {
    const { localAnswer } = await import("@/lib/assistant");
    const { KB } = await import("@/lib/assistant");
    for (const e of KB) {
      const a = localAnswer(e.topics[0]);
      expect(a.reply.length).toBeGreaterThan(40);
    }
  });
});

/* ─────────── 11 · key vault safety ─────────── */
describe("key vault", () => {
  it("masks values and refuses anything off the allow-list", async () => {
    const { KEYABLE, mask } = await import("@/lib/keys");
    expect(KEYABLE).toContain("GEMINI_API_KEY");
    expect(KEYABLE).toContain("DATABASE_URL");
    expect(KEYABLE).not.toContain("EVIL_NAME");
    expect(mask("")).toBe("");
    expect(mask("short")).toBe("••••");
    expect(mask("sk-1234567890abcd")).toMatch(/•{8}abcd$/);
    const { saveKey } = await import("@/lib/keys");
    const r = saveKey("EVIL_NAME", "x");
    expect(r.ok).toBe(false);
    expect(r.error).toContain("allow-list");
  });
});

/* ─────────── 12 · house assets the press depends on ─────────── */
describe("bundled assets", () => {
  it("ships every image the interior and jacket need", () => {
    const pub = path.join(process.cwd(), "public");
    for (const f of ["images/cover.jpg", "images/plate-intro.jpg", "images/plate-mid.jpg", "images/plate-outro.jpg", "images/press.jpg"]) {
      const buf = readFileSync(path.join(pub, f));
      expect(buf.byteLength).toBeGreaterThan(20000);
      expect(buf.subarray(0, 2)).toEqual(Buffer.from([0xff, 0xd8])); // JPEG magic
    }
  });
});
