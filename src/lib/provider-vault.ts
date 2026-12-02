import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { providerConfigs } from "@/db/schema";

export type ProviderTemplate = {
  slug: string;
  label: string;
  kind: "gemini" | "openai";
  baseUrl: string;
  model: string;
  imageModel?: string;
  notes: string;
};

/** Free providers you can paste a key for. */
export const PROVIDER_TEMPLATES: ProviderTemplate[] = [
  {
    slug: "gemini",
    label: "Google AI Studio / Gemini",
    kind: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-3.8-flash",
    imageModel: "gemini-3.8-flash",
    notes: "Free tier. Best JSON discipline. Get key at aistudio.google.com/apikey",
  },
  {
    slug: "nvidia",
    label: "NVIDIA NIM",
    kind: "openai",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    model: "nvidia/nemotron-3-ultra-550b-a55b",
    imageModel: "black-forest-labs/flux-1-schnell",
    notes: "Free tier. Text + images. Get key at build.nvidia.com",
  },
  {
    slug: "openrouter",
    label: "OpenRouter",
    kind: "openai",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "openrouter/free",
    notes: "Free pool across many models. Use model ids ending with :free if you want to pin.",
  },
  {
    slug: "agnes",
    label: "Agnes AI",
    kind: "openai",
    baseUrl: "https://apihub.agnes-ai.com/v1",
    model: "agnes-2.5-flash",
    imageModel: "Agnes-Image-2.1-Flash",
    notes: "OpenAI-compatible, free tier. Good agentic text model.",
  },
  {
    slug: "bazaarlink",
    label: "BazaarLink",
    kind: "openai",
    baseUrl: "https://api.bazaarlink.ai/v1",
    model: "auto:free",
    notes: "OpenAI-compatible, one key many models, free router.",
  },
];

export type SavedProvider = typeof providerConfigs.$inferSelect;

export async function listSavedProviders(): Promise<SavedProvider[]> {
  return db.select().from(providerConfigs).orderBy(asc(providerConfigs.priority), asc(providerConfigs.createdAt));
}

export async function upsertProvider(input: {
  id?: string;
  slug: string;
  label: string;
  kind: "gemini" | "openai";
  baseUrl: string;
  apiKey: string;
  model: string;
  imageModel?: string;
  enabled?: boolean;
  priority?: number;
  notes?: string;
}) {
  const now = new Date();
  const id = input.id ?? (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);

  // Try update first; if 0 rows affected, insert
  if (input.id) {
    const result = await db.update(providerConfigs).set({
      slug: input.slug,
      label: input.label,
      kind: input.kind,
      baseUrl: input.baseUrl,
      apiKey: input.apiKey,
      model: input.model,
      imageModel: input.imageModel ?? "",
      enabled: input.enabled ?? true,
      priority: input.priority ?? 100,
      notes: input.notes ?? "",
      updatedAt: now,
    }).where(eq(providerConfigs.id, input.id));
    // Check if any row was actually updated
    if ((result as { rowCount?: number }).rowCount ?? 0 > 0) return input.id;
    // Fall through to insert
  }
  await db.insert(providerConfigs).values({
    id,
    slug: input.slug,
    label: input.label,
    kind: input.kind,
    baseUrl: input.baseUrl,
    apiKey: input.apiKey,
    model: input.model,
    imageModel: input.imageModel ?? "",
    enabled: input.enabled ?? true,
    priority: input.priority ?? 100,
    notes: input.notes ?? "",
    createdAt: now,
    updatedAt: now,
  });
  return id;
}

export async function removeProvider(id: string) {
  await db.delete(providerConfigs).where(eq(providerConfigs.id, id));
}

export function maskKey(key: string) {
  const k = (key || "").trim();
  if (!k) return "";
  return k.length <= 8 ? "••••" : `${"•".repeat(8)}${k.slice(-4)}`;
}
