import { NextRequest, NextResponse } from "next/server";
import { describeDbError } from "@/db";
import { keyStatus, saveKey } from "@/lib/keys";
import { complete } from "@/lib/providers";
import { diagnose } from "@/lib/doctor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Which keys are present (never their values), plus the live diagnosis. */
export async function GET() {
  try {
    const [diag] = await Promise.all([diagnose()]);
    return NextResponse.json({
      keys: keyStatus(),
      configured: Boolean(
        process.env.GEMINI_API_KEY ||
        process.env.NVIDIA_API_KEY ||
        process.env.OPENROUTER_API_KEY ||
        process.env.AGNES_API_KEY ||
        process.env.BAZAARLINK_API_KEY,
      ),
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
    /* save a key */
    if (body.name) {
      const res = saveKey(body.name, body.value ?? "");
      if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 400 });
      return NextResponse.json({ ok: true, name: body.name, masked: res.masked, warning: res.error ?? null, keys: keyStatus() });
    }

    /* prove the connection with a real call */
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
              "No configured provider answered. Check the key is correct and that the server can reach the provider's API.",
            configured: keyStatus().filter((k) => k.present).length,
          },
          { status: 502 },
        );
      }
      const ok = /"ok"\s*:\s*true/i.test(res.text) && /IMPRINT/i.test(res.text);
      return NextResponse.json({
        ok,
        provider: res.provider.label,
        model: res.provider.model,
        ms,
        sample: res.text.slice(0, 160),
        message: ok
          ? `Connected — ${res.provider.label} answered in ${ms} ms. The press will now write fresh novels.`
          : `The model answered but did not follow the format (${ms} ms). It will still write — JSON discipline may vary.`,
      });
    }

    return NextResponse.json({ error: "Nothing to do." }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
