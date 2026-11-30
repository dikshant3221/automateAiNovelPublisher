import { diagnose } from "@/lib/doctor";
import { providerSummary } from "@/lib/providers";
import { KeyPanel } from "@/components/key-panel";
import { dbStatus } from "@/db";
import { DoctorPanel } from "@/components/doctor";
import { Seal } from "@/components/seal";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { title: "Setup" };

const ENV_BLOCK = `# ── storage ─────────────────────────────────────────────
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

# ── free model keys (ANY ONE of these is enough) ────────
GEMINI_API_KEY=                 # aistudio.google.com/apikey
MISTRAL_API_KEY=                # console.mistral.ai/api-keys
NVIDIA_API_KEY=                 # build.nvidia.com

# ── optional image override ─────────────────────────────
GEMINI_IMAGE_MODEL=gemini-2.0-flash-preview-image-generation
NVIDIA_IMAGE_MODEL=black-forest-labs/flux-1-schnell

# ── one-time Kindle setup ───────────────────────────────
KDP_EMAIL=you@amazon.com
KDP_PASSWORD=your-password
KDP_SESSION_COOKIE=             # use instead of password if you have 2FA
KDP_SUBMIT=false                # true = the agent presses Publish too
KDP_ADAPTER=playwright
KDP_AUTO_PUBLISH=true

# ── run the press by itself, every day ──────────────────
AUTO_PRESS=true                # arms the scheduler at boot
PRESS_HOUR=6                   # charge the day's four slots after 06:00
SERIAL_HOUR=21                 # advance every serial after 21:00

# ── unlock everything, no payment ───────────────────────
FREE_MODE=true`;

const TROUBLE: [string, string, string][] = [
  ["`DATABASE_URL is required` or the page 500s", "No .env next to package.json, or the server was started above the project folder", "Create .env with the DATABASE_URL line above and restart. The app already searches parent folders for it."],
  ["Everything says “specimen prose”", "No model key configured", "Add any one free key to .env and restart. Without a key the app still works — it just reuses the bundled novel."],
  ["A book stays on `queued` for ever", "A model call timed out, or the dev server was restarted mid-run", "Open /setup and press Repair. It either closes the book out or restarts the seven phases."],
  ["Publish job says `held`", "No KDP credentials, or Playwright not installed", "Follow the three Kindle steps on this page. The job log states the exact reason."],
  ["2FA / CAPTCHA stops the login", "Your Amazon account has two-factor authentication", "Put KDP_SESSION_COOKIE in .env instead of KDP_PASSWORD (copy it from a logged-in browser)."],
  ["Buttons say “Unlock”", "You are on the free Proof window", "Add FREE_MODE=true to .env — five imprints a day, no checkout, ever."],
  ["Tables missing / column errors", "Schema not pushed after an update", "Run `npx drizzle-kit push` once."],
  ["Cover or plates are blank", "Files missing under public/images", "Restore cover.jpg, plate-intro/mid/outro.jpg, press.jpg."],
  ["Nothing downloads as PDF", "The renderer package is missing", "`npm i @react-pdf/renderer` then restart."],
  ["Images never generate", "No image model key", "Bundled engravings are used instead — add GEMINI_API_KEY or NVIDIA_API_KEY for fresh art."],
];

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-5 border-t border-ink/15 py-5">
      <span className="font-mono text-[12px] text-verm">{n}</span>
      <div className="min-w-0">
        <h3 className="font-display text-[21px] leading-tight">{title}</h3>
        <div className="mt-2 space-y-2 text-[14.5px] leading-relaxed text-ink/80">{children}</div>
      </div>
    </li>
  );
}

export default async function SetupPage() {
  let diag: Awaited<ReturnType<typeof diagnose>> | null = null;
  try {
    diag = await diagnose();
  } catch {
    diag = null;
  }
  const provider = providerSummary();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-ink/25 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center gap-5 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Seal className="h-6 w-6 text-verm" />
            <span className="font-display text-[19px] leading-none">Imprint</span>
          </Link>
          <span className="label text-greige-dk">Setup &amp; repair</span>
          <div className="ml-auto flex items-center gap-4">
            <Link href="/studio" className="label text-greige-dk transition-colors hover:text-verm">Studio</Link>
            <a href="/" className="bg-ink px-4 py-2 label text-paper transition-colors hover:bg-verm">Home</a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 pb-24 pt-14 md:px-8">
        <p className="label text-verm">Everything you need, in one place</p>
        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.9]">
          Set it up <span className="italic">once.</span>
        </h1>
        <p className="mt-6 max-w-[68ch] text-[16.5px] leading-[1.6] text-ink/75">
          This app needs <strong>no paid service</strong>: no paid API, no paid tool, no hosted bot. It runs complete on what ships with it —
          a bundled novel, a typesetter, a poster press and the publish agent. The three sections below are optional upgrades, and the Doctor at
          the bottom tells you the live state of every one of them.
        </p>

        {/* live status strip */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Database", diag?.checks.find((c) => c.id === "db")?.state ?? "ok", dbStatus.configured ? `configured · ${dbStatus.source}` : "using default local URL"],
            ["Model keys", provider.configured ? "ok" : "warn", provider.configured ? `${provider.text!.label} live` : "bundled mode (free)"],
            ["Kindle transport", diag?.checks.find((c) => c.id === "kdp")?.state ?? "warn", diag?.checks.find((c) => c.id === "kdp")?.detail.split("—")[0].trim() ?? ""],
            ["Press", diag?.checks.find((c) => c.id === "pdf")?.state ?? "ok", diag?.checks.find((c) => c.id === "pdf")?.detail ?? ""],
          ].map(([label, state, detail]) => (
            <div key={label as string} className="border border-ink/25 bg-white/60 p-4">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${state === "ok" ? "bg-verm" : state === "warn" ? "bg-foil" : "bg-ink"}`} />
                <span className="label">{label as string}</span>
              </div>
              <p className="mt-2 text-[13px] leading-snug text-greige-dk">{detail as string}</p>
            </div>
          ))}
        </div>

        {/* 1 — free */}
        <section className="mt-16">
          <p className="label text-verm">Section I</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)]">Running it free, with nothing installed</h2>
          <ol className="mt-6">
            <Step n="01" title="Install and start">
              <p className="font-mono text-[13px] bg-paper-2 border border-ink/20 px-3 py-2.5">npm install &amp;&amp; npm run dev</p>
              <p>That is the whole requirement. The press boots with a complete eight-chapter novel already written, sets it to a 6×9 interior, and gives you every file.</p>
            </Step>
            <Step n="02" title="Open the studio and run a book">
              <p>Studio → <em>Run one imprint</em>. Seven phases stamp into the ledger, the proof renders, the Pro Desk scores it, the publish agent queues the Kindle package. No key touched.</p>
            </Step>
            <Step n="03" title="Want all five slots a day without paying?">
              <p className="font-mono text-[13px] bg-paper-2 border border-ink/20 px-3 py-2.5">FREE_MODE=true</p>
              <p>Put that in <span className="font-mono text-[13px]">.env</span> and restart. Every limit lifts: five imprints a day, every shelf, every age range, no checkout, for ever.</p>
            </Step>
          </ol>
        </section>

        {/* 2 — keys */}
        <section className="mt-16">
          <p className="label text-verm">Section II</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)]">Free model keys — any one of them</h2>
          <p className="mt-4 max-w-[72ch] text-[15.5px] leading-relaxed text-ink/75">
            Only needed if you want <em>fresh</em> books every day instead of the bundled one. All three have free tiers, all three are read
            server-side only, and the app prefers them in this order: Gemini → Mistral → NVIDIA NIM.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["Google Gemini", "aistudio.google.com/apikey", "GEMINI_API_KEY", "fastest, best JSON discipline"],
              ["Mistral AI", "console.mistral.ai/api-keys", "MISTRAL_API_KEY", "tight prose, EU-hosted"],
              ["NVIDIA NIM", "build.nvidia.com", "NVIDIA_API_KEY", "Nemotron + free image credits"],
            ].map(([name, where, env]) => (
              <div key={name} className="border border-ink/25 bg-white/60 p-5">
                <h3 className="font-display text-[22px]">{name}</h3>
                <p className="mt-2 text-[13.5px] text-greige-dk">Get a key at <span className="font-mono text-[12.5px] text-ink">{where}</span></p>
                <p className="mt-3 border border-ink/20 bg-paper-2 px-3 py-2 font-mono text-[12.5px]">{env}=paste-key-here</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[72ch] text-[15px] leading-relaxed text-ink/75">
            You do not have to touch a file at all: paste a key below, press <strong>Save</strong>, and the press starts writing immediately —
            it is written to <span className="font-mono">.env</span> so it survives a restart, and injected into the running process so it works
            right now. Press <strong>Test the connection</strong> and the app makes a real call to the model and reports the provider, the model
            and the round-trip time.
          </p>

          <KeyPanel />
        </section>

        {/* 3 — kindle */}
        <section className="mt-16 border-t-2 border-ink pt-10">
          <p className="label text-verm">Section III · one time</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)]">Make Kindle publish itself</h2>
          <p className="mt-4 max-w-[72ch] text-[15.5px] leading-relaxed text-ink/75">
            Amazon publishes no public API, so the agent signs into kdp.amazon.com with a headless browser and does the work a person would do.
            Three steps, once, and after that every finished book is staged for you.
          </p>

          <ol className="mt-8">
            <Step n="01" title="Install the browser (once, about 90 seconds)">
              <p className="font-mono text-[13px] bg-paper-2 border border-ink/20 px-3 py-2.5 whitespace-pre-wrap">
                npm i playwright{`\n`}npx playwright install chromium
              </p>
              <p>On a Linux server add <span className="font-mono text-[13px]">--with-deps</span> to the second command so the system libraries come with it.</p>
            </Step>
            <Step n="02" title="Add your KDP login to .env">
              <p className="font-mono text-[13px] bg-paper-2 border border-ink/20 px-3 py-2.5 whitespace-pre-wrap">
                KDP_EMAIL=you@amazon.com{`\n`}KDP_PASSWORD=your-password
              </p>
              <p>
                <strong>Two-factor account?</strong> Leave the password out and use <span className="font-mono text-[13px]">KDP_SESSION_COOKIE</span> instead: log into
                kdp.amazon.com in your own browser, copy the cookie header from dev tools, paste it in. That skips the challenge entirely.
              </p>
            </Step>
            <Step n="03" title="Choose how far it goes, then restart">
              <p className="font-mono text-[13px] bg-paper-2 border border-ink/20 px-3 py-2.5 whitespace-pre-wrap">
                KDP_SUBMIT=false   # parks at the review screen (safe default){`\n`}KDP_SUBMIT=true    # presses Publish as well{`\n`}KDP_AUTO_PUBLISH=true
              </p>
              <p>Restart, run the day&apos;s slate, and watch the <strong>KDP publish agent</strong> panel in the studio: sign-in, files, metadata, review — every step timestamped.</p>
            </Step>
            <Step n="04" title="Know the three things no bot can do">
              <p>Creating and verifying the KDP account (identity, tax, bank) is a one-time human job. Amazon may still show a CAPTCHA. And the agent stops at <em>review</em> unless you set <span className="font-mono text-[13px]">KDP_SUBMIT=true</span> — deliberately, because a wrong submission is worse than a slow one.</p>
            </Step>
          </ol>

          <div className="mt-6 border border-ink/30 bg-paper-2 p-5">
            <span className="label text-greige-dk">The whole file, ready to paste</span>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-ink/85">{ENV_BLOCK}</pre>
          </div>
        </section>

        {/* doctor */}
        <section className="mt-16">
          <p className="label text-verm">Section IV · the repair bot</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)]">If anything gets stuck, the Doctor fixes it</h2>
          <p className="mt-4 max-w-[72ch] text-[15.5px] leading-relaxed text-ink/75">
            It reads ten things — database, tables, model routing, jacket assets, a real end-to-end PDF render, stalled imprints, stalled publish
            jobs, the Kindle transport, orphaned logs and the access mode — says plainly what it found, and repairs everything that can be
            repaired without you.
          </p>
          <div className="mt-6">
            <DoctorPanel />
          </div>
        </section>

        {/* trouble */}
        <section className="mt-16">
          <p className="label text-verm">Section V · troubleshooting</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)]">Ten things that go wrong, and why</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/40">
                  {["Symptom", "Cause", "Fix"].map((h) => (
                    <th key={h} className="label pb-2.5 text-greige-dk">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TROUBLE.map(([sym, cause, fix]) => (
                  <tr key={sym} className="ledger-row border-b border-ink/12 align-top">
                    <td className="py-3 pr-5 text-[13.5px] font-semibold">{sym}</td>
                    <td className="py-3 pr-5 text-[13.5px] text-greige-dk">{cause}</td>
                    <td className="py-3 text-[13.5px] text-ink/80">{fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[14.5px] leading-relaxed text-ink/75">
            Still unsure? The <strong>press floor bot</strong> sits bottom-right of every page — it answers from the same knowledge with no API key
            at all.
          </p>
        </section>
      </main>
    </div>
  );
}
