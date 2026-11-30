/**
 * Free-tier model routing — November 2026 current models.
 *
 * SUPPORTED PROVIDERS:
 *   GEMINI_API_KEY   → gemini-3.8-flash (GA, free tier, September 2026)
 *   NVIDIA_API_KEY   → nvidia/nemotron-3-ultra-550b-a55b (free, flagship)
 *                      fallback: meta/llama-3.3-70b-instruct
 *
 * Mistral is REMOVED — the free tier ended, it now requires a paid billing plan.
 *
 * Keys are read server-side only. The browser never sees them.
 * With no key the press runs the bundled specimen novel.
 */

export type TextProviderId = "gemini" | "nvidia";

export type Provider = {
  id: TextProviderId | "image";
  label: string;
  model: string;
};

const env = (k: string) => {
  const v = process.env[k];
  return v && v.trim() ? v.trim() : undefined;
};

/** Current free-tier models (Nov 2026) */
const GEMINI_DEFAULT   = "gemini-3.8-flash";
const NVIDIA_PRIMARY   = "nvidia/nemotron-3-ultra-550b-a55b";
const NVIDIA_FALLBACK  = "meta/llama-3.3-70b-instruct";
const NVIDIA_IMAGE_DEFAULT = "black-forest-labs/flux-1-schnell";
const GEMINI_IMAGE_DEFAULT = "gemini-3.8-flash";   // image generation via Gemini

/** Every configured text provider, in preference order. Mistral removed. */
export function configuredProviders(): Provider[] {
  const list: Provider[] = [];
  if (env("GEMINI_API_KEY"))
    list.push({ id: "gemini", label: "Google Gemini", model: env("GEMINI_MODEL") || GEMINI_DEFAULT });
  if (env("NVIDIA_API_KEY"))
    list.push({ id: "nvidia", label: "NVIDIA NIM", model: env("NVIDIA_MODEL") || NVIDIA_PRIMARY });
  return list;
}

export function textProvider(): Provider | null {
  return configuredProviders()[0] ?? null;
}

export function imageProvider(): Provider | null {
  if (env("NVIDIA_API_KEY"))
    return { id: "image", label: "NVIDIA image", model: env("NVIDIA_IMAGE_MODEL") || NVIDIA_IMAGE_DEFAULT };
  if (env("GEMINI_API_KEY"))
    return { id: "image", label: "Google Gemini image", model: env("GEMINI_IMAGE_MODEL") || GEMINI_IMAGE_DEFAULT };
  return null;
}

export function providerSummary() {
  const list = configuredProviders();
  const i = imageProvider();
  return {
    text: list[0] ?? null,
    providers: list.map((p) => `${p.label} / ${p.model}`),
    image: i,
    configured: list.length > 0,
    envNames: ["GEMINI_API_KEY", "NVIDIA_API_KEY", "NVIDIA_IMAGE_MODEL", "GEMINI_IMAGE_MODEL"],
  };
}

/** HTTP call with timeout. */
async function call(url: string, init: RequestInit, ms: number) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(ms) });
  const body = await res.text();
  if (!res.ok) throw new Error(`${res.status} — ${body.slice(0, 300)}`);
  return JSON.parse(body);
}

/** One Gemini completion — tries JSON mode first, falls back to plain. */
async function callGemini(key: string, model: string, prompt: string, temperature: number): Promise<string | null> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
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
        console.error("[providers] gemini", err instanceof Error ? err.message : err);
        return null;
      }
      // strict failed → try non-strict
    }
  }
  return null;
}

/** One NVIDIA NIM completion — tries primary model, falls back to secondary. */
async function callNvidia(key: string, model: string, prompt: string, temperature: number): Promise<{ text: string; actualModel: string } | null> {
  const models = model === NVIDIA_PRIMARY
    ? [NVIDIA_PRIMARY, NVIDIA_FALLBACK]
    : [model, NVIDIA_PRIMARY, NVIDIA_FALLBACK];

  for (const m of models) {
    for (const strict of [true, false]) {
      try {
        const data = await call("https://integrate.api.nvidia.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: m,
            messages: [{ role: "user", content: prompt }],
            temperature,
            max_tokens: 8192,
            ...(strict ? { response_format: { type: "json_object" } } : {}),
          }),
        }, 90_000);
        const text = data?.choices?.[0]?.message?.content ?? "";
        if (String(text).trim()) return { text: String(text), actualModel: m };
        return null;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const gone = /410|gone|end.of.life|no longer available/i.test(msg);
        if (!strict && !gone) {
          console.error("[providers] nvidia", m, msg.slice(0, 120));
          break; // try next model in the list
        }
        if (gone) {
          console.warn(`[providers] nvidia model ${m} retired — trying next`);
          break;
        }
        // strict failed → try non-strict for the same model
      }
    }
  }
  console.error("[providers] all nvidia models failed");
  return null;
}

/**
 * One completion across whichever free provider is configured.
 * Gemini first, then NVIDIA with internal fallover between models.
 * Returns null only when both fail — the caller falls back to specimen prose.
 */
export async function complete(
  prompt: string,
  temperature = 0.9,
): Promise<{ text: string; provider: Provider } | null> {
  for (const p of configuredProviders()) {
    try {
      if (p.id === "gemini") {
        const text = await callGemini(env("GEMINI_API_KEY")!, p.model, prompt, temperature);
        if (text) return { text, provider: p };
      } else if (p.id === "nvidia") {
        const res = await callNvidia(env("NVIDIA_API_KEY")!, p.model, prompt, temperature);
        if (res) return { text: res.text, provider: { ...p, model: res.actualModel } };
      }
    } catch (err) {
      console.error("[providers]", p.id, err instanceof Error ? err.message.slice(0, 120) : err);
    }
  }
  return null;
}

/** Image generation. Returns raw base64 or null so the press can fall back. */
export async function generateImage(prompt: string): Promise<{ b64: string; provider: Provider } | null> {
  const p = imageProvider();
  if (!p) return null;

  if (env("NVIDIA_API_KEY")) {
    try {
      const data = await call("https://integrate.api.nvidia.com/v1/images/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${env("NVIDIA_API_KEY")}` },
        body: JSON.stringify({
          model: env("NVIDIA_IMAGE_MODEL") || NVIDIA_IMAGE_DEFAULT,
          prompt,
          n: 1,
          response_format: "b64_json",
          width: 1024,
          height: 1536,
        }),
      }, 120_000);
      const b64 = data?.data?.[0]?.b64_json;
      if (b64) return { b64, provider: p };
    } catch (err) {
      console.warn("[providers:image] nvidia image failed:", err instanceof Error ? err.message.slice(0, 100) : err);
    }
  }

  if (env("GEMINI_API_KEY")) {
    try {
      const imgModel = env("GEMINI_IMAGE_MODEL") || GEMINI_IMAGE_DEFAULT;
      const data = await call(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(imgModel)}:generateContent?key=${encodeURIComponent(env("GEMINI_API_KEY")!)}`,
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
        return { b64: inline.inlineData.data, provider: { id: "image", label: "Google Gemini image", model: imgModel } };
    } catch (err) {
      console.warn("[providers:image] gemini image failed:", err instanceof Error ? err.message.slice(0, 100) : err);
    }
  }

  return null;
}

/** Pull the first parseable JSON value out of a model reply. */
export function extractJson<T>(raw: string): T | null {
  const cleaned = raw
    .trim()
    .replace(/^\uFEFF?```(?:json)?/i, "")
    .replace(/```\s*$/, "")
    .trim();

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
