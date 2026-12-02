import { NextRequest, NextResponse } from "next/server";
import { describeDbError } from "@/db";
import { keyStatus, saveKey } from "@/lib/keys";
import { complete, providerSummary } from "@/lib/providers";
import { diagnose } from "@/lib/doctor";
import { upsertProvider, listSavedProviders, maskKey, PROVIDER_TEMPLATES } from "@/lib/provider-vault";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Map env-style key names to provider vault slugs. */
const KEY_TO_SLUG: Record<string, string> = {
  GEMINI_API_KEY: "gemini",
  NVIDIA_API_KEY: "nvidia",
  OPENROUTER_API_KEY: "openrouter",
  AGNES_API_KEY: "agnes",
  BAZAARLINK_API_KEY: "bazaarlink",
};

export async function GET() {
  try {
    const [diag, summary, dbProviders] = await Promise.all([
      diagnose(),
      providerSummary(),
      listSavedProviders().catch(() => []),
    ]);

    // Merge env keys with DB-backed providers for the UI
    const keys = keyStatus().map((k) => {
      const slug = KEY_TO_SLUG[k.name];
      if (slug) {
        const dbp = dbProviders.find((p) => p.slug === slug);
        if (dbp?.apiKey) {
          return { ...k, present: true, masked: maskKey(dbp.apiKey), source: "db" as const };
        }
      }
      return { ...k, source: (k.present ? "env" : "none") as "env" | "none" };
    });

    return NextResponse.json({
      keys,
      configured: summary.configured,
      freeMode: process.env.FREE_MODE === "true",
      diagnosis: diag,
    });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as Record<string, string>));

  try {
    /* ── save a key: writes to BOTH .env (local) AND Postgres (Vercel) ── */
    if (body.name) {
      const value = String(body.value ?? "").trim();

      // 1. Try .env write (works locally, silently fails on Vercel)
      const envResult = saveKey(body.name, value);

      // 2. ALWAYS save to Postgres (works on Vercel AND locally)
      const slug = KEY_TO_SLUG[body.name];
      if (slug && value) {
        const template = PROVIDER_TEMPLATES.find((t) => t.slug === slug);
        if (template) {
          await upsertProvider({
            id: slug, // use slug as stable ID so re-saving replaces
            slug,
            label: template.label,
            kind: template.kind,
            baseUrl: template.baseUrl,
            apiKey: value,
            model: template.model,
            imageModel: template.imageModel,
            enabled: true,
            priority: PROVIDER_TEMPLATES.indexOf(template) * 10 + 10,
            notes: `Saved from Key Vault · ${new Date().toISOString().slice(0, 10)}`,
          });
        }
      } else if (slug && !value) {
        // Key removed: disable the DB provider
        const { removeProvider } = await import("@/lib/provider-vault");
        await removeProvider(slug).catch(() => {});
      }

      // Also inject into this process for immediate effect
      if (value) process.env[body.name] = value;
      else delete process.env[body.name];

      const summary = await providerSummary();
      return NextResponse.json({
        ok: true,
        name: body.name,
        masked: value ? maskKey(value) : "",
        warning: envResult.error ?? null,
        persisted: "database", // tells the UI it survived
        configured: summary.configured,
        keys: keyStatus(),
      });
    }

    /* ── test the connection with a real call ── */
    if (body.action === "test") {
      const t0 = Date.now();
      const res = await complete(
        'You are a proofing machine. Return ONLY JSON: {"ok":true,"word":"IMPRINT"}',
        0,
      );
      const ms = Date.now() - t0;
      if (!res) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "No configured provider answered. Add a key in the Provider Vault or Key Vault, then try again.",
          },
          { status: 502 },
        );
      }
      const ok = /"ok"\s*:\s*true/i.test(res.text) && /IMPRINT/i.test(res.text);
      return NextResponse.json({
        ok,
        provider: res.provider.label,
        model: res.provider.model,
        source: res.provider.source,
        ms,
        sample: res.text.slice(0, 160),
        message: ok
          ? `Connected — ${res.provider.label} (${res.provider.source}) answered in ${ms} ms.`
          : `The model answered but did not follow the format (${ms} ms). It will still write.`,
      });
    }

    return NextResponse.json({ error: "Nothing to do." }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
