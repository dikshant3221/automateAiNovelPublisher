import { and, count, eq, gte, ne } from "drizzle-orm";
import { db } from "@/db";
import { novels, subscriptions } from "@/db/schema";
import { FREE_PLAN, planOf, quotaOf, type Quota } from "@/lib/plans";

/**
 * Usage is counted inside one rolling billing window anchored on the
 * subscription — not a calendar day — so upgrading always hands the reader a
 * fresh, empty window instead of a wall.
 */
export async function currentQuota(): Promise<Quota> {
  const sub = (await db.select().from(subscriptions).limit(1))[0] ?? null;
  const plan = process.env.FREE_MODE === "true" ? FREE_PLAN : planOf(sub?.plan);
  const windowMs = plan.windowDays * 86400000;

  let since = sub?.windowStartedAt ? new Date(sub.windowStartedAt).getTime() : Date.now() - windowMs;
  if (Date.now() - since > windowMs) {
    since = Date.now();
    if (sub) await db.update(subscriptions).set({ windowStartedAt: new Date(since) }).where(eq(subscriptions.id, sub.id));
  }

  const [{ n: used } = { n: 0 }] = await db
    .select({ n: count() })
    .from(novels)
    .where(and(gte(novels.createdAt, new Date(since)), ne(novels.provider, "ledger")));

  return quotaOf(plan, used);
}
