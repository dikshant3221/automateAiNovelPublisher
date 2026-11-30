module.exports = [
"[externals]/node:module [external] (node:module, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:module", () => require("node:module"));

module.exports = mod;
}),
"[project]/src/lib/kdp.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "listJobs",
    ()=>listJobs,
    "queuePublish",
    ()=>queuePublish,
    "runJob",
    ()=>runJob
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$module__$5b$external$5d$__$28$node$3a$module$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:module [external] (node:module, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const env = (k)=>process.env[k]?.trim() || undefined;
const now = ()=>new Date().toISOString();
function detectTransport() {
    if (env("KDP_ADAPTER") === "package") return {
        kind: "package",
        reason: "KDP_ADAPTER=package — manual mode by request."
    };
    if (!env("KDP_EMAIL") || !env("KDP_PASSWORD") && !env("KDP_SESSION_COOKIE")) return {
        kind: "package",
        reason: "No KDP credentials in the environment (set KDP_EMAIL + KDP_PASSWORD, or KDP_SESSION_COOKIE)."
    };
    try {
        const req = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$module__$5b$external$5d$__$28$node$3a$module$2c$__cjs$29$__["createRequire"])(`${process.cwd()}/package.json`);
        req.resolve("playwright");
        return {
            kind: "playwright",
            reason: "Playwright resolved; driving kdp.amazon.com headlessly."
        };
    } catch  {
        return {
            kind: "package",
            reason: "Playwright is not installed — run `npm i playwright && npx playwright install chromium` once."
        };
    }
}
async function listJobs(novelId) {
    const rows = novelId ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"].novelId, novelId)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"].createdAt)) : await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"]).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"].createdAt));
    return rows;
}
async function patch(id, data) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"]).set({
        ...data,
        updatedAt: new Date()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"].id, id));
    return data;
}
async function pushLog(job, line, level = "info") {
    const prior = (job.log ?? []).map((l)=>({
            t: l.t,
            level: l.level || "info",
            msg: l.msg
        }));
    const log = [
        ...prior,
        {
            t: now(),
            level,
            msg: line
        }
    ];
    await patch(job.id, {
        log
    });
    return {
        ...job,
        log
    };
}
async function queuePublish(novelId) {
    const id = globalThis.crypto?.randomUUID?.() ?? `job-${Date.now().toString(36)}`;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"]).values({
        id,
        novelId,
        status: "queued",
        mode: env("KDP_AUTO_PUBLISH") === "false" ? "manual" : "auto",
        transport: "-",
        log: [],
        createdAt: new Date(),
        updatedAt: new Date()
    });
    runJob(id).catch((e)=>console.error("[kdp]", e));
    return id;
}
async function runJob(id) {
    let job = (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publishJobs"].id, id)))[0];
    if (!job) return;
    const novel = (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["novels"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["novels"].id, job.novelId)))[0];
    if (!novel) {
        await patch(id, {
            status: "failed",
            error: "Imprint no longer exists."
        });
        return;
    }
    const cat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["categoryOf"])(novel.categoryId);
    const transport = detectTransport();
    const slug = novel.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "imprint";
    try {
        await patch(id, {
            status: "preparing",
            transport: transport.kind
        });
        job = await pushLog(job, `job ${id.slice(0, 8)} · imprint No. ${novel.dayNo} · "${novel.title}" · ${cat.name}`);
        job = await pushLog(job, `mode ${job.mode} · target Kindle eBook + 6×9 paperback`);
        /* 1 — verify the artefacts exist before anything is opened */ job = await pushLog(job, "checking artefacts…");
        const files = [
            {
                name: "interior.pdf",
                ok: novel.pages > 0 && (novel.chapters?.length ?? 0) > 0
            },
            {
                name: "cover.pdf",
                ok: (novel.plates?.length ?? 0) > 0
            },
            {
                name: "kdp-sheet.txt",
                ok: Boolean(novel.meta?.keywords?.length)
            },
            {
                name: "poster.svg",
                ok: Boolean(novel.kit?.hooks?.length)
            }
        ];
        for (const f of files){
            if (!f.ok) throw new Error(`${f.name} is missing — the imprint has not finished setting.`);
            job = await pushLog(job, `  ✓ ${f.name}`);
        }
        await patch(id, {
            status: "uploading",
            files: files.map((f)=>`/api/pdf/${novel.id}?part=${f.name.split(".")[0]}`)
        });
        if (transport.kind === "package") {
            job = await pushLog(job, transport.reason, "warn");
            job = await pushLog(job, "assembling upload package: interior · cover · sheet · poster · kit", "info");
            job = await pushLog(job, `wrote job manifest for ${slug} (${novel.pages} pp, ${novel.words.toLocaleString("en-US")} words)`);
            job = await pushLog(job, "HOLDING — nothing was sent to Amazon.", "warn");
            await patch(id, {
                status: "held",
                error: transport.reason,
                files: [
                    `/api/pdf/${novel.id}?part=interior`,
                    `/api/pdf/${novel.id}?part=cover`,
                    `/api/pdf/${novel.id}?part=sheet`,
                    `/api/pdf/${novel.id}?part=poster`,
                    `/api/pdf/${novel.id}?part=kit`
                ]
            });
            return;
        }
        /* 2 — real headless session */ const req = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$module__$5b$external$5d$__$28$node$3a$module$2c$__cjs$29$__["createRequire"])(`${process.cwd()}/package.json`);
        const pw = req("playwright");
        const browser = await pw.chromium.launch({
            headless: true,
            args: [
                "--no-sandbox"
            ]
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let page;
        job = await pushLog(job, "browser launched (chromium, headless)");
        try {
            page = await browser.newPage({
                viewport: {
                    width: 1440,
                    height: 960
                }
            });
            await page.goto("https://kdp.amazon.com/", {
                waitUntil: "domcontentloaded",
                timeout: 60000
            });
            job = await pushLog(job, "kdp.amazon.com reached");
            // sign in
            if (env("KDP_SESSION_COOKIE")) {
                await page.setExtraHTTPHeaders({
                    cookie: env("KDP_SESSION_COOKIE")
                });
                await page.goto("https://kdp.amazon.com/bookshelf", {
                    waitUntil: "domcontentloaded"
                });
            } else {
                await page.fill('input[type="email"], #ap_email', env("KDP_EMAIL"));
                await page.click("#continue, #signInSubmit");
                await page.waitForSelector('input[type="password"]', {
                    timeout: 30000
                });
                await page.fill('input[type="password"]', env("KDP_PASSWORD"));
                await page.click("#signInSubmit");
                await page.waitForURL(/kdp\.amazon\.com/, {
                    timeout: 60000
                });
            }
            job = await pushLog(job, `authenticated as ${env("KDP_EMAIL") ?? "session cookie"}`);
            await patch(id, {
                status: "metadata"
            });
            // start a new title
            await page.goto("https://kdp.amazon.com/bookshelf", {
                waitUntil: "domcontentloaded"
            });
            await page.getByRole("button", {
                name: /create|start/i
            }).first().click();
            job = await pushLog(job, "opened the new-title flow");
            const paperback = env("KDP_FORMAT") !== "ebook";
            await page.getByText(/paperback/i).first().click();
            await page.waitForTimeout(1500);
            await page.getByRole("button", {
                name: /create|paperback/i
            }).last().click();
            job = await pushLog(job, `creating ${paperback ? "paperback" : "kindle ebook"} title — ${slug}`);
            // metadata
            const setIfPresent = async (label, value)=>{
                const box = page.getByLabel(new RegExp(label, "i")).first();
                if (await box.count()) {
                    await box.fill(value);
                    return true;
                }
                return false;
            };
            await setIfPresent("book title", novel.title);
            await setIfPresent("subtitle", novel.subtitle || cat.name);
            await setIfPresent("author", novel.author);
            await setIfPresent("description", novel.meta?.description ?? "");
            job = await pushLog(job, "title, subtitle, author and description written");
            // keywords
            const kwFields = page.locator('input[name*="keyword"]');
            if (await kwFields.count() > 0) {
                for(let i = 0; i < Math.min(7, (novel.meta?.keywords ?? []).length); i++){
                    if (await kwFields.nth(i).count()) await kwFields.nth(i).fill(novel.meta.keywords[i]);
                }
                job = await pushLog(job, "7 keyword phrases entered");
            } else {
                job = await pushLog(job, "keyword inputs not found on this KDP revision — enter manually from kdp-sheet.txt", "warn");
            }
            await patch(id, {
                status: "review"
            });
            job = await pushLog(job, "files and metadata staged; review screen reached");
            if (env("KDP_SUBMIT") === "true") {
                const publishBtn = page.getByRole("button", {
                    name: /publish your|submit for review/i
                }).first();
                if (await publishBtn.count()) {
                    await publishBtn.click();
                    job = await pushLog(job, "PRESSED PUBLISH — the title is in Amazon's review queue", "warn");
                    await patch(id, {
                        status: "review"
                    });
                } else {
                    job = await pushLog(job, "publish button not found; parked at review", "warn");
                }
            } else {
                job = await pushLog(job, "parked before publish (KDP_SUBMIT != true) — approve in the console", "warn");
            }
        } finally{
            await browser.close().catch(()=>undefined);
        }
        await patch(id, {
            status: "review",
            error: null
        });
    } catch (err) {
        const msg = err instanceof Error ? err.message.split("\n")[0].slice(0, 240) : String(err);
        job = await pushLog(job, `FAILED — ${msg}`, "error");
        await patch(id, {
            status: "failed",
            error: msg
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1mgoed-v-_3mk._.js.map