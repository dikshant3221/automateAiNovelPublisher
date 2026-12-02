"use client";

import { useEffect, useMemo, useState } from "react";

type Template = {
  slug: string;
  label: string;
  kind: "gemini" | "openai";
  baseUrl: string;
  model: string;
  imageModel?: string;
  notes: string;
};

type Saved = {
  id: string;
  slug: string;
  label: string;
  kind: string;
  baseUrl: string;
  model: string;
  imageModel: string;
  enabled: boolean;
  priority: number;
  notes: string;
  masked: string;
  updatedAt: string;
};

type Summary = {
  configured: boolean;
  providers: { slug: string; label: string; model: string; source: string; masked: string }[];
};

export function ProviderVault() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [form, setForm] = useState<Record<string, string>>({});

  async function load() {
    const r = await fetch("/api/provider-configs", { cache: "no-store" });
    const d = await r.json();
    if (!r.ok) throw new Error(d?.error || "Could not load providers.");
    setTemplates(d.templates ?? []);
    setSaved(d.saved ?? []);
    setSummary(d.summary ?? null);
  }

  useEffect(() => {
    load().catch((e) => setErr(e instanceof Error ? e.message : "Could not load providers."));
  }, []);

  const openAiDefaults = useMemo(
    () => ({
      slug: form.slug || "custom-openai",
      label: form.label || "Custom OpenAI-compatible",
      kind: "openai",
      baseUrl: form.baseUrl || "https://api.example.com/v1",
      model: form.model || "auto:free",
      imageModel: form.imageModel || "",
      notes: form.notes || "OpenAI-compatible gateway. Put any free-model router here.",
    }),
    [form],
  );

  async function saveProvider(t: Template | (typeof openAiDefaults), apiKey: string, priority: number) {
    setBusy(t.slug);
    setErr("");
    setMsg("");
    try {
      const r = await fetch("/api/provider-configs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...t, apiKey, priority }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || "Save failed.");
      setSaved(d.saved ?? []);
      setSummary(d.summary ?? null);
      setMsg(`${t.label} saved. The press will try providers in priority order and fall over automatically.`);
      setForm({});
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setBusy("");
    }
  }

  async function removeProvider(id: string) {
    setBusy(id);
    setErr("");
    setMsg("");
    try {
      const r = await fetch("/api/provider-configs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || "Remove failed.");
      setSaved(d.saved ?? []);
      setSummary(d.summary ?? null);
      setMsg("Provider removed.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Remove failed.");
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="mt-6 border border-ink/30 bg-white/60">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/25 bg-paper-2 px-5 py-3">
        <span className="label">Provider Vault · Vercel-safe · save once</span>
        <span className={`label ${summary?.configured ? "text-verm" : "text-greige-dk"}`}>
          {summary?.configured ? `${summary.providers.length} provider${summary.providers.length > 1 ? "s" : ""} armed` : "no live provider yet"}
        </span>
      </header>

      <div className="p-5">
        <p className="text-[13.5px] leading-relaxed text-ink/75">
          Paste multiple free API keys here. They are stored in Postgres, so they survive Vercel deploys and cold starts. The press tries them in
          priority order: if one model errors, hits quota, or is retired, the next provider is used automatically.
        </p>

        {/* quick templates */}
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((t, i) => (
            <div key={t.slug} className="border border-ink/20 bg-white/70 p-4">
              <h3 className="font-display text-[21px] leading-tight">{t.label}</h3>
              <p className="mt-1 font-mono text-[11px] text-greige-dk">{t.baseUrl}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-greige-dk">{t.notes}</p>
              <p className="mt-2 font-mono text-[11px] text-ink/80">default model: {t.model}</p>
              <input
                type="password"
                value={form[`k:${t.slug}`] ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, [`k:${t.slug}`]: e.target.value }))}
                placeholder="paste API key"
                className="mt-3 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-[12px] outline-none focus:border-verm"
              />
              <div className="mt-3 flex items-center gap-2">
                <label className="label text-greige-dk">Priority</label>
                <input
                  value={form[`p:${t.slug}`] ?? String((i + 1) * 10)}
                  onChange={(e) => setForm((f) => ({ ...f, [`p:${t.slug}`]: e.target.value }))}
                  className="w-20 border border-ink/30 bg-white px-2 py-1.5 font-mono text-[12px] outline-none focus:border-verm"
                />
              </div>
              <button
                type="button"
                onClick={() => saveProvider(t, form[`k:${t.slug}`] ?? "", Number(form[`p:${t.slug}`] ?? (i + 1) * 10))}
                disabled={busy !== "" || !(form[`k:${t.slug}`] ?? "").trim()}
                className="mt-4 bg-ink px-4 py-2.5 label text-paper transition-colors hover:bg-verm disabled:opacity-40"
              >
                {busy === t.slug ? "Saving…" : "Save provider"}
              </button>
            </div>
          ))}
        </div>

        {/* custom provider */}
        <div className="mt-6 border border-dashed border-ink/25 p-4">
          <h3 className="font-display text-[22px]">Custom OpenAI-compatible provider</h3>
          <p className="mt-1 text-[12px] leading-relaxed text-greige-dk">
            For any other free gateway: OpenRouter-style JSON at /chat/completions, Bearer auth, OpenAI-compatible request format.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <input value={form.slug ?? ""} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} placeholder="slug (e.g. togetherfree)" className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-verm" />
            <input value={form.label ?? ""} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} placeholder="label" className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-verm" />
            <input value={form.baseUrl ?? ""} onChange={(e) => setForm((f) => ({ ...f, baseUrl: e.target.value }))} placeholder="https://api.example.com/v1" className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-verm md:col-span-2" />
            <input value={form.model ?? ""} onChange={(e) => setForm((f) => ({ ...f, model: e.target.value }))} placeholder="model id" className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-verm" />
            <input value={form.imageModel ?? ""} onChange={(e) => setForm((f) => ({ ...f, imageModel: e.target.value }))} placeholder="image model (optional)" className="border border-ink/30 bg-white px-3 py-2.5 text-[13px] outline-none focus:border-verm" />
            <input type="password" value={form.apiKey ?? ""} onChange={(e) => setForm((f) => ({ ...f, apiKey: e.target.value }))} placeholder="API key" className="border border-ink/30 bg-white px-3 py-2.5 font-mono text-[12px] outline-none focus:border-verm md:col-span-2" />
          </div>
          <button
            type="button"
            onClick={() => saveProvider(openAiDefaults, form.apiKey ?? "", Number(form.priority ?? 60))}
            disabled={busy !== "" || !(form.apiKey ?? "").trim() || !(form.baseUrl ?? "").trim() || !(form.model ?? "").trim()}
            className="mt-4 border border-ink/40 px-4 py-2.5 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40"
          >
            {busy === (form.slug || "custom-openai") ? "Saving…" : "Save custom provider"}
          </button>
        </div>

        {/* armed providers */}
        <div className="mt-6 border-t border-ink/15 pt-4">
          <span className="label text-greige-dk">Active failover chain</span>
          {saved.length === 0 ? (
            <p className="mt-2 text-[13px] text-greige-dk">No DB-backed providers yet. The app will still use .env keys if present.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {saved.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 border border-ink/15 bg-white/70 px-3 py-2.5">
                  <div>
                    <p className="text-[13px] font-semibold tracking-tight">{p.label}</p>
                    <p className="font-mono text-[11px] text-greige-dk">#{p.priority} · {p.kind} · {p.model} · {p.masked}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProvider(p.id)}
                    disabled={busy !== ""}
                    className="label text-greige-dk transition-colors hover:text-verm disabled:opacity-40"
                  >
                    {busy === p.id ? "Removing…" : "Remove"}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {msg ? <p className="mt-4 border-l-2 border-verm pl-3 text-[13px] text-ink/80">{msg}</p> : null}
        {err ? <p className="mt-4 border-l-2 border-ink pl-3 text-[13px] text-ink">{err}</p> : null}
      </div>
    </div>
  );
}
