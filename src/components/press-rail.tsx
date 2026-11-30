"use client";

import { useEffect, useState } from "react";

export function PressRail() {
  const [day, setDay] = useState<number | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    // one light request for the running folio; degrades silently offline
    fetch("/api/novel")
      .then((r) => r.json())
      .then((d) => {
        if (typeof d?.novels?.[0]?.dayNo === "number") setDay(d.novels[0].dayNo);
        if (d?.running) setLive(true);
      })
      .catch(() => {});
  }, []);

  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();

  return (
    <aside className="fixed left-0 top-0 bottom-0 z-40 hidden w-14 flex-col items-center justify-between border-r border-ink/20 bg-paper py-5 md:flex">
      <div className="flex flex-col items-center gap-3">
        <span className="block h-2.5 w-2.5 rounded-full" style={{ background: live ? "var(--color-verm)" : "#c8bda9" }} />
        <span className="text-[9px] font-medium tracking-[0.2em] text-greige-dk">{today.slice(0, 6)}</span>
      </div>

      <div className="[writing-mode:vertical-rl] rotate-180 font-mono text-[10px] uppercase tracking-[0.52em] text-greige-dk">
        Imprint — the daily novel press
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] tabular-nums text-verm">{day ? String(day).padStart(3, "0") : "———"}</span>
        <span className="block h-6 w-px bg-ink/25" />
      </div>
    </aside>
  );
}
