import { db, dbStatus } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({
      ok: true,
      database: "connected",
      configured: dbStatus.configured,
      source: dbStatus.source,
    });
  } catch (err) {
    return Response.json(
      {
        ok: false,
        database: "unavailable",
        configured: dbStatus.configured,
        source: dbStatus.source,
        hint: dbStatus.hint,
        error: err instanceof Error ? err.message.slice(0, 300) : String(err),
      },
      { status: 503 },
    );
  }
}
