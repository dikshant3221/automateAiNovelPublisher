"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PHASES } from "@/lib/strategy";
import { GENRES, SPECIMEN_CHAPTERS, SPECIMEN_META } from "@/lib/manuscript";
import { categoryOf, readingPlan, CATEGORIES, type Category } from "@/lib/categories";
import { AGE_BANDS, ageBandOf, bandForSlot } from "@/lib/ages";
import { analysePro } from "@/lib/analysis";

type Job = {
  id: string;
  novelId: string;
  status: string;
  transport: string;
  mode: string;
  files: string[];
  error: string | null;
  log: { t: string; level: string; msg: string }[];
};

const JOB_ACTIVE = ["queued", "preparing", "uploading", "metadata"];
const jobColor = (s: string) =>
  s === "failed" ? "text-verm" : s === "review" ? "text-verm" : s === "held" ? "text-foil" : JOB_ACTIVE.includes(s) ? "text-ink" : "text-greige-dk";
import type { Quota } from "@/lib/plans";
import { CheckoutButton } from "@/components/checkout";
import { Assistant } from "@/components/assistant";
import { ViralityDesk } from "@/components/virality";
import { ShelfPicker, type SlotConfig } from "@/components/shelf-picker";
import { Seal } from "@/components/seal";
import type { novels } from "@/db/schema";

type Novel = typeof novels.$inferSelect;
type Log = {
  id: string;
  phase: number;
  label: string;
  status: string;
  provider: string;
  artifact: string;
  note: string;
  ms: number;
};
type Detail = { novel: Novel; logs: Log[]; complete: boolean } | null;

type ProviderSummary = {
  text: { id: string; label: string; model: string } | null;
  image: { id: string; label: string; model: string } | null;
  configured: boolean;
  envNames: string[];
};

type Props = {
  initialId: string | null;
  novels: Novel[];
  quota: Quota;
  provider: ProviderSummary;
  dbError?: string | null;
};

const ROMAN = (n: number) => ["I", "II", "III", "IV", "V", "VI", "VII"][n - 1] ?? String(n);
const RUNNING = ["queued", "drafting", "setting", "proofing"];
const STATE_COLOR: Record<string, string> = { good: "bg-verm", ok: "bg-foil", weak: "bg-greige" };

function Panel({
  title,
  right,
  children,
  className = "",
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`border border-ink/25 bg-white/50 ${className}`}>
      <header className="flex items-center justify-between border-b border-ink/25 bg-paper-2 px-4 py-2.5">
        <span className="label">{title}</span>
        {right}
      </header>
      {children}
    </section>
  );
}

export default function Studio({ initialId, novels: initialNovels, quota, provider, dbError }: Props) {
  const reduce = useReducedMotion();
  const [list, setList] = useState<Novel[]>(initialNovels);
  const [novelId, setNovelId] = useState<string | null>(initialId);
  const [detail, setDetail] = useState<Detail>(null);
  const [quotaState, setQuota] = useState<Quota>(quota);
  const [slate, setSlate] = useState<{ categories: Category[]; rows: Novel[] } | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [customBusy, setCustomBusy] = useState(false);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState(GENRES[0]);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [openPhase, setOpenPhase] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const refreshList = useCallback(() => {
    fetch("/api/novel", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        if (Array.isArray(d.novels)) setList(d.novels);
        if (d.quota) setQuota(d.quota);
        return d;
      })
      .catch(() => undefined);
  }, []);

  const refreshSlate = useCallback(() => {
    fetch("/api/slate", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setSlate(d);
        if (d?.quota) setQuota(d.quota);
      })
      .catch(() => undefined);
  }, []);

  /* ---- publish agent ---- */
  const refreshJobs = useCallback(() => {
    fetch("/api/kdp", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setJobs((d.jobs ?? []) as Job[]))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    refreshJobs();
  }, [refreshJobs]);

  useEffect(() => {
    if (!jobs.some((j) => JOB_ACTIVE.includes(j.status))) return;
    const iv = setInterval(refreshJobs, 1400);
    return () => clearInterval(iv);
  }, [jobs, refreshJobs]);

  async function publishNow(retry = false) {
    if (!novelId) return;
    setBusy("publish");
    setErr("");
    try {
      const res = await fetch("/api/kdp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ novelId, retry: retry ? "1" : undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data?.error ?? "The publish agent would not start.");
        return;
      }
      await refreshJobs();
    } finally {
      setBusy("");
    }
  }

  /* ---- bootstrap ---- */
  useEffect(() => {
    refreshSlate();
    if (initialId) return;
    fetch("/api/novel")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.novels)) setList(d.novels);
        if (d.quota) setQuota(d.quota);
        setNovelId((cur) => cur ?? d.running?.id ?? d.novels?.[0]?.id ?? null);
      })
      .catch(() => setNovelId((cur) => cur ?? initialNovels[0]?.id ?? null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- auto-refresh slate while any slot is cooking ---- */
  useEffect(() => {
    const rows = slate?.rows ?? [];
    const anyCooking = rows.some((r) => RUNNING.includes(r.status));
    if (!anyCooking) return;
    const iv = setInterval(() => {
      refreshSlate();
      refreshList();
    }, 2500);
    return () => clearInterval(iv);
  }, [slate, refreshSlate, refreshList]);

  /* ---- poll the press while it stamps ---- */
  const load = useCallback(async (id: string) => {
    try {
      const r = await fetch(`/api/novel/${id}`, { cache: "no-store" });
      if (!r.ok) return undefined;
      const d = (await r.json()) as { novel: Novel; logs: Log[]; complete: boolean };
      setDetail(d);
      return d;
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    if (!novelId) return;
    let alive = true;
    let iv: ReturnType<typeof setInterval> | undefined;

    const tick = async () => {
      const d = await load(novelId);
      if (!alive || !d) return;
      const done = d.complete || d.novel.status === "ready" || d.novel.status === "error";
      if (done) {
        if (iv) clearInterval(iv);
        iv = undefined;
        refreshList();
        refreshSlate();
      }
    };

    tick();
    iv = setInterval(tick, 900);
    timer.current = iv;
    return () => {
      alive = false;
      if (iv) clearInterval(iv);
    };
  }, [novelId, load, refreshList, refreshSlate]);

  const novel = detail?.novel ?? list.find((n) => n.id === novelId) ?? null;
  const logs = detail?.logs ?? [];
  const status = novel?.status ?? "idle";
  const isRunning = RUNNING.includes(status);
  const chapters = novel?.chapters?.length ? novel.chapters : SPECIMEN_CHAPTERS;
  const meta = novel?.meta ?? SPECIMEN_META;
  const cat = categoryOf(novel?.categoryId);
  const plan = readingPlan(cat);
  const craft = novel?.craft;
  const kit = novel?.kit;

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setBusy("run");
    setErr("");
    try {
      const res = await fetch("/api/novel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, genre }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data?.message ?? "The press refused the run.");
        if (data?.quota) setQuota(data.quota);
        return;
      }
      setDetail(null);
      setQuota(data.quota);
      setNovelId(data.novel.id);
      setList((l) => [data.novel, ...l]);
      setTitle("");
      refreshSlate();
      window.history.replaceState(null, "", `/studio?id=${data.novel.id}`);
    } finally {
      setBusy("");
    }
  }

  async function runSlate() {
    setBusy("slate");
    setErr("");
    try {
      const res = await fetch("/api/slate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data?.message ?? "The slate was refused.");
        if (data?.quota) setQuota(data.quota);
        return;
      }
      if (data.rows?.length) setNovelId(data.rows[0].id);
      refreshSlate();
      refreshList();
    } finally {
      setBusy("");
    }
  }

  async function runCustomSlate(slots: SlotConfig[]) {
    setCustomBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/slate/custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slots }),
      });
      const data = await res.json();
      if (!res.ok) { setErr(data?.error ?? "Custom slate failed."); return; }
      if (data.rows?.length) setNovelId(data.rows[0].id);
      refreshSlate();
      refreshList();
    } finally {
      setCustomBusy(false);
    }
  }

  async function continueOne() {
    // No-op: novels are written complete in one pass, nothing to continue.
    if (!novelId) return;
    setBusy("continue");
    setErr("");
    try {
      await load(novelId);
      refreshSlate();
    } finally {
      setBusy("");
    }
  }

  const copy = (k: string, v: string) => {
    navigator.clipboard?.writeText(v).then(() => {
      setCopied(k);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  const field = (k: string, v: string) => (
    <button
      key={k}
      type="button"
      onClick={() => copy(k, v)}
      className="group flex w-full items-start gap-3 border-b border-ink/12 px-4 py-2.5 text-left transition-colors hover:bg-verm/6"
    >
      <span className="label w-[74px] shrink-0 pt-0.5 text-greige-dk">{k}</span>
      <span className="flex-1 break-words text-[13px] leading-snug group-hover:text-verm-dk">{v}</span>
      <span className="label shrink-0 pt-0.5 text-greige-dk group-hover:text-verm">{copied === k ? "✓" : "copy"}</span>
    </button>
  );

  const slateRows = slate?.rows ?? [];
  const slateCats = slate?.categories ?? [];
  const pro = useMemo(() => (novel ? analysePro(novel, cat) : null), [novel, cat]);
  const myJobs = jobs.filter((j) => j.novelId === novelId);
  const activeJob = myJobs.find((j) => JOB_ACTIVE.includes(j.status));
  const lastJob = myJobs[0];
  const fails = pro ? pro.findings.filter((f) => f.state === "fail").length : 0;
  const warns = pro ? pro.findings.filter((f) => f.state === "warn").length : 0;

  return (
    <div className="min-h-screen">
      {/* header */}
      <header className="sticky top-0 z-30 border-b border-ink/25 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-5 px-4 md:px-7">
          <a href="/" className="flex items-center gap-2.5">
            <Seal className="h-6 w-6 text-verm" />
            <span className="font-display text-[19px] leading-none">Imprint</span>
          </a>
          <span className="label hidden text-greige-dk sm:block">Studio</span>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden font-mono text-[11px] tabular-nums text-greige-dk md:block">
              {quotaState.used}/{quotaState.allowed} this {quotaState.plan.windowDays === 1 ? "day" : "week"} · {quotaState.plan.name}
            </span>
            {quotaState.remaining === 0 ? (
              <CheckoutButton
                plan="press"
                onDone={() => window.location.reload()}
                className="bg-verm px-4 py-2 label text-paper hover:bg-ink"
              >
                Unlock the full slate
              </CheckoutButton>
            ) : (
              <span className="label text-verm">{quotaState.remaining} left</span>
            )}
          </div>
        </div>
      </header>

      {dbError ? (
        <div className="border-b border-verm-dk bg-verm text-white">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline gap-x-5 gap-y-1 px-4 py-3 md:px-7">
            <span className="label shrink-0">Postgres</span>
            <span className="font-mono text-[12.5px] leading-relaxed">{dbError}</span>
          </div>
        </div>
      ) : null}

      {/* ── today's five slots ── */}
      <div className="border-b border-ink/20 bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-7">
          {/* action bar */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <button
              type="button"
              onClick={runSlate}
              disabled={busy !== ""}
              className="bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40"
            >
              {busy === "slate" ? "Creating 5 novels…" : "Run the day's slate — 5 novels"}
            </button>
            <a href="/api/slate/bundle" className="border border-ink/40 px-5 py-3 label transition-colors hover:border-verm hover:text-verm">
              ↓ Day bundle (.zip)
            </a>
            <span className="ml-auto font-mono text-[11px] text-greige-dk">
              {slateRows.length}/5 novels today
            </span>
          </div>

          {/* custom shelf picker */}
          <ShelfPicker
            initial={[1, 2, 3, 4, 5].map((i) => ({
              slot: i,
              categoryId: (slateCats[i - 1] as Category | undefined)?.id ?? CATEGORIES[(i * 3) % CATEGORIES.length].id,
              ageBand: AGE_BANDS[i - 1].id,
              customTitle: "",
            }))}
            onRun={runCustomSlate}
            busy={customBusy || busy !== ""}
          />

          {/* five slot cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {(slateCats.length ? slateCats : AGE_BANDS.map((_, i) => ({ id: `empty-${i}`, name: "—" }))).map((c, i) => {
              const row = slateRows.find((r) => r.slot === i + 1);
              const st = row?.status ?? "idle";
              const on = row?.id === novelId;
              const cooking = RUNNING.includes(st);
              const ready = st === "ready";
              const ageLabel = row?.ageBand ? ageBandOf(row.ageBand) : bandForSlot(i);

              return (
                <button
                  key={c.id + i}
                  type="button"
                  onClick={() => {
                    if (row) {
                      setNovelId(row.id);
                      setDetail(null);
                      window.history.replaceState(null, "", `/studio?id=${row.id}`);
                    }
                  }}
                  className={`w-full border p-4 text-left transition-all ${
                    on
                      ? "border-verm bg-white shadow-sm"
                      : ready
                        ? "border-ink/30 bg-white/80 hover:border-verm"
                        : cooking
                          ? "border-ink/30 bg-white/60"
                          : "border-dashed border-ink/25 bg-white/30"
                  }`}
                >
                  {/* header row */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tabular-nums text-verm">
                      SLOT {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`label ${
                      ready ? "text-verm" : cooking ? "running-dot text-ink" : st === "error" ? "text-verm-dk" : "text-greige-dk"
                    }`}>
                      {cooking ? "cooking…" : st}
                    </span>
                  </div>

                  {/* shelf + age */}
                  <p className="mt-2 font-display text-[18px] leading-tight">{slateCats.length ? (c as Category).name : "—"}</p>
                  <span className="mt-1 inline-block border border-ink/25 px-1.5 py-0.5 font-mono text-[9px] text-greige-dk">
                    {ageLabel.name} · {ageLabel.range}
                  </span>

                  {/* novel details if exists */}
                  {row ? (
                    <div className="mt-3 space-y-1.5">
                      <p className="text-[14px] font-semibold leading-snug">{row.title}</p>
                      <p className="text-[12px] text-greige-dk">{row.author}</p>

                      {/* word progress bar */}
                      <div className="mt-2">
                        <div className="flex justify-between font-mono text-[10px] tabular-nums text-greige-dk">
                          <span>{row.words.toLocaleString("en-US")} w</span>
                          <span>50,000 w</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full bg-ink/12 overflow-hidden">
                          <div
                            className={`h-full transition-[width] duration-700 ${row.words >= 50000 ? "bg-verm" : cooking ? "bg-foil" : "bg-greige"}`}
                            style={{ width: `${Math.min(100, (row.words / 50000) * 100).toFixed(1)}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between font-mono text-[10px] tabular-nums text-greige-dk">
                        <span>{row.chapters?.length ?? 0} chapters</span>
                        <span>{row.pages} pp</span>
                      </div>

                      {cooking ? (
                        <p className="mt-1 text-[11px] text-ink/60 italic">
                          Writing chapter {(row.chapters?.length ?? 0) + 1}…
                        </p>
                      ) : null}

                      {ready ? (
                        <p className="mt-2 text-[11px] text-verm font-semibold">
                          ✓ Click to read →
                        </p>
                      ) : null}
                    </div>
                  ) : (
                    <p className="mt-3 text-[12px] text-greige-dk italic">
                      Press &quot;Run the day&apos;s slate&quot; to start
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Assistant />

      {/* run form */}
      <div className="border-b border-ink/20 bg-paper">
        <form onSubmit={run} className="mx-auto flex max-w-[1440px] flex-wrap items-end gap-3 px-4 py-4 md:px-7">
          <label className="flex-1 basis-[240px]">
            <span className="label text-greige-dk">Working title (optional)</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={provider?.configured ? "leave blank to let the premise engine name it" : "bundled specimen — add a key to make it yours"}
              className="mt-1 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm"
            />
          </label>
          <label className="basis-[190px]">
            <span className="label text-greige-dk">Shelf</span>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="mt-1 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm"
            >
              {GENRES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            disabled={busy !== "" || isRunning || quotaState.remaining === 0}
            className="bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy === "run" ? "Charging the press…" : isRunning ? "Press running…" : "Run one imprint"}
          </button>
          {err ? <p className="w-full border-l-2 border-verm pl-3 text-sm text-verm-dk">{err}</p> : null}
        </form>
      </div>

      <main className="mx-auto grid max-w-[1440px] gap-5 px-4 py-6 md:px-7 xl:grid-cols-12">
        {/* ── phase ledger ── */}
        <div className="xl:col-span-3">
          <Panel title="Phase ledger" right={<span className={`label ${isRunning ? "running-dot text-verm" : "text-greige-dk"}`}>{status}</span>}>
            <ol>
              {PHASES.map((p) => {
                const log = logs.find((l) => l.phase === p.n);
                const st = log?.status ?? "pending";
                const glyph = st === "done" ? "✓" : st === "running" ? "▸" : st === "error" ? "✕" : "·";
                const open = openPhase === p.n;
                return (
                  <li key={p.n} className="border-b border-ink/12 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpenPhase(open ? null : p.n)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-verm/6 ${log ? "stamp" : ""}`}
                    >
                      <span className={`mt-0.5 w-5 shrink-0 font-mono text-[13px] ${st === "done" || st === "running" ? "text-verm" : "text-greige"}`}>
                        {glyph}
                      </span>
                      <span className="flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="font-mono text-[10px] text-greige-dk">{p.roman}</span>
                          <span className="text-[14px] font-semibold tracking-tight">{p.name}</span>
                        </span>
                        <span className="mt-1 block font-mono text-[10.5px] tracking-[0.08em] text-greige-dk">
                          {log ? `${log.artifact}${log.ms ? ` · ${log.ms}ms` : ""}` : p.provider}
                        </span>
                      </span>
                    </button>
                    {open ? (
                      <div className="bg-paper-2/70 px-4 pb-4 pt-3">
                        <p className="font-display text-[13.5px] italic leading-relaxed text-ink/80">{log?.note ?? p.strategy}</p>
                        <p className="mt-2 font-mono text-[10px] tracking-[0.1em] text-verm">
                          {p.budget} · {p.artifact}
                        </p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </Panel>

          <Panel title="Run log" className="mt-5">
            <div className="max-h-[240px] overflow-y-auto px-4 py-3 font-mono text-[11px] leading-relaxed text-ink/75">
              {logs.length === 0 ? (
                <p className="text-greige-dk">idle — nothing charged against this window yet.</p>
              ) : (
                logs.map((l) => (
                  <p key={l.id} className={l.status === "error" ? "text-verm" : ""}>
                    [{String(l.phase).padStart(2, "0")}] {l.status === "done" ? "set" : l.status} · {l.label}
                    {l.ms ? ` · ${l.ms}ms` : ""}
                  </p>
                ))
              )}
            </div>
          </Panel>
        </div>

        {/* ── manuscript ── */}
        <div className="xl:col-span-6">
          <Panel
            title="Manuscript"
            right={
              <span className="font-mono text-[11px] tabular-nums text-greige-dk">
                {novel ? `${novel.words.toLocaleString("en-US")} w · ${novel.pages} pp` : "—"}
              </span>
            }
          >
            {!novel ? (
              <div className="px-6 py-20 text-center">
                <Seal className="mx-auto h-14 w-14 text-ink/25" />
                <p className="mt-5 font-display text-2xl">The galley is empty.</p>
                <p className="mx-auto mt-2 max-w-[38ch] text-sm text-greige-dk">
                  Run today&apos;s slate above — five slots, five shelves, five age ranges — or charge a single imprint.
                </p>
              </div>
            ) : (
              <div className="max-h-[68vh] overflow-y-auto">
                <div className="border-b border-ink/20 px-6 py-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-ink/30 px-2 py-0.5 label">No. {novel.dayNo}</span>
                    <span className="label text-greige-dk">{cat.name}</span>
                    <span className={`label ${novel.demo ? "text-greige-dk" : "text-verm"}`}>
                      {novel.demo ? "specimen prose" : `live · ${novel.provider}`}
                    </span>
                  </div>
                  <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95]">{novel.title}</h1>
                  <p className="mt-2 label text-greige-dk">
                    {novel.author} · {novel.subtitle}
                  </p>
                  <p className="mt-5 max-w-[62ch] font-display text-[16px] italic leading-relaxed text-ink/80">{novel.logline}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(["full", "epub", "interior", "wrap", "cover", "sheet", "poster", "kit"] as const).map((part) => (
                      <a
                        key={part}
                        href={`/api/pdf/${novel.id}?part=${part}`}
                        className={`border px-3 py-1.5 label transition-colors ${
                          part === "full"
                            ? "border-ink bg-ink text-paper hover:border-verm hover:bg-verm"
                            : part === "epub"
                              ? "border-verm/70 text-verm hover:bg-verm hover:text-paper"
                              : "border-ink/35 hover:border-verm hover:text-verm"
                        }`}
                      >
                        ↓{" "}
                        {part === "sheet"
                          ? "kdp sheet"
                          : part === "kit"
                            ? "marketing kit"
                            : part === "epub"
                              ? "epub · kindle"
                              : part === "wrap"
                                ? "cover wrap"
                                : part}
                      </a>
                    ))}
                  </div>
                  {novel.demo ? (
                    <p className="mt-4 border-l-2 border-verm bg-paper-2 px-4 py-3 text-[13px] leading-relaxed text-greige-dk">
                      Specimen manuscript — the bundled novel, set in real type. Add GEMINI_API_KEY, NVIDIA_API_KEY, OPENROUTER_API_KEY, AGNES_API_KEY or
                      NVIDIA_API_KEY and the press writes five original books a day, one per age range, on their own shelves.
                    </p>
                  ) : null}
                </div>

                <div className="px-6 py-6">
                  {novel.provider === "ledger" ? (
                    <p className="mb-8 border-l-2 border-verm bg-paper-2 px-4 py-3 text-[13px] leading-relaxed text-greige-dk">
                      Archival ledger row — this day&apos;s manuscript was archived out of the hot store. The bundled specimen is set in its
                      place so the galley still reads as a book.
                    </p>
                  ) : null}
                  {chapters.map((c) => (
                    <article key={c.n} className="mb-10 last:mb-2">
                      <div className="text-center">
                        <span className="label text-[8px] text-greige-dk">Chapter</span>
                        <p className="font-display text-[24px] leading-none">{ROMAN(c.n) ?? c.n}</p>
                        <span className="mx-auto mt-3 block h-px w-8 bg-ink" />
                        <p className="mt-3 font-display text-[17px] font-semibold">{c.title}</p>
                      </div>
                      <div className="mt-5 space-y-4 font-[Times_New_Roman,serif] text-[15px] leading-[1.62] text-ink/90">
                        {c.paragraphs.map((p, i) => (
                          <motion.p
                            key={i}
                            className="text-justify indent-[15px]"
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
                          >
                            {p}
                          </motion.p>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </Panel>
        </div>

        {/* ── serial, craft, package ── */}
        <div className="xl:col-span-3">
          {/* 30-day serial meter */}
          <Panel
            title="Novel stats"
            right={<span className="font-mono text-[11px] tabular-nums text-verm">{novel?.words?.toLocaleString("en-US") ?? "—"} w</span>}
          >
            <div className="p-4">
              <div className="flex items-baseline justify-between font-mono text-[11px] tabular-nums text-greige-dk">
                <span>{novel ? novel.words.toLocaleString("en-US") : 0} words</span>
                <span>target 50,000 w</span>
              </div>
          <div className="mt-2 h-2 w-full bg-ink/12">
            <div
              className="h-full bg-verm transition-[width] duration-700"
              style={{ width: `${Math.min(100, ((novel?.words ?? 0) / 50000) * 100).toFixed(1)}%` }}
            />
          </div>
          <dl className="mt-4 space-y-1.5 font-mono text-[11px] tabular-nums">
            {[
              ["chapters", novel ? String(novel.chapters?.length ?? 0) : "—"],
              ["pages", novel ? String(novel.pages) : "—"],
              ["words", novel ? novel.words.toLocaleString("en-US") : "—"],
              ["target", "50,000 w · 20 chapters"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-ink/12 pb-1.5">
                <dt className="text-greige-dk">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] leading-relaxed text-greige-dk">
            Complete, unabridged novel written in a single pass. Master Bot enforces storytelling, emotional stakes, and pacing. Pro Desk Bot automatically repairs continuity and chapter hooks.
          </p>
        </div>
      </Panel>

          {/* craft analysis */}
          <Panel title="Craft analysis" className="mt-5" right={craft ? <span className="font-mono text-[13px] text-verm">{craft.grade}</span> : null}>
            {!craft ? (
              <p className="px-4 py-5 text-[13px] text-greige-dk">Measured once the interior is set.</p>
            ) : (
              <div className="p-4">
                <p className="text-[13px] leading-relaxed text-ink/80">{craft.verdict}</p>
                <ul className="mt-4 space-y-3">
                  {craft.signals.map((s) => (
                    <li key={s.label}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="label text-greige-dk">{s.label}</span>
                        <span className="font-mono text-[11px] tabular-nums">{s.display}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full bg-ink/10">
                        <div
                          className={`h-full ${STATE_COLOR[s.state]}`}
                          style={{ width: s.state === "good" ? "88%" : s.state === "ok" ? "56%" : "26%" }}
                        />
                      </div>
                      <p className="mt-1 text-[12px] leading-snug text-greige-dk">{s.note}</p>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-ink/20 pt-3 font-mono text-[11px] tabular-nums">
                  {[
                    ["sentences", String(craft.sentences)],
                    ["avg sentence", `${craft.avgSentence} w`],
                    ["swing", `${craft.stdevSentence} σ`],
                    ["dialogue", `${craft.dialogueShare}%`],
                    ["punch paras", String(craft.punchParas)],
                    ["longest", `${craft.longestSentence} w`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2">
                      <dt className="text-greige-dk">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </Panel>

          {/* jacket + package */}
          <Panel title="Proof jacket" className="mt-5" right={<span className="label text-verm">{meta.price}</span>}>
            <div className="flex gap-4 p-4">
              <div className="relative w-[104px] shrink-0">
                <div className="relative aspect-[2/3] overflow-hidden border border-ink/30 bg-ink">
                  <img src="images/cover.jpg" alt="Cover" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-black/75 to-transparent" />
                  <div className="relative px-2 pt-3 text-center">
                    <p className="font-display text-[11px] leading-[1.1] text-white">{novel?.title ?? "—"}</p>
                    <span className="mx-auto mt-1.5 block h-px w-4 bg-verm" />
                    <p className="mt-1.5 label text-[5.5px] text-white/80">{(novel?.author ?? "").toUpperCase()}</p>
                  </div>
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-verm" />
                </div>
              </div>
              <dl className="flex-1 space-y-1.5">
                {[
                  ["Shelf", cat.name],
                  ["Trim", "6 × 9 in"],
                  ["Interior", "black-only"],
                  ["Chapters", novel ? String(novel.chapters?.length ?? 0) : "—"],
                  ["Words", novel ? novel.words.toLocaleString("en-US") : "—"],
                  ["Engine", novel?.provider ?? "—"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-2 border-b border-ink/12 pb-1.5">
                    <dt className="label text-greige-dk">{k}</dt>
                    <dd className="font-mono text-[11px] tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Panel>

          <ViralityDesk novel={novel} cat={cat} />

          {/* marketing kit */}
          <Panel title="Marketing kit" className="mt-5" right={<span className="label text-greige-dk">tap to copy</span>}>
            <div className="max-h-[38vh] overflow-y-auto">
              {field("title", novel?.title ?? "")}
              {field("author", novel?.author ?? "")}
              {field("price", meta.price)}
              {(kit?.hooks ?? []).slice(0, 6).map((h, i) => field(`hook ${i + 1}`, h))}
              {(kit?.captions ?? []).slice(0, 4).map((c, i) => field(`post ${i + 1}`, c))}
              {meta.keywords.slice(0, 7).map((k, i) => field(`keyword ${i + 1}`, k))}
              {meta.categories.map((c, i) => field(`category ${i + 1}`, c))}
              <div className="flex flex-wrap gap-2 p-4">
                <a href={`/api/pdf/${novel?.id ?? ""}?part=poster`} className="border border-ink/40 px-3 py-1.5 label hover:border-verm hover:text-verm">
                  ↓ poster.svg
                </a>
                <a href={`/api/pdf/${novel?.id ?? ""}?part=kit`} className="border border-ink/40 px-3 py-1.5 label hover:border-verm hover:text-verm">
                  ↓ kit.txt
                </a>
              </div>
            </div>
          </Panel>

          {/* pro desk — thirty instruments + repair bot */}
          <Panel
            title="Pro desk"
            className="mt-5"
            right={pro ? <span className="font-mono text-[13px] text-verm">{pro.score}/{pro.max} · {pro.grade}</span> : null}
          >
            <div className="p-4">
              {/* ═══ REPAIR BOT BUTTON ═══ */}
              {novel && (fails > 0 || warns > 0 || !novel.words || novel.words === 0) ? (
                <div className="mb-4 border border-verm/40 bg-verm/5 p-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={async () => {
                        if (!novelId) return;
                        setBusy("repair");
                        setErr("");
                        try {
                          const res = await fetch("/api/repair", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ novelId }),
                          });
                          const data = await res.json();
                          setErr(data.message || "Repair complete.");
                          if (data.action === "restarted") {
                            // Poll for the pipeline to finish
                            setTimeout(() => { load(novelId); refreshSlate(); }, 2000);
                          } else {
                            await load(novelId);
                          }
                        } finally {
                          setBusy("");
                        }
                      }}
                      disabled={busy !== "" || isRunning}
                      className="bg-verm px-5 py-2.5 label text-paper transition-colors hover:bg-ink disabled:opacity-40"
                    >
                      {busy === "repair" ? "🔧 Bot repairing…" : novel.words === 0 ? "🔧 Write this novel now" : "🔧 Fix all failures"}
                    </button>
                    <span className="text-[12px] text-greige-dk">
                      {novel.words === 0
                        ? "Novel is empty — the bot will restart the full pipeline and write 20 chapters."
                        : `${fails} blocking · ${warns} advisory — the bot will diagnose and repair.`}
                    </span>
                  </div>
                  {novel.words === 0 && novel.demo ? (
                    <p className="mt-2 text-[12px] text-verm-dk font-semibold">
                      ⚠ To generate a 50,000-word AI novel, add GEMINI_API_KEY or NVIDIA_API_KEY in the Key Vault at /setup first.
                    </p>
                  ) : null}
                </div>
              ) : null}

              {!pro ? (
                <p className="text-[13px] text-greige-dk">Instruments run the moment a manuscript exists.</p>
              ) : (
                <>
                  <p className="text-[13px] leading-relaxed text-ink/80">
                    {fails + warns === 0
                      ? `All ${pro.max} instruments pass. Readability ${pro.stats.flesch}, hooks ${(pro.stats.hookRate * 100).toFixed(0)}%, advisory ${pro.stats.advisory}.`
                      : `${fails} blocking · ${warns} advisory · readability ${pro.stats.flesch} · hooks ${(pro.stats.hookRate * 100).toFixed(0)}% · ${pro.stats.advisory}.`}
                  </p>
                  <ul className="mt-3 max-h-[46vh] space-y-2.5 overflow-y-auto pr-1">
                    {pro.findings.map((f) => (
                      <li key={f.id} className="border-b border-ink/12 pb-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[13px] font-semibold tracking-tight">{f.label}</span>
                          <span className={`label ${f.state === "pass" ? "text-verm" : f.state === "warn" ? "text-foil" : "text-ink"}`}>
                            {f.state}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] leading-snug text-greige-dk">{f.detail}</p>
                        {f.state !== "pass" && f.fix ? <p className="mt-1 text-[12px] leading-snug text-verm-dk">↳ {f.fix}</p> : null}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Panel>

          {/* publish agent */}
          <Panel
            title="KDP publish agent"
            className="mt-5"
            right={<span className={`label ${jobColor(lastJob?.status ?? "")}`}>{lastJob?.status ?? "idle"}</span>}
          >
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => publishNow(Boolean(activeJob) === false && Boolean(lastJob))}
                  disabled={!novel || busy !== ""}
                  className="bg-ink px-4 py-2.5 label text-paper transition-colors hover:bg-verm disabled:opacity-40"
                >
                  {busy === "publish" ? "Agent working…" : lastJob ? "Re-run publish job" : "Publish this book"}
                </button>
                <span className="self-center font-mono text-[10.5px] text-greige-dk">{lastJob?.transport ?? "—"}</span>
              </div>

              {!lastJob ? (
                <p className="mt-3 text-[12.5px] leading-relaxed text-greige-dk">
                  Queued automatically the moment an imprint finishes setting — log in, drop the files, paste the fields, stop at review.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(lastJob.error ? [lastJob.error] : []).map((e) => (
                      <span key={e} className="border border-ink/25 px-2 py-1 font-mono text-[10.5px] text-greige-dk">
                        {e}
                      </span>
                    ))}
                  </div>
                  <div className="max-h-[26vh] overflow-y-auto border border-ink/15 bg-ink px-3 py-2.5 font-mono text-[10.5px] leading-relaxed text-paper/85">
                    {lastJob.log.slice(-9).map((l, i) => (
                      <p key={i} className={l.level === "error" ? "text-verm-lt" : l.level === "warn" ? "text-foil" : ""}>
                        <span className="text-paper/40">{l.t.slice(11, 19)}</span> {l.msg}
                      </p>
                    ))}
                    {JOB_ACTIVE.includes(lastJob.status) ? <p className="running-dot text-verm-lt">{lastJob.status}…</p> : null}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(lastJob.files ?? []).map((f) => (
                      <a key={f} href={f} className="border border-ink/35 px-2 py-1 label hover:border-verm hover:text-verm">
                        ↓ {f.split("part=")[1] ?? "file"}
                      </a>
                    ))}
                  </div>
                  <p className="text-[12px] leading-relaxed text-greige-dk">
                    Amazon has no public API: this agent drives an authenticated headless session. With no credentials it assembles the whole
                    package and parks the job — add <span className="font-mono text-[11px]">KDP_EMAIL</span> +{" "}
                    <span className="font-mono text-[11px]">KDP_PASSWORD</span> and Playwright, and all five slots publish themselves.
                  </p>
                </div>
              )}
            </div>
          </Panel>

          {/* KDP sheet */}
          <Panel title="KDP imprint sheet" className="mt-5" right={<span className="label text-greige-dk">blurb</span>}>
            <p className="px-4 py-3 text-[13px] leading-relaxed text-ink/80">
              {meta.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}
            </p>
            <div className="border-t border-ink/20 px-4 py-3">
              <span className="label text-greige-dk">publish route</span>
              <ol className="mt-2 space-y-1.5 text-[12.5px] leading-snug text-ink/75">
                {[
                  "KDP → Bookshelf → Create → Paperback",
                  "Paste title, author, subtitle from the kit",
                  "Upload interior.pdf (6×9) and cover.pdf",
                  "Paste the blurb, 7 keywords, 3 categories",
                  `Set ${meta.price} · 70% royalty · worldwide`,
                  "Kindle Previewer → Submit for review",
                ].map((s, i) => (
                  <li key={s} className="flex gap-2">
                    <span className="font-mono text-[10px] text-verm">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[12px] leading-relaxed text-greige-dk">
                Amazon publishes no public KDP API, so no bot can submit for you — this is the complete hand-off, every field one tap from
                the clipboard.
              </p>
            </div>
          </Panel>
        </div>
      </main>
    </div>
  );
}
