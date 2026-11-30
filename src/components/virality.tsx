"use client";

import { useEffect, useState } from "react";
import type { novels } from "@/db/schema";
import type { Category } from "@/lib/categories";
import { postingSlot, scoreHook, scoreTitle, shelfTrends } from "@/lib/trends";

type Novel = typeof novels.$inferSelect;
type Variant = { text: string; score: number };
type Res = {
  source: "model" | "local";
  titles: Variant[];
  hooks: Variant[];
  trends: { id: string; name: string; why: string; platform: string; strength: number }[];
  slot: { best: string; today: string; why: string };
};

const BAND: Record<string, string> = { viral: "text-verm", good: "text-foil", weak: "text-greige-dk" };

/** The launch desk: what the shelf is moving, and how the book scores on it. */
export function ViralityDesk({ novel, cat }: { novel: Novel | null; cat: Category }) {
  const [res, setRes] = useState<Res | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [err, setErr] = useState("");

  const hook = novel ? scoreHook((novel.logline.split(".")[0] ?? "") + ".", cat) : null;
  const title = novel ? scoreTitle(novel.title) : null;
  const trends = res?.trends ?? shelfTrends(cat).slice(0, 4);
  // computed after mount only: server and browser can sit in different time
  // zones, and a weekday rendered twice must never disagree
  const [localSlot, setLocalSlot] = useState<Res["slot"] | null>(null);
  useEffect(() => setLocalSlot(postingSlot()), []);
  const slot = res?.slot ?? localSlot;

  async function generate() {
    if (!novel) return;
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/trends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ novelId: novel.id }),
      });
      const d = await r.json();
      if (!r.ok) {
        setErr(String(d?.error ?? "Variant generation failed."));
        return;
      }
      setRes(d);
    } finally {
      setBusy(false);
    }
  }

  const copy = (k: string, v: string) => {
    navigator.clipboard?.writeText(v).then(() => {
      setCopied(k);
      setTimeout(() => setCopied(null), 1400);
    });
  };

  return (
    <section className="mt-5 border border-ink/25 bg-white/50">
      <header className="flex items-center justify-between border-b border-ink/25 bg-paper-2 px-4 py-2.5">
        <span className="label">Virality desk</span>
        <button
          type="button"
          onClick={generate}
          disabled={!novel || busy}
          className="border border-ink/40 px-3 py-1 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40"
        >
          {busy ? "Writing variants…" : res ? `Regenerate · ${res.source}` : "Write title & hook variants"}
        </button>
      </header>

      <div className="space-y-5 p-4">
        {err ? <p className="border-l-2 border-verm pl-3 text-[13px] text-verm-dk">{err}</p> : null}

        {/* scores on the current copy */}
        <div className="grid gap-3 sm:grid-cols-2">
          {title ? (
            <div className="border border-ink/20 p-3">
              <div className="flex items-baseline justify-between">
                <span className="label text-greige-dk">Title at 100 px</span>
                <span className={`font-mono text-[13px] ${BAND[title.band]}`}>{title.score}/{title.max}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {title.signals.map((s) => (
                  <li key={s.label} className="flex gap-2 text-[12px] leading-snug">
                    <span className={s.ok ? "text-verm" : "text-greige"}>{s.ok ? "✓" : "·"}</span>
                    <span className="text-greige-dk">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {hook ? (
            <div className="border border-ink/20 p-3">
              <div className="flex items-baseline justify-between">
                <span className="label text-greige-dk">First line of the blurb</span>
                <span className={`font-mono text-[13px] ${BAND[hook.band]}`}>{hook.score}/{hook.max}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {hook.signals.map((s) => (
                  <li key={s.label} className="flex gap-2 text-[12px] leading-snug">
                    <span className={s.ok ? "text-verm" : "text-greige"}>{s.ok ? "✓" : "·"}</span>
                    <span className="text-greige-dk">{s.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* ranked variants */}
        {res && (res.titles.length || res.hooks.length) ? (
          <div className="space-y-3 border-t border-ink/20 pt-4">
            <span className="label text-verm">Ranked variants · {res.source === "model" ? "written by the model" : "local, no key"}</span>
            {res.hooks.length ? (
              <div>
                <span className="label text-greige-dk">Hooks</span>
                <ul className="mt-1.5 space-y-1.5">
                  {res.hooks.map((h, i) => (
                    <li key={h.text + i}>
                      <button
                        type="button"
                        onClick={() => copy(`h${i}`, h.text)}
                        className="flex w-full items-start gap-2 border border-ink/15 px-2.5 py-2 text-left transition-colors hover:border-verm"
                      >
                        <span className="font-mono text-[10px] text-verm">{h.score}</span>
                        <span className="flex-1 text-[12.5px] leading-snug">{h.text}</span>
                        <span className="label text-greige-dk">{copied === `h${i}` ? "✓" : "copy"}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {res.titles.length ? (
              <div>
                <span className="label text-greige-dk">Titles</span>
                <ul className="mt-1.5 space-y-1.5">
                  {res.titles.map((t, i) => (
                    <li key={t.text + i}>
                      <button
                        type="button"
                        onClick={() => copy(`t${i}`, t.text)}
                        className="flex w-full items-start gap-2 border border-ink/15 px-2.5 py-2 text-left transition-colors hover:border-verm"
                      >
                        <span className="font-mono text-[10px] text-verm">{t.score}</span>
                        <span className="flex-1 text-[12.5px] leading-snug">{t.text}</span>
                        <span className="label text-greige-dk">{copied === `t${i}` ? "✓" : "copy"}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* shelf signals */}
        <div className="border-t border-ink/20 pt-4">
          <span className="label text-greige-dk">Moving on this shelf · {cat.name}</span>
          <ul className="mt-2 space-y-2.5">
            {trends.map((t) => (
              <li key={t.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold tracking-tight">{t.name}</span>
                  <span className="font-mono text-[10px] text-verm">{"●".repeat(t.strength)}</span>
                </div>
                <p className="text-[12px] leading-snug text-greige-dk">{t.why}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* timing */}
        {slot ? (
          <div className="border-t border-ink/20 pt-4">
            <span className="label text-greige-dk">Release slot</span>
            <p className="mt-1.5 text-[13px] leading-snug">
              <strong>{slot.best}</strong> <span className="text-greige-dk">· today is {slot.today}</span>
            </p>
            <p className="mt-1 text-[12px] leading-snug text-greige-dk">{slot.why}</p>
          </div>
        ) : null}

        <p className="border-t border-ink/15 pt-3 text-[12px] leading-relaxed text-greige-dk">
          Shelf signals are curated, not live telemetry — strength is our editorial read of each platform. Every score on this panel is computed
          from your own text.
        </p>
      </div>
    </section>
  );
}
