"use client";

import { useState } from "react";
import { Seal } from "@/components/seal";
import { PLANS, type PlanId } from "@/lib/plans";

type Props = {
  plan: PlanId;
  children?: React.ReactNode;
  className?: string;
  onDone?: () => void;
};

/**
 * Test-mode checkout. The card never leaves the browser: the handler validates
 * the form and writes the subscription. Swap for a Stripe session later and
 * this component keeps its exact shape.
 */
export function CheckoutButton({ plan, children, className, onDone }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const p = PLANS[plan];

  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: f.get("plan"),
          name: f.get("name"),
          card: f.get("card"),
          exp: f.get("exp"),
          cvc: f.get("cvc"),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Declined.");
      if (data?.url && typeof data.url === "string") {
        // live Stripe Checkout — hand the customer over and stop
        window.location.href = data.url;
        return;
      }
      setDone(true);
      onDone?.();
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={() => { setOpen(true); setDone(false); setErr(""); }} className={className}>
        {children}
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
             role="dialog" aria-modal="true" aria-label={`Subscribe to ${p.name}`}>
          <div className="grain w-full max-w-md border border-ink bg-paper stamp">
            <div className="flex items-center justify-between border-b border-ink/25 px-6 py-4">
              <span className="label text-greige-dk">Checkout · test mode</span>
              <button type="button" onClick={() => setOpen(false)} className="label text-greige-dk hover:text-verm" aria-label="Close">
                Close ✕
              </button>
            </div>

            {done ? (
              <div className="px-8 py-12 text-center">
                <Seal className="mx-auto h-16 w-16 text-verm" />
                <h3 className="mt-5 font-display text-3xl">{p.name} is live</h3>
                <p className="mx-auto mt-3 max-w-[34ch] text-sm leading-relaxed text-greige-dk">
                  {p.limit} imprint{p.limit > 1 ? "s" : ""} every {p.windowDays === 1 ? "day" : "7 days"}, renews in 30 days. Nothing was charged —
                  this workspace runs in test mode.
                </p>
                <a href="/studio" onClick={() => setOpen(false)} className="mt-6 inline-block bg-ink px-6 py-3 label text-paper hover:bg-verm">
                  Go to the studio
                </a>
              </div>
            ) : (
              <form onSubmit={pay} className="px-6 py-6">
                <div className="border border-ink/25 bg-paper-2 px-4 py-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-xl">{p.name}</span>
                    <span className="font-mono text-xl tabular-nums">
                      ${p.price}
                      <span className="text-xs text-greige-dk"> /mo</span>
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-greige-dk">{p.blurb}</p>
                </div>

                <label className="mt-5 block">
                  <span className="label text-greige-dk">Name on card</span>
                  <input name="name" defaultValue="Studio Workspace" autoComplete="cc-name"
                    className="mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm" />
                </label>

                <label className="mt-4 block">
                  <span className="label text-greige-dk">Card number</span>
                  <input name="card" defaultValue="4242 4242 4242 4242" inputMode="numeric" autoComplete="cc-number"
                    className="mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm" />
                </label>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="label text-greige-dk">Expiry</span>
                    <input name="exp" defaultValue="04/29" placeholder="MM/YY"
                      className="mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm" />
                  </label>
                  <label className="block">
                    <span className="label text-greige-dk">CVC</span>
                    <input name="cvc" defaultValue="311" inputMode="numeric" placeholder="311"
                      className="mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm" />
                  </label>
                </div>

                <input type="hidden" name="plan" value={plan} />
                {err ? <p className="mt-4 border-l-2 border-verm pl-3 text-sm text-verm-dk">{err}</p> : null}

                <button type="submit" disabled={busy}
                  className="mt-6 w-full bg-ink py-3.5 label text-paper transition-colors hover:bg-verm disabled:opacity-50">
                  {busy ? "Writing the charge…" : p.price ? `Subscribe — $${p.price} / month` : "Switch to Proof"}
                </button>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-greige-dk">
                  Test mode · no card is transmitted or charged. Stripe-ready handler.
                </p>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
