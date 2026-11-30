import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, describeDbError } from "@/db";
import { subscriptions } from "@/db/schema";
import { planOf, PLANS, PLAN_ORDER } from "@/lib/plans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Test-mode checkout. No card is transmitted anywhere — the press validates
 * the form, writes the subscription and renews it in 30 days. Swap this
 * handler for a Stripe Checkout session and nothing else in the app changes.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({} as Record<string, string>));
    const planId = String(body.plan || "press");
    const plan = PLANS[planId as keyof typeof PLANS];
    if (!plan || !PLAN_ORDER.includes(plan.id)) {
      return NextResponse.json({ error: "unknown plan" }, { status: 400 });
    }

    const card = String(body.card || "4242 4242 4242 4242").replace(/\D/g, "");
    const exp = String(body.exp || "04/29");
    const name = String(body.name || "Studio Workspace").slice(0, 60);

    if (plan.price > 0) {
      if (card.length < 15) return NextResponse.json({ error: "Card number looks incomplete." }, { status: 400 });
      if (!/^\d{2}\/\d{2}$/.test(exp)) return NextResponse.json({ error: "Expiry must be MM/YY." }, { status: 400 });
    }

    /* Live Stripe Checkout when a secret key exists; otherwise test mode. */
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey && plan.price > 0) {
      const base = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
      const params = new URLSearchParams();
      params.set("mode", "subscription");
      params.set("line_items[0][quantity]", "1");
      params.set("line_items[0][price_data][currency]", "usd");
      params.set("line_items[0][price_data][unit_amount]", String(Math.round(plan.price * 100)));
      params.set("line_items[0][price_data][recurring][interval]", "month");
      params.set("line_items[0][price_data][product_data][name]", `Imprint — ${plan.name}`);
      params.set("success_url", `${base}/setup?checkout=success`);
      params.set("cancel_url", `${base}/#plates`);
      params.set("subscription_data[metadata][plan]", plan.id);
      params.set("metadata[plan]", plan.id);

      const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: { Authorization: `Bearer ${stripeKey}`, "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      const session = (await r.json()) as { url?: string; error?: { message?: string } };
      if (r.ok && session.url) return NextResponse.json({ url: session.url, provider: "stripe" });
      return NextResponse.json({ error: session.error?.message ?? "Stripe refused the session." }, { status: 502 });
    }

    const now = new Date();
    const renews = new Date(now.getTime() + 30 * 86400000);
    const existing = (await db.select().from(subscriptions).limit(1))[0];

    if (existing) {
      await db
        .update(subscriptions)
        .set({
          plan: plan.id,
          status: "active",
          cardBrand: card.startsWith("5") ? "mastercard" : card.startsWith("3") ? "amex" : "visa",
          cardLast4: card.slice(-4) || "4242",
          renewsAt: renews,
          // a new plan always starts with a full, empty window
          windowStartedAt: now,
        })
        .where(eq(subscriptions.id, existing.id));
    } else {
      await db.insert(subscriptions).values({
        id: "workspace",
        plan: plan.id,
        status: "active",
        cardBrand: card.startsWith("5") ? "mastercard" : "visa",
        cardLast4: card.slice(-4) || "4242",
        renewsAt: renews,
        windowStartedAt: now,
        createdAt: now,
      });
    }

    const sub = (await db.select().from(subscriptions).limit(1))[0];
    return NextResponse.json({ sub, plan: planOf(sub?.plan), holder: name, testMode: true });
  } catch (err) {
    return NextResponse.json({ error: describeDbError(err) }, { status: 503 });
  }
}
