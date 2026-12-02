import { desc } from "drizzle-orm";
import { db, dbReady, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { ensureSeed } from "@/lib/pipeline";
import { planOf, quotaOf } from "@/lib/plans";
import { currentQuota } from "@/lib/quota";
import { providerSummary } from "@/lib/providers";
import Landing from "@/components/landing";

export const dynamic = "force-dynamic";

export default async function Home() {
  let list: (typeof novels.$inferSelect)[] = [];
  let quota = quotaOf(planOf("proof"), 0);
  let provider = await providerSummary();
  let lastRunAt: string | null = null;
  let dbError: string | null = null;

  const ready = await dbReady();
  if (!ready.ok) dbError = ready.reason;
  else
    try {
    await ensureSeed();
    list = await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(16);
    quota = await currentQuota();
    provider = await providerSummary();
    lastRunAt = list.find((n) => n.provider !== "ledger")?.createdAt.toISOString() ?? null;
  } catch (err) {
    dbError = describeDbError(err);
    console.error("[home]", err instanceof Error ? err.message : err);
  }

  return <Landing novels={list} quota={quota} provider={provider} lastRunAt={lastRunAt} dbError={dbError} />;
}
