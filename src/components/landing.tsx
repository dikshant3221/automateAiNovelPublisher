"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Seal } from "@/components/seal";
import { CheckoutButton } from "@/components/checkout";
import { Assistant } from "@/components/assistant";
import { PHASES } from "@/lib/strategy";
import { PLAN_ORDER, PLANS, type Quota } from "@/lib/plans";
import { SPECIMEN_CHAPTERS } from "@/lib/manuscript";
import { categoryOf } from "@/lib/categories";
import type { novels } from "@/db/schema";

type Novel = typeof novels.$inferSelect;
type ProviderSummary = {
  text: { id: string; label: string; model: string } | null;
  image: { id: string; label: string; model: string } | null;
  configured: boolean;
  envNames: string[];
};

type Props = {
  novels: Novel[];
  quota: Quota;
  provider: ProviderSummary;
  lastRunAt: string | null;
  dbError?: string | null;
};

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12, scale: 0.995 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 0.84, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="label text-verm">{n}</span>
      <span className="hairline w-10 text-ink" />
      <span className="label text-greige-dk">{children}</span>
    </div>
  );
}

/* ───────────────────────── today's slate ───────────────────────── */
type SlateState = { categories: { id: string; name: string; why: string; tropes: string[]; targetWords: number; minutesPerDay: number; parts: number; price: string; comps: string[]; shelves: string[] }[]; rows: Novel[] };

function SlateBoard({ novels, quota }: { novels: Novel[]; quota: Quota }) {
  const [slate, setSlate] = useState<SlateState | null>(null);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");

  const refresh = () =>
    fetch("/api/slate", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setSlate(d))
      .catch(() => {});

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function post(action: "create" | "advance") {
    setBusy(action);
    setMsg("");
    try {
      const res = await fetch("/api/slate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data?.message ?? "The press refused.");
        return;
      }
      setMsg(
        action === "advance"
          ? `${data.advanced?.length ?? 0} serials advanced · ${data.skipped ?? 0} skipped`
          : `${data.created ?? 0} new imprints charged to today's window`,
      );
      await refresh();
    } finally {
      setBusy("");
    }
  }

  const rows = slate?.rows ?? [];
  const cats = slate?.categories ?? [];
  const running = rows.some((r) => ["queued", "drafting", "setting", "proofing"].includes(r.status));

  return (
    <section id="slate" className="border-b border-ink/20 bg-paper">
      <div className="mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow n="I">Today&apos;s slate</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96]">
              Five shelves. Five ages. Five novels.
              <br />
              <span className="italic">Every single day.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => post("create")}
              disabled={busy !== ""}
              className="bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40"
            >
              {busy === "create" ? "Charging the press…" : "Run the day's slate"}
            </button>
            <button
              type="button"
              onClick={() => post("advance")}
              disabled={busy !== ""}
              className="border border-ink/40 px-6 py-3 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40"
            >
              {busy === "advance" ? "Advancing…" : "Advance every serial"}
            </button>
            <a
              href="/api/slate/bundle"
              className="border border-ink/40 px-6 py-3 label transition-colors hover:border-verm hover:text-verm"
            >
              ↓ Day bundle (.zip)
            </a>
            {quota.remaining < 4 ? (
              <CheckoutButton
                plan="press"
                onDone={() => window.location.reload()}
                className="bg-verm px-6 py-3 label text-paper transition-colors hover:bg-ink"
              >
                Unlock all five →
              </CheckoutButton>
            ) : null}
          </div>
        </div>

        {msg ? <p className="mt-5 border-l-2 border-verm pl-3 font-mono text-[12px] text-verm-dk">{msg}</p> : null}

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cats.length === 0
              ? [0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-[280px] border border-ink/20 bg-paper-2/50" />
              ))
            : cats.map((cat, i) => {
                const row = rows.find((r) => r.slot === i + 1);
                const state = row?.status ?? "idle";
                const ready = state === "ready";
                const isRunning = ["queued", "drafting", "setting", "proofing"].includes(state);
                return (
                  <Reveal key={cat.id} delay={i * 0.06}>
                    <article className="group flex h-full flex-col border border-ink/25 bg-paper-2/50 p-5 transition-colors hover:border-verm">
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono text-[11px] tabular-nums text-verm">SLOT {String(i + 1).padStart(2, "0")}</span>
                        <span className={`label ${ready ? "text-verm" : isRunning ? "text-ink" : "text-greige-dk"}`}>
                          {ready ? "ready" : isRunning ? "running" : "idle"}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-[26px] leading-[1.02]">{cat.name}</h3>
                      <p className="mt-2 flex-1 text-[13px] leading-[1.55] text-greige-dk">{cat.why}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {cat.tropes.slice(0, 3).map((t) => (
                          <span key={t} className="border border-ink/25 px-2 py-0.5 font-mono text-[10px] text-ink/70">
                            {t}
                          </span>
                        ))}
                      </div>

                      <dl className="mt-4 space-y-1.5 border-t border-ink/20 pt-3 font-mono text-[11px] tabular-nums text-greige-dk">
                        <div className="flex justify-between">
                          <dt>target</dt>
                          <dd className="text-ink">{cat.targetWords.toLocaleString("en-US")} w</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>30-night read</dt>
                          <dd className="text-ink">
                            {Math.round(cat.targetWords / cat.parts).toLocaleString("en-US")} w · {cat.minutesPerDay} min
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>price</dt>
                          <dd className="text-ink">{cat.price}</dd>
                        </div>
                      </dl>

                      {row ? (
                        <a
                          href={`/studio?id=${row.id}`}
                          className="mt-4 block border border-ink/35 py-2.5 text-center label transition-colors hover:border-verm hover:text-verm"
                        >
                          Open imprint {ready ? "→" : "…"}
                        </a>
                      ) : (
                        <span className="mt-4 block border border-dashed border-ink/30 py-2.5 text-center label text-greige-dk">
                          not charged yet
                        </span>
                      )}
                    </article>
                  </Reveal>
                );
              })}
        </div>

        <p className="mt-6 max-w-[86ch] text-[14px] leading-relaxed text-greige-dk">
          The slate rotates across eight shelves by day-of-year, so no two days publish the same five — and every day covers all five age
          ranges, 8–12 through 55+. Each book is planned as a{" "}
          <strong className="text-ink">30-part serial</strong>: the press sets one part a night, and a book completes cover-to-cover in thirty
          days — the length a reader actually finishes.{" "}
          {quota.plan.id === "proof"
            ? `You are on ${quota.plan.name}: ${quota.allowed} imprint every seven days. The Press opens all five slots a day.`
            : `${quota.plan.name} charges ${quota.plan.perDay} imprints a day.`}{" "}
          {running ? "Slots are charging now." : ""}
        </p>
      </div>
    </section>
  );
}

export default function Landing({ novels, quota, provider, lastRunAt, dbError }: Props) {
  const [copied, setCopied] = useState<string | null>(null);
  const latest = novels[0] ?? null;
  const chapter = latest?.chapters?.[0] ?? SPECIMEN_CHAPTERS[0];
  const proofPara = chapter.paragraphs.slice(0, 3);
  const stamp = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const copy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(null), 1600);
    });
  };

  return (
    <div className="min-h-screen">
      {/* ───────────────────────── masthead ───────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-ink/20 bg-paper/93 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1260px] items-center gap-7 px-5 md:px-8">
          <a href="/" className="flex shrink-0 items-center gap-2.5">
            <Seal className="h-6 w-6 text-verm" />
            <span className="font-display text-[20px] leading-none tracking-tight">Imprint</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {[
              ["#slate", "Slate"],
              ["#press", "The press"],
              ["#proof", "Proof"],
              ["#ledger", "Ledger"],
              ["#instruments", "Instruments"],
              ["/setup", "Setup"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="label text-greige-dk transition-colors hover:text-verm">
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-4">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] tabular-nums text-greige-dk sm:block">
              {quota.used}/{quota.allowed} · renews {quota.renewsInHrs}h
            </span>
            <a
              href="/studio"
              className="bg-ink px-4 py-2 label text-paper transition-colors hover:bg-verm"
            >
              Open studio
            </a>
          </div>
        </div>
      </header>

      {dbError ? (
        <div className="border-b border-verm-dk bg-verm text-white">
          <div className="mx-auto flex max-w-[1260px] flex-wrap items-baseline gap-x-5 gap-y-1 px-5 py-3 md:px-8">
            <span className="label shrink-0">Postgres</span>
            <span className="font-mono text-[12.5px] leading-relaxed">{dbError}</span>
          </div>
        </div>
      ) : null}

      {/* ───────────────────────── hero ───────────────────────── */}
      <section className="grain relative overflow-hidden border-b border-ink/20">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-10 px-5 pb-16 pt-12 md:grid-cols-12 md:gap-8 md:px-8 md:pb-24 md:pt-20">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label text-verm">Daily imprint</span>
              <span className="h-px w-8 bg-ink/40" />
              <span className="label text-greige-dk">
                No. {latest ? latest.dayNo : "—"} · {stamp}
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(3rem,8.6vw,7.2rem)] leading-[0.85] tracking-[-0.025em]">
              A novel a day,
              <br />
              set like a{" "}
              <span className="italic font-[600] text-verm-dk">first edition</span>.
            </h1>

            <div className="mt-8 grid max-w-[62ch] gap-5 text-[16.5px] leading-[1.62] text-ink/80 md:grid-cols-1">
              <p>
                Seven phases run inside twenty-four hours: the premise is fired and scored, a spine is bent, the line is cut, the plates are
                engraved, the ornament is drawn, the measure is set at 6 × 9 inches, and an imprint sheet comes out with the seven keywords,
                three categories and the blurb — ready to paste into KDP.
              </p>
              <p className="text-ink/65">
                Free models do the writing (Gemini, Mistral, NVIDIA NIM — routed server-side, never in the browser). A press-room typesetter does
                the rest: real pagination, real folios, black-only interior so KDP doesn&apos;t bill it as colour.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="/studio" className="bg-ink px-7 py-3.5 label text-paper transition-colors hover:bg-verm">
                Run today&apos;s imprint →
              </a>
              {latest ? (
                <a
                  href={`/api/pdf/${latest.id}?part=full`}
                  className="border border-ink/40 px-7 py-3.5 label transition-colors hover:border-verm hover:text-verm"
                >
                  Download last proof · {latest.pages} pp
                </a>
              ) : null}
              <span className="label text-greige-dk">no card required</span>
            </div>
          </div>

          {/* docket */}
          <div className="md:col-span-5">
            <div className="relative">
              <div className="border border-ink/35 bg-paper-2/70">
                <div className="flex items-center justify-between border-b border-ink/25 px-4 py-2.5">
                  <span className="label">Press docket</span>
                  <span className={`label ${latest?.status === "ready" ? "text-verm" : "text-greige-dk"}`}>
                    {latest?.status ?? "idle"}
                  </span>
                </div>
                <dl className="divide-y divide-ink/12">
                  {[
                    ["Imprint", latest ? `No. ${latest.dayNo}` : "—"],
                    ["Engine", provider.configured ? provider.text!.model : "bundled specimen"],
                    ["Words", latest ? latest.words.toLocaleString("en-US") : "—"],
                    ["Pages", latest ? `${latest.pages} @ 6×9in` : "—"],
                    ["Plan", `${quota.plan.name} · ${quota.plan.perDay}`],
                    ["Last set", lastRunAt ? new Date(lastRunAt).toLocaleString("en-GB", { timeZone: "UTC" }) : "—"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between px-4 py-2.5">
                      <dt className="label text-greige-dk">{k}</dt>
                      <dd className="font-mono text-[12.5px] tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* mini jacket */}
              <div className="absolute -bottom-10 -right-2 hidden w-[152px] rotate-[-2.4deg] shadow-[0_24px_44px_-18px_rgba(18,17,15,0.55)] sm:block md:-right-6">
                <div className="relative aspect-[2/3] overflow-hidden border border-ink/25 bg-ink">
                  <img src="images/cover.jpg" alt="Jacket artwork" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-black/70 to-transparent" />
                  <div className="relative px-3 pt-4 text-center">
                    <span className="label block text-[7px] text-white/70">Imprint</span>
                    <p className="mt-2 font-display text-[15px] leading-[1.1] text-white">{latest?.title ?? "The Cartographer of Small Hours"}</p>
                    <span className="mt-2 block h-px w-6 bg-verm" />
                    <p className="mt-2 label text-[6.5px] text-white/80">{(latest?.author ?? "R. L. Marchetti").toUpperCase()}</p>
                  </div>
                  <span className="absolute inset-x-0 bottom-0 h-1.5 bg-verm" />
                </div>
                <p className="mt-2 label text-[7.5px] text-greige-dk">Jacket · 2:3 · thumbnail-safe</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── engine strip ───────────────────────── */}
      <div className="border-b border-ink/20 bg-paper-2">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 md:px-8">
          <span className="label text-greige-dk">Routing</span>
          {provider.configured ? (
            <>
              <span className="font-mono text-[12px]">text · {provider.text!.label} / {provider.text!.model}</span>
              <span className="font-mono text-[12px] text-greige-dk">
                image · {provider.image ? `${provider.image.label} / ${provider.image.model}` : "bundled engravings"}
              </span>
              <span className="ml-auto label text-verm">live keys</span>
            </>
          ) : (
            <>
              <span className="font-mono text-[12px]">
                no key configured — running the bundled specimen manuscript (a full 8-chapter novel, typeset for real)
              </span>
              <span className="ml-auto font-mono text-[11px] text-greige-dk">{provider.envNames.slice(0, 3).join(" · ")}</span>
            </>
          )}
        </div>
      </div>

      <SlateBoard novels={novels} quota={quota} />
      <Assistant />

      {/* ───────────────────────── the press ───────────────────────── */}
      <section id="press" className="relative overflow-hidden bg-ink text-paper">
        <img src="images/press.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/94 to-ink/72" />
        <div className="grain grain-light relative mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="label text-verm-lt">II</span>
              <span className="h-px w-10 bg-paper/40" />
              <span className="label text-paper/50">The press · seven phases</span>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.95] md:col-span-6">
                Every phase carries<br />
                <span className="italic text-verm-lt">the reason it exists.</span>
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-paper/70 md:col-span-6 md:pt-3">
                A model call is not a phase — a decision is. Each of the seven stamps a strategy into the ledger: what the hook has to survive,
                where read-through collapses, why the interior has to be struck black-only. You can read all seven before you spend a credit.
              </p>
            </div>
          </Reveal>

          <div className="mt-14">
            {PHASES.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.045}>
                <article className="border-t border-paper/18 py-6">
                  <div className="grid grid-cols-[34px_1fr] gap-x-5 gap-y-3 md:grid-cols-[56px_1fr_210px_150px] md:items-baseline">
                    <span className="font-display text-[26px] leading-none text-verm-lt">{p.roman}</span>
                    <div>
                      <h3 className="font-sans text-[16px] font-semibold tracking-[-0.01em]">{p.name}</h3>
                      <p className="mt-1 label text-paper/45">{p.role}</p>
                    </div>
                    <div className="col-start-2 md:col-start-3">
                      <span className="inline-block border border-paper/30 px-2 py-1 font-mono text-[10.5px] tracking-[0.1em] text-paper/80">
                        {p.provider}
                      </span>
                    </div>
                    <span className="col-start-2 font-mono text-[10.5px] tracking-[0.1em] text-paper/45 md:col-start-4 md:text-right">
                      {p.budget}
                    </span>
                  </div>
                  <p className="mt-4 max-w-[86ch] pl-[34px] font-display text-[15.5px] italic leading-[1.6] text-paper/72 md:pl-[56px]">
                    {p.strategy}
                  </p>
                  <p className="mt-2.5 pl-[34px] font-mono text-[10.5px] tracking-[0.14em] text-verm-lt/85 md:pl-[56px]">↳ {p.artifact}</p>
                </article>
              </Reveal>
            ))}
            <div className="border-t border-paper/18" />
          </div>
        </div>
      </section>

      {/* ───────────────────────── proof spread ───────────────────────── */}
      <section id="proof" className="mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <Eyebrow n="III">The proof</Eyebrow>
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96] md:col-span-6">
              Two pages, set in
              <br />
              <span className="italic">real type.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-ink/70 md:col-span-6 md:pt-3">
              Not a screenshot of a text file. Chapters are measured by hand — forty-eight characters to the line, 11.5/17.25 leading, thirteen
              point first-line indent — then paginated so a folio can never land on the wrong page. Below: the three interior plates at 14%, 47%
              and 86% of the text block, so the Look Inside sample always opens and closes on an image.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-12 max-w-[920px] shadow-[0_40px_70px_-40px_rgba(18,17,15,0.6)]">
            <div className="flex flex-col sm:flex-row">
              {/* verso */}
              <div className="relative flex aspect-[2/3] w-full items-center justify-center border border-ink/15 bg-white px-8 sm:w-1/2">
                <div className="pointer-events-none absolute inset-4 border border-ink/70" />
                <div className="pointer-events-none absolute inset-[19px] border border-ink/30" />
                <div className="px-4 text-center">
                  <span className="mx-auto block h-px w-7 bg-ink" />
                  <p className="mt-6 font-display text-[17px] italic leading-[1.7]">{latest?.logline ?? SPECIMEN_CHAPTERS[0].paragraphs[0]}</p>
                  <span className="mx-auto mt-6 block h-px w-7 bg-ink" />
                </div>
              </div>
              {/* recto */}
              <div className="relative aspect-[2/3] w-full border border-ink/15 border-t-0 bg-white px-9 py-10 sm:w-1/2 sm:border-l-0 sm:border-t">
                <div className="text-center">
                  <span className="label text-[7.5px] text-greige-dk">Chapter</span>
                  <p className="mt-1 font-display text-[26px] leading-none">{["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][chapter.n - 1]}</p>
                  <span className="mx-auto mt-4 block h-px w-9 bg-ink" />
                  <p className="mt-3 font-display text-[15px] font-semibold">{chapter.title}</p>
                </div>
                <div className="mt-6 space-y-3 text-justify font-[Times_New_Roman,serif] text-[11.5px] leading-[1.55] text-ink/90">
                  {proofPara.map((p, i) => (
                    <p key={i} className={i > 0 ? "indent-[13px]" : ""}>
                      {i === 0 ? (
                        <>
                          <span className="font-display text-[15px] font-semibold">{p.slice(0, 4).toUpperCase()}</span>
                          {p.slice(4)}
                        </>
                      ) : (
                        p
                      )}
                    </p>
                  ))}
                </div>
                <span className="absolute inset-x-0 bottom-6 text-center font-mono text-[9px] text-greige-dk">1</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* plates */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            ["images/plate-intro.jpg", "Plate I", "Frontispiece · 14% depth"],
            ["images/plate-mid.jpg", "Plate II", "The turn · 47% depth"],
            ["images/plate-outro.jpg", "Plate III", "Closing · 86% depth"],
          ].map(([src, name, note], i) => (
            <Reveal key={name} delay={i * 0.07} className={i === 1 ? "sm:-translate-y-6" : ""}>
              <figure className="border border-ink/20 bg-white p-3">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <img src={src} alt={name} className="h-full w-full object-cover" />
                  <div className="pointer-events-none absolute inset-2 border border-ink/25" />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between">
                  <span className="label">{name}</span>
                  <span className="font-mono text-[10px] text-greige-dk">{note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────── ledger ───────────────────────── */}
      <section id="ledger" className="border-y border-ink/20 bg-paper-2">
        <div className="mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow n="IV">Production ledger</Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">
                  Every day, one more spine.
                </h2>
              </div>
              <p className="max-w-[42ch] text-sm leading-relaxed text-greige-dk">
                The house record, straight from Postgres. Rows are one calendar day apart — that cadence is the product, not a marketing
                number.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/40">
                  {["No.", "Date", "Title", "Author", "Genre", "Words", "Pp.", "Engine", ""].map((h, i) => (
                    <th
                      key={h + i}
                      className={`label pb-2.5 text-greige-dk ${i >= 5 && i <= 6 ? "text-right" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {novels.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-14 text-center">
                      <span className="font-display text-2xl text-greige-dk">The ledger is empty.</span>
                      <p className="mt-2 text-sm text-greige-dk">Run an imprint and this table fills itself.</p>
                    </td>
                  </tr>
                ) : null}
                {novels.map((n) => (
                  <tr key={n.id} className="ledger-row border-b border-ink/12 align-baseline">
                    <td className="py-3 font-mono text-[12px] tabular-nums text-verm">{String(n.dayNo).padStart(3, "0")}</td>
                    <td className="py-3 font-mono text-[11.5px] tabular-nums text-greige-dk">
                      {new Date(n.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" })}
                    </td>
                    <td className="py-3 pr-4">
                      <a href={`/studio?id=${n.id}`} className="font-display text-[17px] leading-tight hover:text-verm">
                        {n.title}
                      </a>
                    </td>
                    <td className="py-3 pr-4 text-[13px] text-ink/75">{n.author}</td>
                    <td className="py-3 pr-4 text-[13px] text-greige-dk">{n.genre}</td>
                    <td className="py-3 text-right font-mono text-[12px] tabular-nums">{n.words.toLocaleString("en-US")}</td>
                    <td className="py-3 text-right font-mono text-[12px] tabular-nums">{n.pages}</td>
                    <td className="py-3 pl-4 font-mono text-[11px] text-greige-dk">{n.provider}</td>
                    <td className="py-3 pl-4">
                      <a href={`/studio?id=${n.id}`} className="label text-verm hover:underline">
                        open →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────────────────── instruments ───────────────────────── */}
      <section id="instruments" className="border-t border-ink/20 bg-ink text-paper">
        <div className="mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="label text-verm-lt">VI</span>
                <span className="h-px w-10 bg-paper/40" />
                <span className="label text-paper/50">The instrument room</span>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96]">
                Thirty instruments,
                <br />
                <span className="italic text-verm-lt">one manuscript.</span>
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-paper/70">
              Everything below runs on the book you just made — measured, not asserted. Craft, copy, listing compliance and the publish agent,
              all in the same room.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-0 md:grid-cols-3">
            {[
              ["Craft", [
                "Premise engine, scored on a 12-word logline",
                "30-part serial spine with a turn per part",
                "Line & voice pass — filter words cut by a third",
                "Readability: Flesch ease + grade level",
                "Chapter-hook audit, last line by last line",
                "POV discipline — head-hopping detector",
                "Dialogue-tag audit, said-bookisms flagged",
                "Show-don't-tell: state-of-mind verb density",
                "Continuity: cast announced vs cast present",
                "Pacing curve across every chapter",
                "Content advisory rating for the listing",
              ]],
              ["Copy & build", [
                "Stutter-word and copy-edit sweep",
                "Spacing and quote-integrity checks",
                "Run-on and paragraph-mass limits",
                "Craft metrics: swing, adverbs, vocabulary",
                "6×9in typesetting, 11.5/17.25, black-only",
                "Hand pagination so a folio can never drift",
                "Vector ornament: frames, fleurons, headpieces",
                "Frontispiece, mid and closing plates",
                "Print-ready interior + 2:3 cover PDF",
                "Thumbnail test at Amazon's 100px",
              ]],
              ["Publish & business", [
                "Automatic KDP publish agent with job queue",
                "Day bundle: five books, one zip",
                "7-keyword validator (50 chars, no brands)",
                "3 browse-category path validator",
                "Description HTML sanitiser + word cap",
                "Price band against the 70% royalty grid",
                "Poster generator (1200×1800 SVG)",
                "Marketing kit: hooks, captions, A+, email",
                "Shelf intelligence across 8 rotating niches",
                "Quota, billing windows and plan gating",
              ]],
            ].map(([title, items]) => (
              <div key={title as string} className="border-t border-paper/25 pt-5">
                <h3 className="label text-verm-lt">{title as string}</h3>
                <ol className="mt-4 space-y-2.5">
                  {(items as string[]).map((it, i) => (
                    <li key={it} className="flex gap-3 text-[13.5px] leading-snug text-paper/75">
                      <span className="font-mono text-[10px] text-paper/35 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── plates / pricing ───────────────────────── */}
      <section id="plates" className="mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <Eyebrow n="V">Plates &amp; terms</Eyebrow>
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96] md:col-span-7">
              Pay for the cadence,
              <br />
              <span className="italic">not for the tokens.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-ink/70 md:col-span-5 md:pt-3">
              Models are free-tier and routed from the server. What you are buying is the press itself: the seven phases, the typesetter, the
              KDP sheet and one finished book every twenty-four hours.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLAN_ORDER.map((id, i) => {
            const p = PLANS[id];
            const active = quota.plan.id === p.id;
            return (
              <Reveal key={p.id} delay={i * 0.07}>
                <div
                  className={`relative flex h-full flex-col border p-6 ${
                    p.featured ? "border-ink bg-ink text-paper" : "border-ink/30 bg-paper-2/60"
                  }`}
                >
                  {p.featured ? (
                    <span className="absolute -top-3 right-5 rotate-[-4deg] border border-verm bg-verm px-3 py-1 label text-paper">
                      One a day
                    </span>
                  ) : null}

                  <span className={`label ${p.featured ? "text-paper/55" : "text-greige-dk"}`}>{p.cadence}</span>
                  <h3 className={`mt-3 font-display text-[34px] leading-none ${p.featured ? "" : ""}`}>{p.name}</h3>
                  <p className="mt-4 font-mono text-[38px] leading-none tabular-nums">
                    ${p.price}
                    <span className={`ml-1 font-sans text-[11px] tracking-widest ${p.featured ? "text-paper/50" : "text-greige-dk"}`}>
                      {p.price ? "/ MONTH" : ""}
                    </span>
                  </p>
                  <p className={`mt-4 text-[14px] leading-relaxed ${p.featured ? "text-paper/75" : "text-ink/70"}`}>{p.blurb}</p>

                  <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-5 text-[13.5px] ${p.featured ? "border-paper/25" : "border-ink/20"}`}>
                    {p.lines.map((l) => (
                      <li key={l} className="flex gap-3">
                        <span className={`mt-[7px] h-1 w-1 shrink-0 ${p.featured ? "bg-verm-lt" : "bg-verm"}`} />
                        <span className={p.featured ? "text-paper/85" : "text-ink/80"}>{l}</span>
                      </li>
                    ))}
                  </ul>

                  {active ? (
                    <a href="/studio" className={`mt-6 block border px-5 py-3 text-center label ${p.featured ? "border-paper/40 text-paper" : "border-ink/40"}`}>
                      Current plan
                    </a>
                  ) : p.price === 0 ? (
                    <a href="/studio" className="mt-6 block border border-ink/40 px-5 py-3 text-center label hover:border-verm hover:text-verm">
                      Start on Proof
                    </a>
                  ) : (
                    <CheckoutButton
                      plan={p.id}
                      onDone={() => window.location.reload()}
                      className={`mt-6 block w-full px-5 py-3 text-center label transition-colors ${
                        p.featured ? "bg-verm text-paper hover:bg-paper hover:text-ink" : "bg-ink text-paper hover:bg-verm"
                      }`}
                    >
                      Take {p.name}
                    </CheckoutButton>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 border border-ink/25 bg-paper-2/60 p-6 md:flex md:items-start md:gap-10">
            <div className="label shrink-0 text-verm">Publishing, honestly</div>
            <div className="mt-3 grid gap-4 text-[14px] leading-relaxed text-ink/75 md:mt-0 md:grid-cols-2">
              <p>
                Amazon exposes <strong>no public KDP upload API</strong> — no bot can legally publish on your behalf. So the seventh phase
                produces a hand-off package instead: interior PDF, 2:3 cover, and a sheet with the blurb, seven keywords and three categories,
                every field one click from your clipboard.
              </p>
              <p>
                Kindle eBooks take EPUB or DOCX, not PDF; the PDF here is the <strong>print interior</strong> for a 6 × 9 paperback, which is
                exactly what KDP&apos;s file checker wants — black-only, no fills, 0.25 in minimum margins.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────────────────── colophon ───────────────────────── */}
      <footer className="grain bg-ink text-paper">
        <div className="mx-auto max-w-[1260px] px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Seal className="h-24 w-24 text-paper/85" />
              <p className="mt-5 max-w-[34ch] font-display text-[17px] italic leading-relaxed text-paper/70">
                “The line is where the town believes it is.”
              </p>
            </div>

            <div className="md:col-span-4">
              <span className="label text-verm-lt">Keys</span>
              <p className="mt-4 text-[14px] leading-relaxed text-paper/65">
                Set any one of these server-side and the press stops using the specimen manuscript. Nothing is exposed to the browser.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {provider.envNames.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => copy(k, k)}
                    className="border border-paper/25 px-2.5 py-1.5 font-mono text-[11px] text-paper/80 transition-colors hover:border-verm hover:text-verm-lt"
                  >
                    {copied === k ? "copied ✓" : k}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <span className="label text-verm-lt">Colophon</span>
              <ul className="mt-4 space-y-2 font-mono text-[12px] text-paper/65">
                <li>type · Bodoni Moda · Archivo · IBM Plex Mono</li>
                <li>interior · Times 11.5/17.25 on 6 × 9 in</li>
                <li>engine · Next.js · Drizzle · PostgreSQL</li>
                <li>models · Gemini · Mistral · NVIDIA NIM</li>
                <li>cadence · {quota.plan.perDay} · {quota.plan.name}</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="label text-paper/45">© {new Date().getFullYear()} Imprint — the daily novel press</span>
            <span className="label text-paper/45">No. {latest ? latest.dayNo : "—"} · set &amp; proofed in seven phases</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
