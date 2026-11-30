import { NextRequest, NextResponse } from "next/server";
import { ask, KB } from "@/lib/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    topics: KB.map((e) => e.topics[0]),
    greeting:
      "Press floor bot — ask me anything about running this app. I work with no API key at all; if you add a free model key I answer in free-form language too.",
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({} as Record<string, string>));
  const message = String(body.message ?? "").slice(0, 600).trim();
  if (!message) return NextResponse.json({ error: "Say something first." }, { status: 400 });

  try {
    const res = await ask(message);
    return NextResponse.json(res);
  } catch {
    const fallback = await ask(message).catch(() => null);
    return NextResponse.json(fallback ?? { reply: "I could not reach the answer engine.", source: "local", suggestions: [] });
  }
}
