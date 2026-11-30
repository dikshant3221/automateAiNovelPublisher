"use client";

import { useCallback, useEffect, useState } from "react";

type Check = { id: string; label: string; state: "ok" | "warn" | "fail"; detail: string; fix?: string; repairable?: string };
type Diagnosis = { checks: Check[]; summary: { ok: number; warn: number; fail: number }; generatedAt: string };

const DOT: Record<string, string> = { ok: "bg-verm", warn: "bg-foil", fail: "bg-ink" };

export function DoctorPanel() {
  const [diag, setDiag] = useState<Diagnosis | null>(null);
  const [actions, setActions] = useState<string[]>([]);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");

  const load = useCallback(() => {
    fetch("/api/doctor", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => !d.error && setDiag(d))
      .catch(() => setErr("The Doctor could not be reached."));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function repair() {
    setBusy("repair");
    setErr("");
    try {
      const res = await fetch("/api/doctor", { method: "POST" });
      const d = await res.json();
      if (!res.ok) {
        setErr(String(d?.error ?? "Repair failed."));
        return;
      }
      setActions(d.actions ?? []);
      setDiag(d.diagnosis ?? null);
    } finally {
      setBusy("");
    }
  }

  const repairable = diag?.checks.filter((c) => c.repairable).length ?? 0;

  return (
    <div className="border border-ink/30 bg-white/60">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/25 bg-paper-2 px-5 py-3">
        <span className="label">Doctor · live diagnosis</span>
        <div className="flex items-center gap-3">
          {diag ? (
            <span className="font-mono text-[11px] tabular-nums text-greige-dk">
              <span className="text-verm">{diag.summary.ok} ok</span> · {diag.summary.warn} warn · {diag.summary.fail} fail
            </span>
          ) : null}
          <button
            type="button"
            onClick={load}
            disabled={busy !== ""}
            className="border border-ink/40 px-3 py-1.5 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40"
          >
            Re-scan
          </button>
          <button
            type="button"
            onClick={repair}
            disabled={busy !== "" || repairable === 0}
            className="bg-ink px-3 py-1.5 label text-paper transition-colors hover:bg-verm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy === "repair" ? "Repairing…" : repairable ? `Repair ${repairable} thing${repairable > 1 ? "s" : ""}` : "Nothing to repair"}
          </button>
        </div>
      </header>

      <ul className="divide-y divide-ink/12">
        {(diag?.checks ?? []).map((c) => (
          <li key={c.id} className="flex gap-3 px-5 py-3.5">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${DOT[c.state]}`} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14px] font-semibold tracking-tight">{c.label}</span>
                <span className="label text-greige-dk">{c.state}</span>
              </div>
              <p className="mt-0.5 text-[13px] leading-snug text-ink/75">{c.detail}</p>
              {c.fix ? <p className="mt-1 text-[13px] leading-snug text-verm-dk">{c.fix}</p> : null}
            </div>
          </li>
        ))}
        {!diag && !err ? <li className="px-5 py-6 text-[13px] text-greige-dk">Reading the machine…</li> : null}
      </ul>

      {err ? <p className="border-t border-ink/20 px-5 py-3 text-[13px] text-verm-dk">{err}</p> : null}

      {actions.length ? (
        <div className="border-t border-ink/25 bg-ink px-5 py-4">
          <span className="label text-verm-lt">Repair log</span>
          <ul className="mt-2 space-y-1.5 font-mono text-[11.5px] leading-relaxed text-paper/85">
            {actions.map((a, i) => (
              <li key={i}>▸ {a}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
