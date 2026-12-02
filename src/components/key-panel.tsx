"use client";

import { useCallback, useEffect, useState } from "react";

type KeyRow = { name: string; present: boolean; masked: string; label: string; get: string; blurb: string; secret: boolean };

const TARGETS = [
  "DATABASE_URL",
  "GEMINI_API_KEY",
  "NVIDIA_API_KEY",
  "OPENROUTER_API_KEY",
  "AGNES_API_KEY",
  "BAZAARLINK_API_KEY",
  "KDP_EMAIL",
  "KDP_PASSWORD",
  "KDP_SESSION_COOKIE",
];

/**
 * Paste a free key, press save, the press starts writing — no file editing,
 * no restart. Then prove it with a live call to the model.
 */
export function KeyPanel() {
  const [rows, setRows] = useState<KeyRow[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [test, setTest] = useState<{ ok: boolean; message: string } | null>(null);
  const [busy, setBusy] = useState("");

  const load = useCallback(() => {
    fetch("/api/keys", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setRows((d.keys ?? []).filter((k: KeyRow) => TARGETS.includes(k.name) || k.name === "FREE_MODE")))
      .catch(() => setErr("Could not read the key vault."));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const configured = rows.some((r) => r.name.endsWith("_API_KEY") && r.present);

  async function save(name: string) {
    setBusy(name);
    setErr("");
    setSaved(null);
    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, value: values[name] ?? "" }),
      });
      const d = await res.json();
      if (!res.ok) {
        setErr(d?.error ?? "That key was refused.");
        return;
      }
      const persisted = d.persisted === "database" ? " (saved to database — survives deploys)" : "";
      setSaved(
        name === "DATABASE_URL" && (values[name] ?? "").trim()
          ? `DATABASE_URL saved · ${d.masked} — restart to open the new connection.`
          : d.masked
            ? `${name} saved · ${d.masked}${persisted}`
            : `${name} removed`,
      );
      setValues((v) => ({ ...v, [name]: "" }));
      load();
    } finally {
      setBusy("");
    }
  }

  async function testConnection() {
    setBusy("__test__");
    setTest(null);
    setErr("");
    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test" }),
      });
      const d = await res.json();
      setTest({ ok: Boolean(d.ok), message: d.message ?? d.error ?? "No answer." });
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="mt-6 border border-ink/30 bg-white/60">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/25 bg-paper-2 px-5 py-3">
        <span className="label">Key vault · live, no restart</span>
        <div className="flex items-center gap-3">
          <span className={`label ${configured ? "text-verm" : "text-greige-dk"}`}>{configured ? "model connected" : "bundled mode"}</span>
          <button
            type="button"
            onClick={testConnection}
            disabled={busy !== "" || !configured}
            className="border border-ink/40 px-3 py-1.5 label transition-colors hover:border-verm hover:text-verm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy === "__test__" ? "Calling the model…" : "Test the connection"}
          </button>
        </div>
      </header>

      <div className="divide-y divide-ink/12">
        {rows.map((k) => (
          <div key={k.name} className="flex flex-wrap items-start gap-3 px-5 py-4">
            <div className="min-w-[190px] flex-1">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${k.present ? "bg-verm" : "bg-greige"}`} />
                <span className="text-[14px] font-semibold tracking-tight">{k.label}</span>
                <span className="font-mono text-[10.5px] text-greige-dk">{k.name}</span>
              </div>
              <p className="mt-1 text-[13px] leading-snug text-greige-dk">{k.blurb}</p>
              {k.present ? <p className="mt-1 font-mono text-[11.5px] text-verm">saved · {k.masked}</p> : null}
              {!k.present && k.get ? (
                <p className="mt-1 font-mono text-[11.5px] text-ink/70">
                  get it: <span className="text-verm-dk">{k.get}</span>
                </p>
              ) : null}
            </div>

            <div className="flex w-full min-w-[240px] items-center gap-2 sm:w-auto">
              <input
                type={k.secret ? "password" : "text"}
                value={values[k.name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [k.name]: e.target.value }))}
                placeholder={k.present ? "•••••• (paste to replace)" : k.secret ? "paste key" : "value"}
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 border border-ink/30 bg-white px-3 py-2.5 font-mono text-[12.5px] outline-none focus:border-verm"
              />
              <button
                type="button"
                onClick={() => save(k.name)}
                disabled={busy === k.name || !(values[k.name] ?? "").trim()}
                className="bg-ink px-4 py-2.5 label text-paper transition-colors hover:bg-verm disabled:cursor-not-allowed disabled:opacity-35"
              >
                {busy === k.name ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {saved ? <p className="border-t border-ink/20 bg-paper-2 px-5 py-3 font-mono text-[12px] text-verm">{saved}</p> : null}
      {err ? <p className="border-t border-ink/20 px-5 py-3 text-[13px] text-verm-dk">{err}</p> : null}
      {test ? (
        <p className={`border-t border-ink/20 px-5 py-3 text-[13px] ${test.ok ? "text-ink" : "text-verm-dk"}`}>{test.message}</p>
      ) : null}

      <p className="border-t border-ink/15 px-5 py-3 text-[12.5px] leading-relaxed text-greige-dk">
        Keys are written to <span className="font-mono">.env</span> and injected into the running process at once — no restart. They are read
        server-side only and never reach the browser. Leave all three empty and the press still works on its bundled manuscript.
      </p>
    </div>
  );
}
