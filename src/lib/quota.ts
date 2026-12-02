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
  // Always use FREE_PLAN - remove payment concept entirely
  const plan = FREE_PLAN;
  const windowMs = plan.windowDays * 86400000;
  const since = Date.now() - windowMs;

  const [{ n: used } = { n: 0 }] = await db
    .select({ n: count() })
    .from(novels)
    .where(and(gte(novels.createdAt, new Date(since)), ne(novels.provider, "ledger")));

  return quotaOf(plan, used);
}
