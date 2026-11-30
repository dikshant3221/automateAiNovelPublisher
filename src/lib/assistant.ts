import { complete, textProvider } from "@/lib/providers";

/**
 * The floor bot. Answers from a local knowledge base so it works with no
 * API key at all; when a free model is configured it writes the answer in
 * natural language using the same knowledge as its source of truth.
 */

export type Entry = { id: string; topics: string[]; answer: string };

export const KB: Entry[] = [
  {
    id: "free",
    topics: ["free", "cost", "pay", "paid", "money", "charge", "api key", "without key", "no key"],
    answer:
      "The app runs with nothing paid at all: no key, no tool, no subscription. Out of the box it sets a complete bundled novel, typesets a print-ready PDF, builds the cover, poster and marketing kit, and queues the Kindle package. Add one of the free model keys only if you want fresh, different books every day.",
  },
  {
    id: "keys",
    topics: ["gemini", "nvidia", "key", "generate", "original", "fresh", "ai", "mistral"],
    answer:
      "Two free providers work as of November 2026 — any one is enough. Google Gemini: aistudio.google.com/apikey → set GEMINI_API_KEY (uses gemini-3.8-flash, free tier). NVIDIA NIM: build.nvidia.com → set NVIDIA_API_KEY (uses nemotron-3-ultra, free tier). Mistral was removed — their free tier ended and they now require a paid billing plan. Put the key in .env next to package.json; the server reads it immediately via the key vault at /setup without a restart.",
  },
  {
    id: "kindle-setup",
    topics: ["kindle", "kdp", "amazon", "publish", "upload", "automatic", "setup", "credentials"],
    answer:
      "One-time Kindle setup, all documented at /setup: (1) `npm i playwright && npx playwright install chromium`, (2) add KDP_EMAIL and KDP_PASSWORD to .env, (3) restart. From then on every finished book is queued, the agent signs in, creates the title, drops interior.pdf and cover.pdf, pastes the blurb, 7 keywords and 3 categories, and stops at the review screen. Set KDP_SUBMIT=true if you want it to press Publish too.",
  },
  {
    id: "held",
    topics: ["held", "stuck", "waiting", "not published", "why", "package mode"],
    answer:
      "A job marked `held` means the agent assembled the full package but had no way to reach Amazon: no credentials in .env, or Playwright not installed. Nothing is wrong. The job log states the exact reason, and the five file links are attached so you can upload by hand while you set it up.",
  },
  {
    id: "2fa",
    topics: ["2fa", "two factor", "captcha", "cookie", "login", "password", "challenge"],
    answer:
      "If your Amazon account has two-factor authentication, password login will stall. Log into kdp.amazon.com in your own browser, copy the session cookie, and put it in .env as KDP_SESSION_COOKIE=… instead of KDP_PASSWORD. The agent then signs in with that cookie and skips the challenge entirely.",
  },
  {
    id: "free-mode",
    topics: ["free mode", "free_mode", "quota", "limit", "upgrade", "unlock", "4 a day", "four a day"],
    answer:
      "Add FREE_MODE=true to .env to lift every limit — four imprints a day, every shelf, no checkout, forever, with no payment. Left unset, Proof is free at one imprint a week and The Press unlocks four a day. FREE_MODE is the switch for running the whole app as your own free tool.",
  },
  {
    id: "slate",
    topics: ["slate", "four", "4 books", "a day", "daily", "category", "categories", "shelf", "shelves", "niche"],
    answer:
      "Run the day's slate and the press charges four slots, one per viral shelf, rotated across eight niches by day-of-year so no two days repeat. Each slot shows target length, price, tropes and status; open any one of them in the studio.",
  },
  {
    id: "serial",
    topics: ["serial", "30", "thirty", "part", "parts", "continue", "length", "long", "advance"],
    answer:
      "Every book is planned as a 30-part serial: part one is composed at once, and Advance every serial sets the next part for every live book. Thirty parts ≈ thirty nights of reading, which is how you get a 90,000–128,000-word novel a reader actually finishes. Parts 2–30 need a model key.",
  },
  {
    id: "pdf",
    topics: ["pdf", "download", "interior", "cover", "file", "print", "epub", "docx"],
    answer:
      "Six downloads sit on every book: `full` (the whole proof), `interior` (the 6×9 black-only print file KDP wants for a paperback), `cover` (2:3 jacket), `sheet` (KDP metadata), `poster` (1200×1800 SVG) and `kit` (hooks, captions, A+ copy, email). Note KDP eBooks take EPUB/DOCX, not PDF — the PDF here is the paperback interior.",
  },
  {
    id: "bundle",
    topics: ["bundle", "zip", "all four", "batch", "export", "manifest"],
    answer: "The day bundle is one zip with everything for all four books: manifest.csv plus interior, cover, KDP sheet, marketing kit and poster in a folder per book. One download, ready for a KDP session.",
  },
  {
    id: "craft",
    topics: ["craft", "quality", "good", "grade", "a b c", "metrics", "analysis", "nobel", "top writer"],
    answer:
      "Craft analysis measures the manuscript instead of guessing: sentence-length swing, filter-word density, adverb load, dialogue share, vocabulary spread and cliché count → an A/B/C grade with a fix line for anything weak. The Pro Desk runs thirty instruments on top of that — readability, chapter hooks, POV, continuity, copy-edit, and every KDP listing rule.",
  },
  {
    id: "doctor",
    topics: ["doctor", "broken", "error", "fail", "fix", "repair", "diagnose", "issue", "problem", "crash"],
    answer:
      "The Doctor at /setup reads the whole machine — database, tables, assets, the PDF press, stalled imprints, stalled publish jobs, transport, orphaned logs — and states each one plainly. Press Repair and it fixes everything fixable by itself: seeds the ledger, restarts wedged imprints, re-queues jobs, purges orphans.",
  },
  {
    id: "stuck",
    topics: ["stuck", "hanging", "running", "forever", "spin", "wedge", "queued"],
    answer:
      "If an imprint sits in `queued/drafting/setting` past twelve minutes, /setup flags it as stalled. Repair either closes it out (it had finished but died before writing) or restarts the seven phases from scratch. Publish jobs get the same treatment.",
  },
  {
    id: "db",
    topics: ["database", "postgres", "connection", "database_url", "env", "500", "drizzle", "schema"],
    answer:
      "DATABASE_URL lives in a file called .env beside package.json. The app walks up from its working folder to find it, so the usual cause is the file simply not existing. One line: DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db. For schema changes run `npx drizzle-kit push`.",
  },
  {
    id: "poster",
    topics: ["poster", "marketing", "kit", "hook", "caption", "blurb", "email", "a+", "ad"],
    answer:
      "Every book ships with a 1200×1800 poster (SVG, jacket art embedded, printable) and a marketing kit: six hooks, six social captions, four A+ modules, an email blast, back-cover copy, author bio and the positioning line. Tap any field to copy it.",
  },
  {
    id: "keywords",
    topics: ["keyword", "keywords", "category", "categories", "listing", "seo", "rank"],
    answer:
      "The imprint sheet produces exactly seven keyword phrases under fifty characters with no brands and no repeats, plus three full browse paths — and the Pro Desk validates both against KDP's rules, so a listing can't be rejected for a malformed category path.",
  },
  {
    id: "price",
    topics: ["price", "royalty", "4.99", "70%", "money", "earn"],
    answer:
      "Prices default to the shelf's sweet spot ($2.99–$9.99 for the 70% royalty band). The Pro Desk flags anything outside the band and tells you what it costs you in the split.",
  },
  {
    id: "bot",
    topics: ["bot", "agent", "who are you", "help", "assistant", "support"],
    answer:
      "I am the press floor bot: I know every part of this app — setup, keys, the seven phases, the serial engine, KDP, the Doctor — and I answer with no API key at all. Ask me anything about running the app; if a model key is configured I also answer in free-form language.",
  },
  {
    id: "files",
    topics: ["where", "files", "saved", "folder", "output", "download"],
    answer:
      "Books are stored in PostgreSQL (manuscript, plates, metadata, craft, jobs) and rendered to PDF on demand — nothing is written to disk. Download them from the studio, or take the whole day as one zip from the day-bundle button.",
  },
  {
    id: "install",
    topics: ["install", "start", "run", "npm", "dev", "build", "server", "host"],
    answer:
      "npm install, then npm run dev for the working press (or npm run build && npm start for production). The Doctor at /setup tells you whether the database, assets and press are actually healthy before you trust the first run.",
  },
  {
    id: "slots",
    topics: ["slot", "slots", "change", "edit", "genre", "custom", "my own", "title"],
    answer:
      "The run form under the slate takes a working title and a shelf — a title you type becomes the book's title when a model is live. Slots themselves are the four shelves of the day; the shelf list lives in src/lib/categories.ts if you want to swap niches.",
  },
  {
    id: "cover",
    topics: ["cover", "art", "image", "plate", "jacket", "thumbnail"],
    answer:
      "Covers and the three interior plates come from the image model when a key is present, otherwise from the bundled engraving set — either way they are seated at 14%, 47% and 86% of the text block so the Look Inside sample opens and closes on an image. The thumbnail test checks the jacket at Amazon's 100px.",
  },
];

const STOP = new Set(["the", "a", "an", "is", "to", "of", "in", "on", "and", "how", "do", "i", "my", "it", "for", "with", "what", "this", "app", "can"]);

function tokens(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));
}

export function localAnswer(message: string): { reply: string; suggestions: string[]; entry: Entry | null } {
  const asked = tokens(message);
  let best: Entry | null = null;
  let bestScore = 0;

  for (const e of KB) {
    let score = 0;
    for (const t of e.topics) if (asked.includes(t)) score += 3;
    for (const t of tokens(e.answer)) if (asked.includes(t)) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }

  const suggestions = KB.filter((e) => e.id !== best?.id)
    .slice(0, 4)
    .map((e) => e.topics[0].replace(/^\w/, (c) => c.toUpperCase()));

  if (!best || bestScore < 3) {
    return {
      reply:
        "I do not have a confident answer for that one yet. I can help with: the one-time Kindle setup, free model keys, FREE_MODE, running the four-book slate, the 30-part serial, downloads (PDF, poster, kit, zip), craft grades, the Doctor and anything stuck. Ask about any of those.",
      suggestions: ["Kindle setup", "free keys", "run the slate", "what is the Doctor"],
      entry: null,
    };
  }
  return { reply: best.answer, suggestions, entry: best };
}

export async function ask(message: string): Promise<{ reply: string; source: "model" | "local"; suggestions: string[] }> {
  const local = localAnswer(message);
  const provider = textProvider();
  if (!provider) return { reply: local.reply, source: "local", suggestions: local.suggestions };

  const context = local.entry ? local.entry.answer : local.reply;
  const res = await complete(
    `You are the support bot for IMPRINT, a daily novel press (Next.js + Postgres).
Answer in at most 90 words, plain and concrete, no markdown headers.

USER ASKED: ${message}

HOUSE KNOWLEDGE (trust this over anything you assume):
${context}`,
    0.5,
  );
  if (!res) return { reply: local.reply, source: "local", suggestions: local.suggestions };
  const text = res.text.trim().replace(/^["']|["']$/g, "");
  return { reply: text.length > 40 ? text : local.reply, source: text.length > 40 ? "model" : "local", suggestions: local.suggestions };
}
