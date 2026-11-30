module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/assistant/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$assistant$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/assistant.ts [app-route] (ecmascript)");
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
async function GET() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$assistant$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KB"].map((e)=>e.topics[0]),
        greeting: "Press floor bot — ask me anything about running this app. I work with no API key at all; if you add a free model key I answer in free-form language too."
    });
}
async function POST(req) {
    const body = await req.json().catch(()=>({}));
    const message = String(body.message ?? "").slice(0, 600).trim();
    if (!message) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Say something first."
    }, {
        status: 400
    });
    try {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$assistant$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ask"])(message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(res);
    } catch  {
        const fallback = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$assistant$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ask"])(message).catch(()=>null);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(fallback ?? {
            reply: "I could not reach the answer engine.",
            source: "local",
            suggestions: []
        });
    }
}
}),
"[project]/src/lib/assistant.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KB",
    ()=>KB,
    "ask",
    ()=>ask,
    "localAnswer",
    ()=>localAnswer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$providers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/providers.ts [app-route] (ecmascript)");
;
const KB = [
    {
        id: "free",
        topics: [
            "free",
            "cost",
            "pay",
            "paid",
            "money",
            "charge",
            "api key",
            "without key",
            "no key"
        ],
        answer: "The app runs with nothing paid at all: no key, no tool, no subscription. Out of the box it sets a complete bundled novel, typesets a print-ready PDF, builds the cover, poster and marketing kit, and queues the Kindle package. Add one of the free model keys only if you want fresh, different books every day."
    },
    {
        id: "keys",
        topics: [
            "gemini",
            "mistral",
            "nvidia",
            "key",
            "generate",
            "original",
            "fresh",
            "ai"
        ],
        answer: "Three free keys work, any one of them is enough. Google: aistudio.google.com/apikey → GEMINI_API_KEY. Mistral: console.mistral.ai/api-keys → MISTRAL_API_KEY. NVIDIA NIM: build.nvidia.com → NVIDIA_API_KEY. Put the line in .env next to package.json and restart the server (env is read once at start-up). The keys stay server-side; they are never sent to the browser."
    },
    {
        id: "kindle-setup",
        topics: [
            "kindle",
            "kdp",
            "amazon",
            "publish",
            "upload",
            "automatic",
            "setup",
            "credentials"
        ],
        answer: "One-time Kindle setup, all documented at /setup: (1) `npm i playwright && npx playwright install chromium`, (2) add KDP_EMAIL and KDP_PASSWORD to .env, (3) restart. From then on every finished book is queued, the agent signs in, creates the title, drops interior.pdf and cover.pdf, pastes the blurb, 7 keywords and 3 categories, and stops at the review screen. Set KDP_SUBMIT=true if you want it to press Publish too."
    },
    {
        id: "held",
        topics: [
            "held",
            "stuck",
            "waiting",
            "not published",
            "why",
            "package mode"
        ],
        answer: "A job marked `held` means the agent assembled the full package but had no way to reach Amazon: no credentials in .env, or Playwright not installed. Nothing is wrong. The job log states the exact reason, and the five file links are attached so you can upload by hand while you set it up."
    },
    {
        id: "2fa",
        topics: [
            "2fa",
            "two factor",
            "captcha",
            "cookie",
            "login",
            "password",
            "challenge"
        ],
        answer: "If your Amazon account has two-factor authentication, password login will stall. Log into kdp.amazon.com in your own browser, copy the session cookie, and put it in .env as KDP_SESSION_COOKIE=… instead of KDP_PASSWORD. The agent then signs in with that cookie and skips the challenge entirely."
    },
    {
        id: "free-mode",
        topics: [
            "free mode",
            "free_mode",
            "quota",
            "limit",
            "upgrade",
            "unlock",
            "4 a day",
            "four a day"
        ],
        answer: "Add FREE_MODE=true to .env to lift every limit — four imprints a day, every shelf, no checkout, forever, with no payment. Left unset, Proof is free at one imprint a week and The Press unlocks four a day. FREE_MODE is the switch for running the whole app as your own free tool."
    },
    {
        id: "slate",
        topics: [
            "slate",
            "four",
            "4 books",
            "a day",
            "daily",
            "category",
            "categories",
            "shelf",
            "shelves",
            "niche"
        ],
        answer: "Run the day's slate and the press charges four slots, one per viral shelf, rotated across eight niches by day-of-year so no two days repeat. Each slot shows target length, price, tropes and status; open any one of them in the studio."
    },
    {
        id: "serial",
        topics: [
            "serial",
            "30",
            "thirty",
            "part",
            "parts",
            "continue",
            "length",
            "long",
            "advance"
        ],
        answer: "Every book is planned as a 30-part serial: part one is composed at once, and Advance every serial sets the next part for every live book. Thirty parts ≈ thirty nights of reading, which is how you get a 90,000–128,000-word novel a reader actually finishes. Parts 2–30 need a model key."
    },
    {
        id: "pdf",
        topics: [
            "pdf",
            "download",
            "interior",
            "cover",
            "file",
            "print",
            "epub",
            "docx"
        ],
        answer: "Six downloads sit on every book: `full` (the whole proof), `interior` (the 6×9 black-only print file KDP wants for a paperback), `cover` (2:3 jacket), `sheet` (KDP metadata), `poster` (1200×1800 SVG) and `kit` (hooks, captions, A+ copy, email). Note KDP eBooks take EPUB/DOCX, not PDF — the PDF here is the paperback interior."
    },
    {
        id: "bundle",
        topics: [
            "bundle",
            "zip",
            "all four",
            "batch",
            "export",
            "manifest"
        ],
        answer: "The day bundle is one zip with everything for all four books: manifest.csv plus interior, cover, KDP sheet, marketing kit and poster in a folder per book. One download, ready for a KDP session."
    },
    {
        id: "craft",
        topics: [
            "craft",
            "quality",
            "good",
            "grade",
            "a b c",
            "metrics",
            "analysis",
            "nobel",
            "top writer"
        ],
        answer: "Craft analysis measures the manuscript instead of guessing: sentence-length swing, filter-word density, adverb load, dialogue share, vocabulary spread and cliché count → an A/B/C grade with a fix line for anything weak. The Pro Desk runs thirty instruments on top of that — readability, chapter hooks, POV, continuity, copy-edit, and every KDP listing rule."
    },
    {
        id: "doctor",
        topics: [
            "doctor",
            "broken",
            "error",
            "fail",
            "fix",
            "repair",
            "diagnose",
            "issue",
            "problem",
            "crash"
        ],
        answer: "The Doctor at /setup reads the whole machine — database, tables, assets, the PDF press, stalled imprints, stalled publish jobs, transport, orphaned logs — and states each one plainly. Press Repair and it fixes everything fixable by itself: seeds the ledger, restarts wedged imprints, re-queues jobs, purges orphans."
    },
    {
        id: "stuck",
        topics: [
            "stuck",
            "hanging",
            "running",
            "forever",
            "spin",
            "wedge",
            "queued"
        ],
        answer: "If an imprint sits in `queued/drafting/setting` past twelve minutes, /setup flags it as stalled. Repair either closes it out (it had finished but died before writing) or restarts the seven phases from scratch. Publish jobs get the same treatment."
    },
    {
        id: "db",
        topics: [
            "database",
            "postgres",
            "connection",
            "database_url",
            "env",
            "500",
            "drizzle",
            "schema"
        ],
        answer: "DATABASE_URL lives in a file called .env beside package.json. The app walks up from its working folder to find it, so the usual cause is the file simply not existing. One line: DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db. For schema changes run `npx drizzle-kit push`."
    },
    {
        id: "poster",
        topics: [
            "poster",
            "marketing",
            "kit",
            "hook",
            "caption",
            "blurb",
            "email",
            "a+",
            "ad"
        ],
        answer: "Every book ships with a 1200×1800 poster (SVG, jacket art embedded, printable) and a marketing kit: six hooks, six social captions, four A+ modules, an email blast, back-cover copy, author bio and the positioning line. Tap any field to copy it."
    },
    {
        id: "keywords",
        topics: [
            "keyword",
            "keywords",
            "category",
            "categories",
            "listing",
            "seo",
            "rank"
        ],
        answer: "The imprint sheet produces exactly seven keyword phrases under fifty characters with no brands and no repeats, plus three full browse paths — and the Pro Desk validates both against KDP's rules, so a listing can't be rejected for a malformed category path."
    },
    {
        id: "price",
        topics: [
            "price",
            "royalty",
            "4.99",
            "70%",
            "money",
            "earn"
        ],
        answer: "Prices default to the shelf's sweet spot ($2.99–$9.99 for the 70% royalty band). The Pro Desk flags anything outside the band and tells you what it costs you in the split."
    },
    {
        id: "bot",
        topics: [
            "bot",
            "agent",
            "who are you",
            "help",
            "assistant",
            "support"
        ],
        answer: "I am the press floor bot: I know every part of this app — setup, keys, the seven phases, the serial engine, KDP, the Doctor — and I answer with no API key at all. Ask me anything about running the app; if a model key is configured I also answer in free-form language."
    },
    {
        id: "files",
        topics: [
            "where",
            "files",
            "saved",
            "folder",
            "output",
            "download"
        ],
        answer: "Books are stored in PostgreSQL (manuscript, plates, metadata, craft, jobs) and rendered to PDF on demand — nothing is written to disk. Download them from the studio, or take the whole day as one zip from the day-bundle button."
    },
    {
        id: "install",
        topics: [
            "install",
            "start",
            "run",
            "npm",
            "dev",
            "build",
            "server",
            "host"
        ],
        answer: "npm install, then npm run dev for the working press (or npm run build && npm start for production). The Doctor at /setup tells you whether the database, assets and press are actually healthy before you trust the first run."
    },
    {
        id: "slots",
        topics: [
            "slot",
            "slots",
            "change",
            "edit",
            "genre",
            "custom",
            "my own",
            "title"
        ],
        answer: "The run form under the slate takes a working title and a shelf — a title you type becomes the book's title when a model is live. Slots themselves are the four shelves of the day; the shelf list lives in src/lib/categories.ts if you want to swap niches."
    },
    {
        id: "cover",
        topics: [
            "cover",
            "art",
            "image",
            "plate",
            "jacket",
            "thumbnail"
        ],
        answer: "Covers and the three interior plates come from the image model when a key is present, otherwise from the bundled engraving set — either way they are seated at 14%, 47% and 86% of the text block so the Look Inside sample opens and closes on an image. The thumbnail test checks the jacket at Amazon's 100px."
    }
];
const STOP = new Set([
    "the",
    "a",
    "an",
    "is",
    "to",
    "of",
    "in",
    "on",
    "and",
    "how",
    "do",
    "i",
    "my",
    "it",
    "for",
    "with",
    "what",
    "this",
    "app",
    "can"
]);
function tokens(s) {
    return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w)=>w && !STOP.has(w));
}
function localAnswer(message) {
    const asked = tokens(message);
    let best = null;
    let bestScore = 0;
    for (const e of KB){
        let score = 0;
        for (const t of e.topics)if (asked.includes(t)) score += 3;
        for (const t of tokens(e.answer))if (asked.includes(t)) score += 1;
        if (score > bestScore) {
            bestScore = score;
            best = e;
        }
    }
    const suggestions = KB.filter((e)=>e.id !== best?.id).slice(0, 4).map((e)=>e.topics[0].replace(/^\w/, (c)=>c.toUpperCase()));
    if (!best || bestScore < 3) {
        return {
            reply: "I do not have a confident answer for that one yet. I can help with: the one-time Kindle setup, free model keys, FREE_MODE, running the four-book slate, the 30-part serial, downloads (PDF, poster, kit, zip), craft grades, the Doctor and anything stuck. Ask about any of those.",
            suggestions: [
                "Kindle setup",
                "free keys",
                "run the slate",
                "what is the Doctor"
            ],
            entry: null
        };
    }
    return {
        reply: best.answer,
        suggestions,
        entry: best
    };
}
async function ask(message) {
    const local = localAnswer(message);
    const provider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$providers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["textProvider"])();
    if (!provider) return {
        reply: local.reply,
        source: "local",
        suggestions: local.suggestions
    };
    const context = local.entry ? local.entry.answer : local.reply;
    const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$providers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["complete"])(`You are the support bot for IMPRINT, a daily novel press (Next.js + Postgres).
Answer in at most 90 words, plain and concrete, no markdown headers.

USER ASKED: ${message}

HOUSE KNOWLEDGE (trust this over anything you assume):
${context}`, 0.5);
    if (!res) return {
        reply: local.reply,
        source: "local",
        suggestions: local.suggestions
    };
    const text = res.text.trim().replace(/^["']|["']$/g, "");
    return {
        reply: text.length > 40 ? text : local.reply,
        source: text.length > 40 ? "model" : "local",
        suggestions: local.suggestions
    };
}
}),
"[project]/src/lib/providers.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Free-tier model routing, with failover: if the first provider errors, the
 * next configured one answers instead of the phase failing. Keys are read
 * server-side only; the browser never sees them. Every call is optional —
 * with no key the press runs its bundled specimen manuscript.
 */ __turbopack_context__.s([
    "complete",
    ()=>complete,
    "configuredProviders",
    ()=>configuredProviders,
    "extractJson",
    ()=>extractJson,
    "generateImage",
    ()=>generateImage,
    "imageProvider",
    ()=>imageProvider,
    "providerSummary",
    ()=>providerSummary,
    "textProvider",
    ()=>textProvider
]);
const env = (k)=>{
    const v = process.env[k];
    return v && v.trim() ? v.trim() : undefined;
};
function configuredProviders() {
    const list = [];
    if (env("GEMINI_API_KEY")) list.push({
        id: "gemini",
        label: "Google Gemini",
        model: env("GEMINI_MODEL") || "gemini-2.0-flash"
    });
    if (env("MISTRAL_API_KEY")) list.push({
        id: "mistral",
        label: "Mistral AI",
        model: env("MISTRAL_MODEL") || "mistral-small-latest"
    });
    if (env("NVIDIA_API_KEY")) list.push({
        id: "nvidia",
        label: "NVIDIA NIM",
        model: env("NVIDIA_MODEL") || "nvidia/llama-3.1-nemotron-70b-instruct"
    });
    return list;
}
function textProvider() {
    return configuredProviders()[0] ?? null;
}
function imageProvider() {
    if (env("NVIDIA_API_KEY")) return {
        id: "image",
        label: "NVIDIA image",
        model: env("NVIDIA_IMAGE_MODEL") || "black-forest-labs/flux-1-schnell"
    };
    if (env("GEMINI_API_KEY")) return {
        id: "image",
        label: "Google Gemini image",
        model: env("GEMINI_IMAGE_MODEL") || "gemini-2.0-flash-preview-image-generation"
    };
    return null;
}
function providerSummary() {
    const list = configuredProviders();
    const i = imageProvider();
    return {
        text: list[0] ?? null,
        providers: list.map((p)=>`${p.label} / ${p.model}`),
        image: i,
        configured: list.length > 0,
        envNames: [
            "GEMINI_API_KEY",
            "MISTRAL_API_KEY",
            "NVIDIA_API_KEY",
            "GEMINI_IMAGE_MODEL",
            "NVIDIA_IMAGE_MODEL"
        ]
    };
}
async function call(url, init, ms) {
    const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(ms)
    });
    const body = await res.text();
    if (!res.ok) throw new Error(`${res.status} — ${body.slice(0, 300)}`);
    return JSON.parse(body);
}
async function oneProvider(p, key, prompt, temperature) {
    const chatUrl = p.id === "mistral" ? "https://api.mistral.ai/v1/chat/completions" : "https://integrate.api.nvidia.com/v1/chat/completions";
    for (const strict of [
        true,
        false
    ]){
        try {
            if (p.id === "gemini") {
                const data = await call(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(p.model)}:generateContent?key=${encodeURIComponent(key)}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                role: "user",
                                parts: [
                                    {
                                        text: prompt
                                    }
                                ]
                            }
                        ],
                        generationConfig: {
                            temperature,
                            maxOutputTokens: 8192,
                            ...strict ? {
                                responseMimeType: "application/json"
                            } : {}
                        }
                    })
                }, 60000);
                const parts = data?.candidates?.[0]?.content?.parts ?? [];
                const text = parts.map((x)=>x?.text ?? "").join("");
                if (text.trim()) return text;
                return null;
            }
            const data = await call(chatUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${key}`
                },
                body: JSON.stringify({
                    model: p.model,
                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],
                    temperature,
                    max_tokens: 8192,
                    ...strict ? {
                        response_format: {
                            type: "json_object"
                        }
                    } : {}
                })
            }, 60000);
            const text = data?.choices?.[0]?.message?.content ?? "";
            if (String(text).trim()) return String(text);
            return null;
        } catch (err) {
            if (!strict) console.error("[providers]", p.id, err instanceof Error ? err.message : err);
            // strict rejected the option → the plain retry below already ran
            if (strict) continue;
            return null;
        }
    }
    return null;
}
async function complete(prompt, temperature = 0.9) {
    for (const p of configuredProviders()){
        const key = env(p.id === "gemini" ? "GEMINI_API_KEY" : p.id === "mistral" ? "MISTRAL_API_KEY" : "NVIDIA_API_KEY");
        if (!key) continue;
        try {
            const text = await oneProvider(p, key, prompt, temperature);
            if (text) return {
                text,
                provider: p
            };
        } catch (err) {
            console.error("[providers]", p.id, err instanceof Error ? err.message : err);
        }
    }
    return null;
}
async function generateImage(prompt) {
    const p = imageProvider();
    if (!p) return null;
    try {
        if (env("NVIDIA_API_KEY")) {
            const data = await call("https://integrate.api.nvidia.com/v1/images/generations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${env("NVIDIA_API_KEY")}`
                },
                body: JSON.stringify({
                    model: env("NVIDIA_IMAGE_MODEL") || "black-forest-labs/flux-1-schnell",
                    prompt,
                    n: 1,
                    response_format: "b64_json",
                    width: 1024,
                    height: 1536
                })
            }, 90000);
            const b64 = data?.data?.[0]?.b64_json;
            if (b64) return {
                b64,
                provider: p
            };
        }
        if (env("GEMINI_API_KEY")) {
            const gp = env("GEMINI_IMAGE_MODEL") || "gemini-2.0-flash-preview-image-generation";
            const data = await call(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(gp)}:generateContent?key=${encodeURIComponent(env("GEMINI_API_KEY") || "")}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            role: "user",
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ],
                    generationConfig: {
                        temperature: 0.8,
                        responseModalities: [
                            "TEXT",
                            "IMAGE"
                        ]
                    }
                })
            }, 90000);
            const parts = data?.candidates?.[0]?.content?.parts ?? [];
            const inline = parts.find((x)=>x?.inlineData?.data);
            if (inline?.inlineData?.data) return {
                b64: inline.inlineData.data,
                provider: {
                    id: "image",
                    label: "Google Gemini image",
                    model: gp
                }
            };
        }
        return null;
    } catch (err) {
        console.error("[providers:image]", err instanceof Error ? err.message : err);
        return null;
    }
}
function extractJson(raw) {
    const cleaned = raw.trim().replace(/^\uFEFF?```(?:json)?/i, "").replace(/```\s*$/, "").trim();
    const candidates = [
        cleaned
    ];
    const o = cleaned.indexOf("{");
    const c = cleaned.indexOf("[");
    const start = Math.min(o === -1 ? Infinity : o, c === -1 ? Infinity : c);
    if (Number.isFinite(start)) candidates.push(cleaned.slice(start));
    for (const a of candidates){
        try {
            return JSON.parse(a);
        } catch  {
        /* next */ }
    }
    const s = cleaned.indexOf("{");
    const e = cleaned.lastIndexOf("}");
    if (s !== -1 && e > s) {
        try {
            return JSON.parse(cleaned.slice(s, e + 1));
        } catch  {
        /* give up */ }
    }
    return null;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1xbe-ljar_yf3._.js.map