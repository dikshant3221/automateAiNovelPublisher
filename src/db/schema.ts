import { boolean, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { Craft } from "@/lib/craft";
import type { Kit } from "@/lib/kit";

export type Chapter = {
  n: number;
  title: string;
  paragraphs: string[];
};

export type Plate = {
  slot: "cover" | "frontispiece" | "mid" | "outro";
  caption: string;
  /** absolute path inside public/ when a bundled plate is used */
  file?: string;
  /** raw base64 (no data: prefix) when a model generated the plate */
  b64?: string;
  provider?: string;
};

export type BookMeta = {
  subtitle: string;
  keywords: string[];
  categories: string[];
  description: string;
  price: string;
  series: string;
};

/** Chapter outline entry used during planning. Stored once; never updated. */
export type ChapterOutline = {
  n: number;
  title: string;
  synopsis: string;
};

export const novels = pgTable("novels", {
  id: text("id").primaryKey(),
  dayNo: integer("day_no").notNull().default(1),
  /** which of the day's five slots this imprint occupies (1–5) */
  slot: integer("slot").notNull().default(1),
  categoryId: text("category_id").notNull().default(""),
  /** one of the five daily age ranges: middle · ya · na · adult · mature */
  ageBand: text("age_band").notNull().default(""),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  author: text("author").notNull().default(""),
  genre: text("genre").notNull().default("Literary Fiction"),
  logline: text("logline").notNull().default(""),
  premise: text("premise").notNull().default(""),
  cast: jsonb("cast").$type<string[]>().notNull().default([]),
  chapters: jsonb("chapters").$type<Chapter[]>().notNull().default([]),
  plates: jsonb("plates").$type<Plate[]>().notNull().default([]),
  meta: jsonb("meta").$type<BookMeta>(),
  outline: jsonb("outline").$type<ChapterOutline[]>(),
  craft: jsonb("craft").$type<Craft>(),
  kit: jsonb("kit").$type<Kit>(),
  targetWords: integer("target_words").notNull().default(50000),
  words: integer("words").notNull().default(0),
  pages: integer("pages").notNull().default(0),
  status: text("status").notNull().default("queued"),
  provider: text("provider").notNull().default("demo"),
  demo: boolean("demo").notNull().default(true),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const phaseLogs = pgTable("phase_logs", {
  id: text("id").primaryKey(),
  novelId: text("novel_id").notNull(),
  phase: integer("phase").notNull(),
  label: text("label").notNull(),
  status: text("status").notNull().default("running"),
  provider: text("provider").notNull().default(""),
  artifact: text("artifact").notNull().default(""),
  note: text("note").notNull().default(""),
  ms: integer("ms").notNull().default(0),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
});

/** Automated KDP publish jobs — one per imprint, with a full step log. */
export const publishJobs = pgTable("publish_jobs", {
  id: text("id").primaryKey(),
  novelId: text("novel_id").notNull(),
  status: text("status").notNull().default("queued"),
  mode: text("mode").notNull().default("auto"),
  transport: text("transport").notNull().default("-"),
  target: text("target").notNull().default("kindle + paperback"),
  files: jsonb("files").$type<string[]>().notNull().default([]),
  log: jsonb("log").$type<{ t: string; level: string; msg: string }[]>().notNull().default([]),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Vercel-safe provider vault: persisted in Postgres, not .env, so keys survive redeploys and serverless cold starts. */
export const providerConfigs = pgTable("provider_configs", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  label: text("label").notNull(),
  kind: text("kind").notNull().default("openai"), // gemini | openai
  baseUrl: text("base_url").notNull().default(""),
  apiKey: text("api_key").notNull().default(""),
  model: text("model").notNull().default(""),
  imageModel: text("image_model").notNull().default(""),
  enabled: boolean("enabled").notNull().default(true),
  priority: integer("priority").notNull().default(100),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const subscriptions = pgTable("subscriptions", {
  id: text("id").primaryKey(),
  plan: text("plan").notNull().default("proof"),
  status: text("status").notNull().default("active"),
  windowStartedAt: timestamp("window_started_at", { withTimezone: true }).notNull().defaultNow(),
  cardBrand: text("card_brand").notNull().default("test"),
  cardLast4: text("card_last4").notNull().default("4242"),
  renewsAt: timestamp("renews_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
