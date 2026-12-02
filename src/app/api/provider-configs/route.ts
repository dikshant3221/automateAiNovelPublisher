import { NextRequest, NextResponse } from "next/server";
import { describeDbError } from "@/db";
import { listSavedProviders, maskKey, PROVIDER_TEMPLATES, removeProvider, upsertProvider } from "@/lib/provider-vault";
import { providerSummary } from "@/lib/providers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [saved, summary] = await Promise.all([listSavedProviders(), providerSummary()]);
    return NextResponse.json({
      templates: PROVIDER_TEMPLATES,
      saved: saved.map((p) => ({ ...p, masked: maskKey(p.apiKey), apiKey: undefined })),
      summary,
    });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, unknown>));
    const apiKey = String(body.apiKey ?? "").trim();
    if (!apiKey) return NextResponse.json({ error: "apiKey is required" }, { status: 400 });
    const id = await upsertProvider({
      id: typeof body.id === "string" ? body.id : undefined,
      slug: String(body.slug ?? "custom").trim(),
      label: String(body.label ?? "Custom Provider").trim(),
      kind: (body.kind === "gemini" ? "gemini" : "openai"),
      baseUrl: String(body.baseUrl ?? "").trim(),
      apiKey,
      model: String(body.model ?? "").trim(),
      imageModel: String(body.imageModel ?? "").trim() || undefined,
      enabled: body.enabled !== false,
      priority: Number(body.priority ?? 100),
      notes: String(body.notes ?? "").trim(),
    });
    const [saved, summary] = await Promise.all([listSavedProviders(), providerSummary()]);
    return NextResponse.json({ ok: true, id, saved: saved.map((p) => ({ ...p, masked: maskKey(p.apiKey), apiKey: undefined })), summary });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, string>));
    if (!body.id) return NextResponse.json({ error: "id is required" }, { status: 400 });
    await removeProvider(body.id);
    const [saved, summary] = await Promise.all([listSavedProviders(), providerSummary()]);
    return NextResponse.json({ ok: true, saved: saved.map((p) => ({ ...p, masked: maskKey(p.apiKey), apiKey: undefined })), summary });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
