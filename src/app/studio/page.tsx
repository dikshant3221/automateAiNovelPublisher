import { desc } from "drizzle-orm";
import { db, dbReady, describeDbError } from "@/db";
import { novels } from "@/db/schema";
import { ensureSeed } from "@/lib/pipeline";
import { planOf, quotaOf } from "@/lib/plans";
import { currentQuota } from "@/lib/quota";
import { providerSummary } from "@/lib/providers";
import Studio from "@/components/studio";

export const dynamic = "force-dynamic";
export const metadata = { title: "Studio" };

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  let list: (typeof novels.$inferSelect)[] = [];
  let quota = quotaOf(planOf("proof"), 0);
  let provider = await providerSummary();
  let dbError: string | null = null;

  const ready = await dbReady();
  if (!ready.ok) dbError = ready.reason;
  else
    try {
    await ensureSeed();
    list = await db.select().from(novels).orderBy(desc(novels.createdAt)).limit(16);
    quota = await currentQuota();
    provider = await providerSummary();
  } catch (err) {
    dbError = describeDbError(err);
    console.error("[studio]", err instanceof Error ? err.message : err);
  }

  return <Studio initialId={id ?? null} novels={list} quota={quota} provider={provider} dbError={dbError} />;
}
