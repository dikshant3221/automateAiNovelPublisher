import { dbReady } from "@/db";
import { listSavedProviders, maskKey, type SavedProvider } from "@/lib/provider-vault";

export type TextProviderId = "gemini" | "openai";

export type Provider = {
  id: TextProviderId | "image";
  label: string;
  model: string;
  baseUrl?: string;
  slug?: string;
  source?: "db" | "env";
};

type RuntimeProvider = {
  slug: string;
  label: string;
  kind: "gemini" | "openai";
  baseUrl: string;
  apiKey: string;
  model: string;
  imageModel?: string;
  enabled: boolean;
  priority: number;
  source: "db" | "env";
};

const env = (k: string) => {
  const v = process.env[k];
  return v && v.trim() ? v.trim() : undefined;
};

const GEMINI_DEFAULT = "gemini-3.8-flash";
const NVIDIA_PRIMARY = "nvidia/nemotron-3-ultra-550b-a55b";
const NVIDIA_FALLBACK = "meta/llama-3.3-70b-instruct";
const NVIDIA_IMAGE_DEFAULT = "black-forest-labs/flux-1-schnell";
const GEMINI_IMAGE_DEFAULT = "gemini-3.8-flash";

/** Fallback env providers, still supported for local use. */
function envProviders(): RuntimeProvider[] {
  const list: RuntimeProvider[] = [];
  if (env("GEMINI_API_KEY"))
    list.push({
      slug: "gemini",
      label: "Google Gemini",
      kind: "gemini",
      baseUrl: "https://generativelanguage.googleapis.com/v1beta",
      apiKey: env("GEMINI_API_KEY")!,
      model: env("GEMINI_MODEL") || GEMINI_DEFAULT,
      imageModel: env("GEMINI_IMAGE_MODEL") || GEMINI_IMAGE_DEFAULT,
      enabled: true,
      priority: 10,
      source: "env",
    });
  if (env("NVIDIA_API_KEY"))
    list.push({
      slug: "nvidia",
      label: "NVIDIA NIM",
      kind: "openai",
      baseUrl: "https://integrate.api.nvidia.com/v1",
      apiKey: env("NVIDIA_API_KEY")!,
      model: env("NVIDIA_MODEL") || NVIDIA_PRIMARY,
      imageModel: env("NVIDIA_IMAGE_MODEL") || NVIDIA_IMAGE_DEFAULT,
      enabled: true,
      priority: 20,
      source: "env",
    });
  if (env("OPENROUTER_API_KEY"))
    list.push({
      slug: "openrouter",
      label: "OpenRouter",
      kind: "openai",
      baseUrl: env("OPENROUTER_BASE_URL") || "https://openrouter.ai/api/v1",
      apiKey: env("OPENROUTER_API_KEY")!,
      model: env("OPENROUTER_MODEL") || "openrouter/free",
      enabled: true,
      priority: 30,
      source: "env",
    });
  if (env("AGNES_API_KEY"))
    list.push({
      slug: "agnes",
      label: "Agnes AI",
      kind: "openai",
      baseUrl: env("AGNES_BASE_URL") || "https://apihub.agnes-ai.com/v1",
      apiKey: env("AGNES_API_KEY")!,
      model: env("AGNES_MODEL") || "agnes-2.5-flash",
      imageModel: env("AGNES_IMAGE_MODEL") || "Agnes-Image-2.1-Flash",
      enabled: true,
      priority: 40,
      source: "env",
    });
  if (env("BAZAARLINK_API_KEY"))
    list.push({
      slug: "bazaarlink",
      label: "BazaarLink",
      kind: "openai",
      baseUrl: env("BAZAARLINK_BASE_URL") || "https://api.bazaarlink.ai/v1",
      apiKey: env("BAZAARLINK_API_KEY")!,
      model: env("BAZAARLINK_MODEL") || "auto:free",
      enabled: true,
      priority: 50,
      source: "env",
    });
  return list;
}

function mapDbProvider(p: SavedProvider): RuntimeProvider {
  return {
    slug: p.slug,
    label: p.label,
    kind: (p.kind as "gemini" | "openai") || "openai",
    baseUrl: p.baseUrl,
    apiKey: p.apiKey,
    model: p.model,
    imageModel: p.imageModel || undefined,
    enabled: p.enabled,
    priority: p.priority,
    source: "db",
  };
}

/** All configured providers: DB-backed first (Vercel-safe), env fallback second. */
export async function configuredProviders(): Promise<RuntimeProvider[]> {
  const out: RuntimeProvider[] = [];
  if ((await dbReady()).ok) {
    try {
      const dbp = await listSavedProviders();
      out.push(...dbp.filter((p) => p.enabled && p.apiKey.trim()).map(mapDbProvider));
    } catch {
      /* keep going */
    }
  }
  const envp = envProviders();
  // if same slug exists in DB, DB wins
  const seen = new Set(out.map((p) => p.slug));
  for (const p of envp) if (!seen.has(p.slug)) out.push(p);
  return out.sort((a, b) => a.priority - b.priority);
}

export async function textProvider() {
  const s = await providerSummary();
  return s.text;
}

export async function providerSummary() {
  const list = await configuredProviders();
  return {
    text: list[0]
      ? ({ id: list[0].kind, label: list[0].label, model: list[0].model, baseUrl: list[0].baseUrl, slug: list[0].slug, source: list[0].source } as Provider)
      : null,
    providers: list.map((p) => ({ slug: p.slug, label: p.label, model: p.model, source: p.source, masked: maskKey(p.apiKey) })),
    image: list.find((p) => p.imageModel)
      ? ({ id: "image", label: list.find((p) => p.imageModel)!.label, model: list.find((p) => p.imageModel)!.imageModel!, baseUrl: list.find((p) => p.imageModel)!.baseUrl, slug: list.find((p) => p.imageModel)!.slug, source: list.find((p) => p.imageModel)!.source } as Provider)
      : null,
    configured: list.length > 0,
    envNames: [
      "GEMINI_API_KEY",
      "NVIDIA_API_KEY",
      "OPENROUTER_API_KEY",
      "AGNES_API_KEY",
      "BAZAARLINK_API_KEY",
    ],
  };
}

async function call(url: string, init: RequestInit, ms: number) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(ms) });
  const body = await res.text();
  if (!res.ok) throw new Error(`${res.status} — ${body.slice(0, 300)}`);
  return JSON.parse(body);
}

async function callGemini(provider: RuntimeProvider, prompt: string, temperature: number): Promise<string | null> {
  const url = `${provider.baseUrl}/models/${encodeURIComponent(provider.model)}:generateContent?key=${encodeURIComponent(provider.apiKey)}`;
  for (const strict of [true, false]) {
    try {
      const data = await call(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature,
            maxOutputTokens: 8192,
            ...(strict ? { responseMimeType: "application/json" } : {}),
          },
        }),
      }, 90_000);
      const parts = data?.candidates?.[0]?.content?.parts ?? [];
      const text = parts.map((x: { text?: string }) => x?.text ?? "").join("");
      if (text.trim()) return text;
      return null;
    } catch (err) {
      if (!strict) {
        console.error("[providers] gemini", provider.slug, err instanceof Error ? err.message : err);
        return null;
      }
    }
  }
  return null;
}

async function callOpenAiCompat(provider: RuntimeProvider, prompt: string, temperature: number): Promise<{ text: string; model: string } | null> {
  const base = provider.baseUrl.replace(/\/$/, "");
  const models = provider.slug === "nvidia" && provider.model === NVIDIA_PRIMARY
    ? [NVIDIA_PRIMARY, NVIDIA_FALLBACK]
    : [provider.model];

  for (const m of models) {
    for (const strict of [true, false]) {
      try {
        const data = await call(`${base}/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${provider.apiKey}` },
          body: JSON.stringify({
            model: m,
            messages: [{ role: "user", content: prompt }],
            temperature,
            max_tokens: 8192,
            ...(strict ? { response_format: { type: "json_object" } } : {}),
          }),
        }, 90_000);
        const text = data?.choices?.[0]?.message?.content ?? "";
        if (String(text).trim()) return { text: String(text), model: m };
        return null;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const gone = /410|gone|end.of.life|no longer available/i.test(msg);
        if (gone) break; // next model
        if (!strict) {
          console.error("[providers] openai-compat", provider.slug, m, msg.slice(0, 120));
          break;
        }
      }
    }
  }
  return null;
}

export async function complete(prompt: string, temperature = 0.9): Promise<{ text: string; provider: Provider } | null> {
  const list = await configuredProviders();
  for (const p of list) {
    try {
      if (p.kind === "gemini") {
        const text = await callGemini(p, prompt, temperature);
        if (text) return { text, provider: { id: "gemini", label: p.label, model: p.model, slug: p.slug, baseUrl: p.baseUrl, source: p.source } };
      } else {
        const res = await callOpenAiCompat(p, prompt, temperature);
        if (res) return { text: res.text, provider: { id: "openai", label: p.label, model: res.model, slug: p.slug, baseUrl: p.baseUrl, source: p.source } };
      }
    } catch (err) {
      console.error("[providers]", p.slug, err instanceof Error ? err.message.slice(0, 120) : err);
    }
  }
  return null;
}

export async function generateImage(prompt: string): Promise<{ b64: string; provider: Provider } | null> {
  const list = await configuredProviders();
  for (const p of list.filter((x) => x.imageModel)) {
    try {
      if (p.kind === "gemini") {
        const data = await call(
          `${p.baseUrl}/models/${encodeURIComponent(p.imageModel!)}:generateContent?key=${encodeURIComponent(p.apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.8, responseModalities: ["TEXT", "IMAGE"] },
            }),
          },
          120_000,
        );
        const parts = data?.candidates?.[0]?.content?.parts ?? [];
        const inline = parts.find((x: { inlineData?: { data?: string } }) => x?.inlineData?.data);
        if (inline?.inlineData?.data)
          return { b64: inline.inlineData.data, provider: { id: "image", label: p.label, model: p.imageModel!, slug: p.slug, baseUrl: p.baseUrl, source: p.source } };
      } else {
        const data = await call(`${p.baseUrl.replace(/\/$/, "")}/images/generations`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.apiKey}` },
          body: JSON.stringify({
            model: p.imageModel,
            prompt,
            n: 1,
            response_format: "b64_json",
            width: 1024,
            height: 1536,
          }),
        }, 120_000);
        const b64 = data?.data?.[0]?.b64_json;
        if (b64) return { b64, provider: { id: "image", label: p.label, model: p.imageModel!, slug: p.slug, baseUrl: p.baseUrl, source: p.source } };
      }
    } catch (err) {
      console.warn("[providers:image]", p.slug, err instanceof Error ? err.message.slice(0, 100) : err);
    }
  }
  return null;
}

export function extractJson<T>(raw: string): T | null {
  const cleaned = raw.trim().replace(/^\uFEFF?```(?:json)?/i, "").replace(/```\s*$/, "").trim();
  const candidates = [cleaned];
  const o = cleaned.indexOf("{");
  const c = cleaned.indexOf("[");
  const start = Math.min(o === -1 ? Infinity : o, c === -1 ? Infinity : c);
  if (Number.isFinite(start)) candidates.push(cleaned.slice(start));
  for (const a of candidates) {
    try { return JSON.parse(a) as T; } catch { /* next */ }
  }
  const s = cleaned.indexOf("{");
  const e = cleaned.lastIndexOf("}");
  if (s !== -1 && e > s) {
    try { return JSON.parse(cleaned.slice(s, e + 1)) as T; } catch { /* give up */ }
  }
  return null;
}
