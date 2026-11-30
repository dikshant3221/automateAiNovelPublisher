"use client";

import { useState } from "react";
import { CATEGORIES, type Category } from "@/lib/categories";
import { AGE_BANDS, type AgeBand } from "@/lib/ages";

export type SlotConfig = {
  slot: number;
  categoryId: string;
  ageBand: string;
  customTitle: string;
};

type Props = {
  initial: SlotConfig[];
  onRun: (slots: SlotConfig[]) => void;
  busy: boolean;
};

const CAT_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const BAND_BY_ID = Object.fromEntries(AGE_BANDS.map((b) => [b.id, b]));

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="inline-block px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white"
      style={{ background: color }}
    >
      {children}
    </span>
  );
}

const AGE_COLORS: Record<string, string> = {
  middle: "#7C4700",
  ya: "#003566",
  na: "#9B2D7F",
  adult: "#1B4332",
  mature: "#1A1A2E",
};

export function ShelfPicker({ initial, onRun, busy }: Props) {
  const [open, setOpen] = useState(false);
  const [slots, setSlots] = useState<SlotConfig[]>(
    initial.length === 5
      ? initial
      : [1, 2, 3, 4, 5].map((s) => ({
          slot: s,
          categoryId: initial[s - 1]?.categoryId || CATEGORIES[(s * 3) % CATEGORIES.length].id,
          ageBand: initial[s - 1]?.ageBand || AGE_BANDS[s - 1].id,
          customTitle: initial[s - 1]?.customTitle || "",
        })),
  );

  function update(slot: number, field: keyof SlotConfig, value: string) {
    setSlots((prev) => prev.map((s) => (s.slot === slot ? { ...s, [field]: value } : s)));
  }

  const usedCategories = slots.map((s) => s.categoryId);

  return (
    <>
      {/* collapsed trigger */}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 border border-dashed border-ink/40 px-4 py-2 label text-greige-dk transition-colors hover:border-verm hover:text-verm"
        >
          <span>⚙</span> Customise today&apos;s 5 shelves
        </button>
      ) : (
        <div className="w-full border border-ink/30 bg-white/80 shadow-sm">
          {/* header */}
          <div className="flex items-center justify-between border-b border-ink/20 bg-paper-2 px-4 py-3">
            <span className="label">Pick your 5 shelves for today</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="label text-greige-dk hover:text-verm"
            >
              Close ✕
            </button>
          </div>

          {/* slot rows */}
          <div className="divide-y divide-ink/10">
            {slots.map((s) => {
              const cat: Category = CAT_BY_ID[s.categoryId] ?? CATEGORIES[0];
              const band: AgeBand = BAND_BY_ID[s.ageBand] ?? AGE_BANDS[s.slot - 1];
              return (
                <div key={s.slot} className="flex flex-wrap items-start gap-3 px-4 py-4">
                  {/* slot badge */}
                  <span className="mt-1 w-10 shrink-0 font-mono text-[11px] tabular-nums text-verm">
                    SLOT {String(s.slot).padStart(2, "0")}
                  </span>

                  {/* shelf picker */}
                  <div className="flex flex-1 flex-col gap-1 basis-[220px]">
                    <span className="label text-greige-dk">Shelf / Genre</span>
                    <select
                      value={s.categoryId}
                      onChange={(e) => update(s.slot, "categoryId", e.target.value)}
                      className="border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                          {usedCategories.filter((x) => x === c.id).length > 1 ? " (used)" : ""}
                        </option>
                      ))}
                    </select>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cat.tropes.slice(0, 3).map((t) => (
                        <span key={t} className="border border-ink/20 px-1.5 py-0.5 font-mono text-[9px] text-greige-dk">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* age range picker */}
                  <div className="flex flex-col gap-1 basis-[160px]">
                    <span className="label text-greige-dk">Age range</span>
                    <select
                      value={s.ageBand}
                      onChange={(e) => update(s.slot, "ageBand", e.target.value)}
                      className="border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm"
                    >
                      {AGE_BANDS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} ({b.range})
                        </option>
                      ))}
                    </select>
                    <Badge color={AGE_COLORS[band.id] ?? "#666"}>{band.name} · {band.range}</Badge>
                  </div>

                  {/* optional custom title */}
                  <div className="flex flex-col gap-1 flex-1 basis-[200px]">
                    <span className="label text-greige-dk">Custom title (optional)</span>
                    <input
                      value={s.customTitle}
                      onChange={(e) => update(s.slot, "customTitle", e.target.value)}
                      placeholder="Leave blank for AI to name it"
                      className="border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm"
                    />
                  </div>

                  {/* shelf summary */}
                  <div className="basis-full pl-10 text-[12px] leading-relaxed text-greige-dk">
                    <strong className="text-ink">{cat.name}</strong> — {cat.why.slice(0, 110)}…
                    <span className="ml-2 text-verm">comps: {cat.comps.join(", ")}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* duplicates warning */}
          {new Set(usedCategories).size < 5 ? (
            <p className="border-t border-foil/40 bg-foil/10 px-4 py-2 text-[12px] text-verm-dk">
              Two slots share the same shelf — the AI will write different stories for each, but it is better to pick different genres.
            </p>
          ) : null}

          {/* run */}
          <div className="flex items-center gap-3 border-t border-ink/20 px-4 py-4">
            <button
              type="button"
              onClick={() => { onRun(slots); setOpen(false); }}
              disabled={busy}
              className="bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40"
            >
              {busy ? "Creating novels…" : "Run with these 5 shelves"}
            </button>
            <span className="text-[12px] text-greige-dk">
              Each slot = one complete 50,000-word novel, different genre, different age range.
            </span>
          </div>
        </div>
      )}
    </>
  );
}
