"use client";

import { useEffect, useRef, useState } from "react";
import { Seal } from "@/components/seal";

type Msg = { role: "user" | "bot"; text: string; source?: string };

/** The floor bot. Local knowledge base first — no key required. */
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [sugs, setSugs] = useState<string[]>([]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || msgs.length) return;
    fetch("/api/assistant")
      .then((r) => r.json())
      .then((d) => {
        setMsgs([{ role: "bot", text: d.greeting }]);
        setSugs(d.topics?.slice(0, 5) ?? []);
      })
      .catch(() => setMsgs([{ role: "bot", text: "I could not reach the answer engine." }]));
  }, [open, msgs.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setBusy(true);
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: q }]);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      const d = await res.json();
      setMsgs((m) => [...m, { role: "bot", text: d.reply ?? "No answer.", source: d.source }]);
      if (d.suggestions?.length) setSugs(d.suggestions);
    } catch {
      setMsgs((m) => [...m, { role: "bot", text: "The answer engine did not answer. Try /setup for the full manual." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Ask the press floor bot"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-ink bg-ink px-4 py-3 label text-paper shadow-[0_16px_30px_-14px_rgba(18,17,15,0.8)] transition-colors hover:bg-verm hover:border-verm"
      >
        <Seal className="h-5 w-5" />
        {open ? "Close" : "Ask the bot"}
      </button>

      {open ? (
        <div className="fixed bottom-20 right-5 z-50 flex h-[520px] max-h-[70vh] w-[min(380px,calc(100vw-2.5rem))] flex-col border border-ink bg-paper shadow-[0_30px_60px_-24px_rgba(18,17,15,0.75)]">
          <header className="flex items-center justify-between border-b border-ink/25 bg-ink px-4 py-3 text-paper">
            <span className="label">Press floor bot</span>
            <span className="label text-paper/50">works with no key</span>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                <p
                  className={`max-w-[92%] px-3 py-2 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-ink text-paper"
                      : "border border-ink/20 bg-white/70 text-ink"
                  }`}
                >
                  {m.text}
                  {m.source === "model" ? <span className="mt-1 block label text-greige-dk">model-assisted</span> : null}
                </p>
              </div>
            ))}
            {busy ? <p className="label text-greige-dk">thinking…</p> : null}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-ink/20 px-3 py-2.5">
            {sugs.slice(0, 4).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="border border-ink/30 px-2 py-1 font-mono text-[10.5px] transition-colors hover:border-verm hover:text-verm"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex border-t border-ink/25"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about the app…"
              className="flex-1 bg-white px-3 py-3 text-[13px] outline-none focus:bg-paper-2"
            />
            <button type="submit" disabled={busy} className="bg-verm px-4 label text-paper transition-colors hover:bg-ink disabled:opacity-50">
              Send
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
