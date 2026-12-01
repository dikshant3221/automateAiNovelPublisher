module.exports = [
"[project]/src/components/assistant.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Assistant",
    ()=>Assistant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function Assistant() {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [msgs, setMsgs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sugs, setSugs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const endRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open || msgs.length) return;
        fetch("/api/assistant").then((r)=>r.json()).then((d)=>{
            setMsgs([
                {
                    role: "bot",
                    text: d.greeting
                }
            ]);
            setSugs(d.topics?.slice(0, 5) ?? []);
        }).catch(()=>setMsgs([
                {
                    role: "bot",
                    text: "I could not reach the answer engine."
                }
            ]));
    }, [
        open,
        msgs.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        endRef.current?.scrollIntoView({
            block: "end"
        });
    }, [
        msgs,
        open
    ]);
    async function send(text) {
        const q = text.trim();
        if (!q || busy) return;
        setBusy(true);
        setInput("");
        setMsgs((m)=>[
                ...m,
                {
                    role: "user",
                    text: q
                }
            ]);
        try {
            const res = await fetch("/api/assistant", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: q
                })
            });
            const d = await res.json();
            setMsgs((m)=>[
                    ...m,
                    {
                        role: "bot",
                        text: d.reply ?? "No answer.",
                        source: d.source
                    }
                ]);
            if (d.suggestions?.length) setSugs(d.suggestions);
        } catch  {
            setMsgs((m)=>[
                    ...m,
                    {
                        role: "bot",
                        text: "The answer engine did not answer. Try /setup for the full manual."
                    }
                ]);
        } finally{
            setBusy(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((o)=>!o),
                "aria-label": "Ask the press floor bot",
                className: "fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-ink bg-ink px-4 py-3 label text-paper shadow-[0_16px_30px_-14px_rgba(18,17,15,0.8)] transition-colors hover:bg-verm hover:border-verm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                        className: "h-5 w-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/assistant.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    open ? "Close" : "Ask the bot"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/assistant.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-20 right-5 z-50 flex h-[520px] max-h-[70vh] w-[min(380px,calc(100vw-2.5rem))] flex-col border border-ink bg-paper shadow-[0_30px_60px_-24px_rgba(18,17,15,0.75)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "flex items-center justify-between border-b border-ink/25 bg-ink px-4 py-3 text-paper",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "label",
                                children: "Press floor bot"
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 69,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "label text-paper/50",
                                children: "works with no key"
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/assistant.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
                        children: [
                            msgs.map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: m.role === "user" ? "flex justify-end" : "",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `max-w-[92%] px-3 py-2 text-[13px] leading-relaxed ${m.role === "user" ? "bg-ink text-paper" : "border border-ink/20 bg-white/70 text-ink"}`,
                                        children: [
                                            m.text,
                                            m.source === "model" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-1 block label text-greige-dk",
                                                children: "model-assisted"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/assistant.tsx",
                                                lineNumber: 84,
                                                columnNumber: 43
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/assistant.tsx",
                                        lineNumber: 76,
                                        columnNumber: 17
                                    }, this)
                                }, i, false, {
                                    fileName: "[project]/src/components/assistant.tsx",
                                    lineNumber: 75,
                                    columnNumber: 15
                                }, this)),
                            busy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "label text-greige-dk",
                                children: "thinking…"
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 88,
                                columnNumber: 21
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: endRef
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/assistant.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5 border-t border-ink/20 px-3 py-2.5",
                        children: sugs.slice(0, 4).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>send(s),
                                className: "border border-ink/30 px-2 py-1 font-mono text-[10.5px] transition-colors hover:border-verm hover:text-verm",
                                children: s
                            }, s, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 94,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/assistant.tsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: (e)=>{
                            e.preventDefault();
                            send(input);
                        },
                        className: "flex border-t border-ink/25",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: input,
                                onChange: (e)=>setInput(e.target.value),
                                placeholder: "Ask anything about the app…",
                                className: "flex-1 bg-white px-3 py-3 text-[13px] outline-none focus:bg-paper-2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                disabled: busy,
                                className: "bg-verm px-4 label text-paper transition-colors hover:bg-ink disabled:opacity-50",
                                children: "Send"
                            }, void 0, false, {
                                fileName: "[project]/src/components/assistant.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/assistant.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/assistant.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/assistant.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/checkout.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CheckoutButton",
    ()=>CheckoutButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$plans$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/plans.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function CheckoutButton({ plan, children, className, onDone }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [done, setDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$plans$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PLANS"][plan];
    async function pay(e) {
        e.preventDefault();
        setBusy(true);
        setErr("");
        const f = new FormData(e.currentTarget);
        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    plan: f.get("plan"),
                    name: f.get("name"),
                    card: f.get("card"),
                    exp: f.get("exp"),
                    cvc: f.get("cvc")
                })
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
        } finally{
            setBusy(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>{
                    setOpen(true);
                    setDone(false);
                    setErr("");
                },
                className: className,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/checkout.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-0 backdrop-blur-[3px] sm:items-center sm:p-6",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": `Subscribe to ${p.name}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grain w-full max-w-md border border-ink bg-paper stamp",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between border-b border-ink/25 px-6 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-greige-dk",
                                    children: "Checkout · test mode"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 70,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setOpen(false),
                                    className: "label text-greige-dk hover:text-verm",
                                    "aria-label": "Close",
                                    children: "Close ✕"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/checkout.tsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this),
                        done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-8 py-12 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                                    className: "mx-auto h-16 w-16 text-verm"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-5 font-display text-3xl",
                                    children: [
                                        p.name,
                                        " is live"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 79,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mx-auto mt-3 max-w-[34ch] text-sm leading-relaxed text-greige-dk",
                                    children: [
                                        p.limit,
                                        " imprint",
                                        p.limit > 1 ? "s" : "",
                                        " every ",
                                        p.windowDays === 1 ? "day" : "7 days",
                                        ", renews in 30 days. Nothing was charged — this workspace runs in test mode."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 80,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/studio",
                                    onClick: ()=>setOpen(false),
                                    className: "mt-6 inline-block bg-ink px-6 py-3 label text-paper hover:bg-verm",
                                    children: "Go to the studio"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 84,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/checkout.tsx",
                            lineNumber: 77,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: pay,
                            className: "px-6 py-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border border-ink/25 bg-paper-2 px-4 py-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-baseline justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-display text-xl",
                                                    children: p.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-xl tabular-nums",
                                                    children: [
                                                        "$",
                                                        p.price,
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-greige-dk",
                                                            children: " /mo"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/checkout.tsx",
                                                            lineNumber: 95,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 91,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-xs text-greige-dk",
                                            children: p.blurb
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 98,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 90,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "mt-5 block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "Name on card"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 102,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "name",
                                            defaultValue: "Studio Workspace",
                                            autoComplete: "cc-name",
                                            className: "mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 103,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 101,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "mt-4 block",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "Card number"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 108,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            name: "card",
                                            defaultValue: "4242 4242 4242 4242",
                                            inputMode: "numeric",
                                            autoComplete: "cc-number",
                                            className: "mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 109,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 107,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 grid grid-cols-2 gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label text-greige-dk",
                                                    children: "Expiry"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "exp",
                                                    defaultValue: "04/29",
                                                    placeholder: "MM/YY",
                                                    className: "mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 116,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 114,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label text-greige-dk",
                                                    children: "CVC"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    name: "cvc",
                                                    defaultValue: "311",
                                                    inputMode: "numeric",
                                                    placeholder: "311",
                                                    className: "mt-1.5 w-full border border-ink/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums outline-none focus:border-verm"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/checkout.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/checkout.tsx",
                                            lineNumber: 119,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 113,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "hidden",
                                    name: "plan",
                                    value: plan
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 126,
                                    columnNumber: 17
                                }, this),
                                err ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 border-l-2 border-verm pl-3 text-sm text-verm-dk",
                                    children: err
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 127,
                                    columnNumber: 24
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    disabled: busy,
                                    className: "mt-6 w-full bg-ink py-3.5 label text-paper transition-colors hover:bg-verm disabled:opacity-50",
                                    children: busy ? "Writing the charge…" : p.price ? `Subscribe — $${p.price} / month` : "Switch to Proof"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 129,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 text-center text-[11px] leading-relaxed text-greige-dk",
                                    children: "Test mode · no card is transmitted or charged. Stripe-ready handler."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/checkout.tsx",
                                    lineNumber: 133,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/checkout.tsx",
                            lineNumber: 89,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/checkout.tsx",
                    lineNumber: 68,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/checkout.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/checkout.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/seal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** The house printer's mark — drawn, not generated, so it holds at 16px. */ __turbopack_context__.s([
    "Seal",
    ()=>Seal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Seal({ className = "w-8 h-8", color = "currentColor" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 100",
        className: className,
        role: "img",
        "aria-label": "Imprint printer's seal",
        fill: "none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "50",
                cy: "50",
                r: "47",
                stroke: color,
                strokeWidth: "1.4"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 5,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "50",
                cy: "50",
                r: "41.5",
                stroke: color,
                strokeWidth: "0.6"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                id: "imprint-ring",
                d: "M50 50 m -33 0 a 33 33 0 1 1 66 0 a 33 33 0 1 1 -66 0",
                fill: "none",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                fill: color,
                style: {
                    fontFamily: "var(--font-mono)",
                    fontSize: 7.6,
                    letterSpacing: "2.1px"
                },
                textLength: "206",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textPath", {
                    href: "#imprint-ring",
                    startOffset: "2",
                    children: "IMPRINT · DAILY NOVEL PRESS · MMXXVI ·"
                }, void 0, false, {
                    fileName: "[project]/src/components/seal.tsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 27 C 58.5 40 61.5 48.5 61.5 55 C 61.5 63.5 56.5 70.5 50 74.5 C 43.5 70.5 38.5 63.5 38.5 55 C 38.5 48.5 41.5 40 50 27 Z",
                stroke: color,
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 40.5 L50 70",
                stroke: color,
                strokeWidth: "1.1"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "50",
                cy: "54",
                r: "3.4",
                fill: color
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M31.5 55 L36.5 55 M63.5 55 L68.5 55",
                stroke: color,
                strokeWidth: "1.2"
            }, void 0, false, {
                fileName: "[project]/src/components/seal.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/seal.tsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/shelf-picker.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShelfPicker",
    ()=>ShelfPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ages.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const CAT_BY_ID = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].map((c)=>[
        c.id,
        c
    ]));
const BAND_BY_ID = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"].map((b)=>[
        b.id,
        b
    ]));
function Badge({ color, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-block px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white",
        style: {
            background: color
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/shelf-picker.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
const AGE_COLORS = {
    middle: "#7C4700",
    ya: "#003566",
    na: "#9B2D7F",
    adult: "#1B4332",
    mature: "#1A1A2E"
};
function ShelfPicker({ initial, onRun, busy }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [slots, setSlots] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initial.length === 5 ? initial : [
        1,
        2,
        3,
        4,
        5
    ].map((s)=>({
            slot: s,
            categoryId: initial[s - 1]?.categoryId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"][s * 3 % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].length].id,
            ageBand: initial[s - 1]?.ageBand || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"][s - 1].id,
            customTitle: initial[s - 1]?.customTitle || ""
        })));
    function update(slot, field, value) {
        setSlots((prev)=>prev.map((s)=>s.slot === slot ? {
                    ...s,
                    [field]: value
                } : s));
    }
    const usedCategories = slots.map((s)=>s.categoryId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: !open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: ()=>setOpen(true),
            className: "flex items-center gap-2 border border-dashed border-ink/40 px-4 py-2 label text-greige-dk transition-colors hover:border-verm hover:text-verm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "⚙"
                }, void 0, false, {
                    fileName: "[project]/src/components/shelf-picker.tsx",
                    lineNumber: 70,
                    columnNumber: 11
                }, this),
                " Customise today's 5 shelves"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shelf-picker.tsx",
            lineNumber: 65,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full border border-ink/30 bg-white/80 shadow-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between border-b border-ink/20 bg-paper-2 px-4 py-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "label",
                            children: "Pick your 5 shelves for today"
                        }, void 0, false, {
                            fileName: "[project]/src/components/shelf-picker.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setOpen(false),
                            className: "label text-greige-dk hover:text-verm",
                            children: "Close ✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/shelf-picker.tsx",
                            lineNumber: 77,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shelf-picker.tsx",
                    lineNumber: 75,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "divide-y divide-ink/10",
                    children: slots.map((s)=>{
                        const cat = CAT_BY_ID[s.categoryId] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"][0];
                        const band = BAND_BY_ID[s.ageBand] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"][s.slot - 1];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-start gap-3 px-4 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-1 w-10 shrink-0 font-mono text-[11px] tabular-nums text-verm",
                                    children: [
                                        "SLOT ",
                                        String(s.slot).padStart(2, "0")
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                    lineNumber: 94,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-1 flex-col gap-1 basis-[220px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "Shelf / Genre"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 100,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            value: s.categoryId,
                                            onChange: (e)=>update(s.slot, "categoryId", e.target.value),
                                            className: "border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: c.id,
                                                    children: [
                                                        c.name,
                                                        usedCategories.filter((x)=>x === c.id).length > 1 ? " (used)" : ""
                                                    ]
                                                }, c.id, true, {
                                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                                    lineNumber: 107,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 101,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-1 mt-1",
                                            children: cat.tropes.slice(0, 3).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "border border-ink/20 px-1.5 py-0.5 font-mono text-[9px] text-greige-dk",
                                                    children: t
                                                }, t, false, {
                                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 113,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                    lineNumber: 99,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1 basis-[160px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "Age range"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 122,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            value: s.ageBand,
                                            onChange: (e)=>update(s.slot, "ageBand", e.target.value),
                                            className: "border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: b.id,
                                                    children: [
                                                        b.name,
                                                        " (",
                                                        b.range,
                                                        ")"
                                                    ]
                                                }, b.id, true, {
                                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 123,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Badge, {
                                            color: AGE_COLORS[band.id] ?? "#666",
                                            children: [
                                                band.name,
                                                " · ",
                                                band.range
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 134,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                    lineNumber: 121,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1 flex-1 basis-[200px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "Custom title (optional)"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 139,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            value: s.customTitle,
                                            onChange: (e)=>update(s.slot, "customTitle", e.target.value),
                                            placeholder: "Leave blank for AI to name it",
                                            className: "border border-ink/30 bg-white px-2 py-2 text-[13px] outline-none focus:border-verm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 140,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                    lineNumber: 138,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "basis-full pl-10 text-[12px] leading-relaxed text-greige-dk",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "text-ink",
                                            children: cat.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 150,
                                            columnNumber: 21
                                        }, this),
                                        " — ",
                                        cat.why.slice(0, 110),
                                        "…",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "ml-2 text-verm",
                                            children: [
                                                "comps: ",
                                                cat.comps.join(", ")
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/shelf-picker.tsx",
                                            lineNumber: 151,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shelf-picker.tsx",
                                    lineNumber: 149,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, s.slot, true, {
                            fileName: "[project]/src/components/shelf-picker.tsx",
                            lineNumber: 92,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/shelf-picker.tsx",
                    lineNumber: 87,
                    columnNumber: 11
                }, this),
                new Set(usedCategories).size < 5 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "border-t border-foil/40 bg-foil/10 px-4 py-2 text-[12px] text-verm-dk",
                    children: "Two slots share the same shelf — the AI will write different stories for each, but it is better to pick different genres."
                }, void 0, false, {
                    fileName: "[project]/src/components/shelf-picker.tsx",
                    lineNumber: 160,
                    columnNumber: 13
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 border-t border-ink/20 px-4 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                onRun(slots);
                                setOpen(false);
                            },
                            disabled: busy,
                            className: "bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40",
                            children: busy ? "Creating novels…" : "Run with these 5 shelves"
                        }, void 0, false, {
                            fileName: "[project]/src/components/shelf-picker.tsx",
                            lineNumber: 167,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[12px] text-greige-dk",
                            children: "Each slot = one complete 50,000-word novel, different genre, different age range."
                        }, void 0, false, {
                            fileName: "[project]/src/components/shelf-picker.tsx",
                            lineNumber: 175,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shelf-picker.tsx",
                    lineNumber: 166,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shelf-picker.tsx",
            lineNumber: 73,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/shelf-picker.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/studio.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Studio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$strategy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/strategy.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$manuscript$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/manuscript.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$specimen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/specimen.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/categories.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ages.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analysis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analysis.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$checkout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/checkout.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$assistant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/assistant.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$virality$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/virality.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shelf$2d$picker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shelf-picker.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const JOB_ACTIVE = [
    "queued",
    "preparing",
    "uploading",
    "metadata"
];
const jobColor = (s)=>s === "failed" ? "text-verm" : s === "review" ? "text-verm" : s === "held" ? "text-foil" : JOB_ACTIVE.includes(s) ? "text-ink" : "text-greige-dk";
;
;
;
;
;
const ROMAN = (n)=>[
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII"
    ][n - 1] ?? String(n);
const RUNNING = [
    "queued",
    "drafting",
    "setting",
    "proofing"
];
const STATE_COLOR = {
    good: "bg-verm",
    ok: "bg-foil",
    weak: "bg-greige"
};
function Panel({ title, right, children, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `border border-ink/25 bg-white/50 ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex items-center justify-between border-b border-ink/25 bg-paper-2 px-4 py-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "label",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    right
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
function Studio({ initialId, novels: initialNovels, quota, provider, dbError }) {
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [list, setList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialNovels);
    const [novelId, setNovelId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialId);
    const [detail, setDetail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [quotaState, setQuota] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(quota);
    const [slate, setSlate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [jobs, setJobs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [customBusy, setCustomBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [genre, setGenre] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$manuscript$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GENRES"][0]);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [openPhase, setOpenPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    const refreshList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        fetch("/api/novel", {
            cache: "no-store"
        }).then((r)=>r.ok ? r.json() : null).then((d)=>{
            if (!d) return;
            if (Array.isArray(d.novels)) setList(d.novels);
            if (d.quota) setQuota(d.quota);
            return d;
        }).catch(()=>undefined);
    }, []);
    const refreshSlate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        fetch("/api/slate", {
            cache: "no-store"
        }).then((r)=>r.ok ? r.json() : null).then((d)=>{
            if (d) setSlate(d);
            if (d?.quota) setQuota(d.quota);
        }).catch(()=>undefined);
    }, []);
    /* ---- publish agent ---- */ const refreshJobs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        fetch("/api/kdp", {
            cache: "no-store"
        }).then((r)=>r.ok ? r.json() : null).then((d)=>d && setJobs(d.jobs ?? [])).catch(()=>undefined);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshJobs();
    }, [
        refreshJobs
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!jobs.some((j)=>JOB_ACTIVE.includes(j.status))) return;
        const iv = setInterval(refreshJobs, 1400);
        return ()=>clearInterval(iv);
    }, [
        jobs,
        refreshJobs
    ]);
    async function publishNow(retry = false) {
        if (!novelId) return;
        setBusy("publish");
        setErr("");
        try {
            const res = await fetch("/api/kdp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    novelId,
                    retry: retry ? "1" : undefined
                })
            });
            const data = await res.json();
            if (!res.ok) {
                setErr(data?.error ?? "The publish agent would not start.");
                return;
            }
            await refreshJobs();
        } finally{
            setBusy("");
        }
    }
    /* ---- bootstrap ---- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshSlate();
        if (initialId) return;
        fetch("/api/novel").then((r)=>r.json()).then((d)=>{
            if (Array.isArray(d.novels)) setList(d.novels);
            if (d.quota) setQuota(d.quota);
            setNovelId((cur)=>cur ?? d.running?.id ?? d.novels?.[0]?.id ?? null);
        }).catch(()=>setNovelId((cur)=>cur ?? initialNovels[0]?.id ?? null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    /* ---- auto-refresh slate while any slot is cooking ---- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const rows = slate?.rows ?? [];
        const anyCooking = rows.some((r)=>RUNNING.includes(r.status));
        if (!anyCooking) return;
        const iv = setInterval(()=>{
            refreshSlate();
            refreshList();
        }, 2500);
        return ()=>clearInterval(iv);
    }, [
        slate,
        refreshSlate,
        refreshList
    ]);
    /* ---- poll the press while it stamps ---- */ const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (id)=>{
        try {
            const r = await fetch(`/api/novel/${id}`, {
                cache: "no-store"
            });
            if (!r.ok) return undefined;
            const d = await r.json();
            setDetail(d);
            return d;
        } catch  {
            return undefined;
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!novelId) return;
        let alive = true;
        let iv;
        const tick = async ()=>{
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
        return ()=>{
            alive = false;
            if (iv) clearInterval(iv);
        };
    }, [
        novelId,
        load,
        refreshList,
        refreshSlate
    ]);
    const novel = detail?.novel ?? list.find((n)=>n.id === novelId) ?? null;
    const logs = detail?.logs ?? [];
    const status = novel?.status ?? "idle";
    const isRunning = RUNNING.includes(status);
    const chapters = novel?.chapters?.length ? novel.chapters : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$specimen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPECIMEN_CHAPTERS"];
    const meta = novel?.meta ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$manuscript$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SPECIMEN_META"];
    const cat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categoryOf"])(novel?.categoryId);
    const plan = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["readingPlan"])(cat);
    const craft = novel?.craft;
    const kit = novel?.kit;
    async function run(e) {
        e.preventDefault();
        setBusy("run");
        setErr("");
        try {
            const res = await fetch("/api/novel", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    genre
                })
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
            setList((l)=>[
                    data.novel,
                    ...l
                ]);
            setTitle("");
            refreshSlate();
            window.history.replaceState(null, "", `/studio?id=${data.novel.id}`);
        } finally{
            setBusy("");
        }
    }
    async function runSlate() {
        setBusy("slate");
        setErr("");
        try {
            const res = await fetch("/api/slate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: "create"
                })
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
        } finally{
            setBusy("");
        }
    }
    async function runCustomSlate(slots) {
        setCustomBusy(true);
        setErr("");
        try {
            const res = await fetch("/api/slate/custom", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    slots
                })
            });
            const data = await res.json();
            if (!res.ok) {
                setErr(data?.error ?? "Custom slate failed.");
                return;
            }
            if (data.rows?.length) setNovelId(data.rows[0].id);
            refreshSlate();
            refreshList();
        } finally{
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
        } finally{
            setBusy("");
        }
    }
    const copy = (k, v)=>{
        navigator.clipboard?.writeText(v).then(()=>{
            setCopied(k);
            setTimeout(()=>setCopied(null), 1500);
        });
    };
    const field = (k, v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: ()=>copy(k, v),
            className: "group flex w-full items-start gap-3 border-b border-ink/12 px-4 py-2.5 text-left transition-colors hover:bg-verm/6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "label w-[74px] shrink-0 pt-0.5 text-greige-dk",
                    children: k
                }, void 0, false, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 339,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex-1 break-words text-[13px] leading-snug group-hover:text-verm-dk",
                    children: v
                }, void 0, false, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 340,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "label shrink-0 pt-0.5 text-greige-dk group-hover:text-verm",
                    children: copied === k ? "✓" : "copy"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 341,
                    columnNumber: 7
                }, this)
            ]
        }, k, true, {
            fileName: "[project]/src/components/studio.tsx",
            lineNumber: 333,
            columnNumber: 5
        }, this);
    const slateRows = slate?.rows ?? [];
    const slateCats = slate?.categories ?? [];
    const pro = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>novel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analysis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["analysePro"])(novel, cat) : null, [
        novel,
        cat
    ]);
    const myJobs = jobs.filter((j)=>j.novelId === novelId);
    const activeJob = myJobs.find((j)=>JOB_ACTIVE.includes(j.status));
    const lastJob = myJobs[0];
    const fails = pro ? pro.findings.filter((f)=>f.state === "fail").length : 0;
    const warns = pro ? pro.findings.filter((f)=>f.state === "warn").length : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-30 border-b border-ink/25 bg-paper/95 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex h-14 max-w-[1440px] items-center gap-5 px-4 md:px-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/",
                            className: "flex items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                                    className: "h-6 w-6 text-verm"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 360,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-display text-[19px] leading-none",
                                    children: "Imprint"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 361,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 359,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "label hidden text-greige-dk sm:block",
                            children: "Studio"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 363,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-auto flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden font-mono text-[11px] tabular-nums text-greige-dk md:block",
                                    children: [
                                        quotaState.used,
                                        "/",
                                        quotaState.allowed,
                                        " this ",
                                        quotaState.plan.windowDays === 1 ? "day" : "week",
                                        " · ",
                                        quotaState.plan.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 365,
                                    columnNumber: 13
                                }, this),
                                quotaState.remaining === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$checkout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CheckoutButton"], {
                                    plan: "press",
                                    onDone: ()=>window.location.reload(),
                                    className: "bg-verm px-4 py-2 label text-paper hover:bg-ink",
                                    children: "Unlock the full slate"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 369,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-verm",
                                    children: [
                                        quotaState.remaining,
                                        " left"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 377,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 364,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 358,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this),
            dbError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-verm-dk bg-verm text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-[1440px] flex-wrap items-baseline gap-x-5 gap-y-1 px-4 py-3 md:px-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "label shrink-0",
                            children: "Postgres"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 386,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[12.5px] leading-relaxed",
                            children: dbError
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 387,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 385,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 384,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-ink/20 bg-paper-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-[1440px] px-4 py-5 md:px-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-3 mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: runSlate,
                                    disabled: busy !== "",
                                    className: "bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40",
                                    children: busy === "slate" ? "Creating 5 novels…" : "Run the day's slate — 5 novels"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 397,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/api/slate/bundle",
                                    className: "border border-ink/40 px-5 py-3 label transition-colors hover:border-verm hover:text-verm",
                                    children: "↓ Day bundle (.zip)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 405,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-auto font-mono text-[11px] text-greige-dk",
                                    children: [
                                        slateRows.length,
                                        "/5 novels today"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 408,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 396,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shelf$2d$picker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ShelfPicker"], {
                            initial: [
                                1,
                                2,
                                3,
                                4,
                                5
                            ].map((i)=>({
                                    slot: i,
                                    categoryId: slateCats[i - 1]?.id ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"][i * 3 % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$categories$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CATEGORIES"].length].id,
                                    ageBand: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"][i - 1].id,
                                    customTitle: ""
                                })),
                            onRun: runCustomSlate,
                            busy: customBusy || busy !== ""
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 414,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
                            children: (slateCats.length ? slateCats : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AGE_BANDS"].map((_, i)=>({
                                    id: `empty-${i}`,
                                    name: "—"
                                }))).map((c, i)=>{
                                const row = slateRows.find((r)=>r.slot === i + 1);
                                const st = row?.status ?? "idle";
                                const on = row?.id === novelId;
                                const cooking = RUNNING.includes(st);
                                const ready = st === "ready";
                                const ageLabel = row?.ageBand ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ageBandOf"])(row.ageBand) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["bandForSlot"])(i);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        if (row) {
                                            setNovelId(row.id);
                                            setDetail(null);
                                            window.history.replaceState(null, "", `/studio?id=${row.id}`);
                                        }
                                    },
                                    className: `w-full border p-4 text-left transition-all ${on ? "border-verm bg-white shadow-sm" : ready ? "border-ink/30 bg-white/80 hover:border-verm" : cooking ? "border-ink/30 bg-white/60" : "border-dashed border-ink/25 bg-white/30"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] tabular-nums text-verm",
                                                    children: [
                                                        "SLOT ",
                                                        String(i + 1).padStart(2, "0")
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 458,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `label ${ready ? "text-verm" : cooking ? "running-dot text-ink" : st === "error" ? "text-verm-dk" : "text-greige-dk"}`,
                                                    children: cooking ? "cooking…" : st
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 461,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 457,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 font-display text-[18px] leading-tight",
                                            children: slateCats.length ? c.name : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 469,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mt-1 inline-block border border-ink/25 px-1.5 py-0.5 font-mono text-[9px] text-greige-dk",
                                            children: [
                                                ageLabel.name,
                                                " · ",
                                                ageLabel.range
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 470,
                                            columnNumber: 19
                                        }, this),
                                        row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-3 space-y-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[14px] font-semibold leading-snug",
                                                    children: row.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[12px] text-greige-dk",
                                                    children: row.author
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between font-mono text-[10px] tabular-nums text-greige-dk",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        row.words.toLocaleString("en-US"),
                                                                        " w"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 483,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "50,000 w"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 484,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 482,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-1 h-1.5 w-full bg-ink/12 overflow-hidden",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: `h-full transition-[width] duration-700 ${row.words >= 50000 ? "bg-verm" : cooking ? "bg-foil" : "bg-greige"}`,
                                                                style: {
                                                                    width: `${Math.min(100, row.words / 50000 * 100).toFixed(1)}%`
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 487,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 486,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 481,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between font-mono text-[10px] tabular-nums text-greige-dk",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                row.chapters?.length ?? 0,
                                                                " chapters"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 495,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                row.pages,
                                                                " pp"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 496,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 494,
                                                    columnNumber: 23
                                                }, this),
                                                cooking ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-[11px] text-ink/60 italic",
                                                    children: [
                                                        "Writing chapter ",
                                                        (row.chapters?.length ?? 0) + 1,
                                                        "…"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 500,
                                                    columnNumber: 25
                                                }, this) : null,
                                                ready ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 text-[11px] text-verm font-semibold",
                                                    children: "✓ Click to read →"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 506,
                                                    columnNumber: 25
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 476,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 text-[12px] text-greige-dk italic",
                                            children: 'Press "Run the day\'s slate" to start'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 512,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, c.id + i, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 436,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 426,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 394,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 393,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$assistant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Assistant"], {}, void 0, false, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 523,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-ink/20 bg-paper",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: run,
                    className: "mx-auto flex max-w-[1440px] flex-wrap items-end gap-3 px-4 py-4 md:px-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex-1 basis-[240px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-greige-dk",
                                    children: "Working title (optional)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 529,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: title,
                                    onChange: (e)=>setTitle(e.target.value),
                                    placeholder: provider?.configured ? "leave blank to let the premise engine name it" : "bundled specimen — add a key to make it yours",
                                    className: "mt-1 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 530,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 528,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "basis-[190px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-greige-dk",
                                    children: "Shelf"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 538,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    value: genre,
                                    onChange: (e)=>setGenre(e.target.value),
                                    className: "mt-1 w-full border border-ink/30 bg-white px-3 py-2.5 text-sm outline-none focus:border-verm",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$manuscript$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GENRES"].map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: g
                                        }, g, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 545,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 539,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 537,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: busy !== "" || isRunning || quotaState.remaining === 0,
                            className: "bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:cursor-not-allowed disabled:opacity-40",
                            children: busy === "run" ? "Charging the press…" : isRunning ? "Press running…" : "Run one imprint"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 549,
                            columnNumber: 11
                        }, this),
                        err ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "w-full border-l-2 border-verm pl-3 text-sm text-verm-dk",
                            children: err
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 556,
                            columnNumber: 18
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio.tsx",
                    lineNumber: 527,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 526,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "mx-auto grid max-w-[1440px] gap-5 px-4 py-6 md:px-7 xl:grid-cols-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "xl:col-span-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Phase ledger",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `label ${isRunning ? "running-dot text-verm" : "text-greige-dk"}`,
                                    children: status
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 563,
                                    columnNumber: 46
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$strategy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PHASES"].map((p)=>{
                                        const log = logs.find((l)=>l.phase === p.n);
                                        const st = log?.status ?? "pending";
                                        const glyph = st === "done" ? "✓" : st === "running" ? "▸" : st === "error" ? "✕" : "·";
                                        const open = openPhase === p.n;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "border-b border-ink/12 last:border-b-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setOpenPhase(open ? null : p.n),
                                                    className: `flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-verm/6 ${log ? "stamp" : ""}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `mt-0.5 w-5 shrink-0 font-mono text-[13px] ${st === "done" || st === "running" ? "text-verm" : "text-greige"}`,
                                                            children: glyph
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 577,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex items-baseline gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-mono text-[10px] text-greige-dk",
                                                                            children: p.roman
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/studio.tsx",
                                                                            lineNumber: 582,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[14px] font-semibold tracking-tight",
                                                                            children: p.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/studio.tsx",
                                                                            lineNumber: 583,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 581,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "mt-1 block font-mono text-[10.5px] tracking-[0.08em] text-greige-dk",
                                                                    children: log ? `${log.artifact}${log.ms ? ` · ${log.ms}ms` : ""}` : p.provider
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 585,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 580,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 572,
                                                    columnNumber: 21
                                                }, this),
                                                open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-paper-2/70 px-4 pb-4 pt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "font-display text-[13.5px] italic leading-relaxed text-ink/80",
                                                            children: log?.note ?? p.strategy
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 592,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 font-mono text-[10px] tracking-[0.1em] text-verm",
                                                            children: [
                                                                p.budget,
                                                                " · ",
                                                                p.artifact
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 593,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 591,
                                                    columnNumber: 23
                                                }, this) : null
                                            ]
                                        }, p.n, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 571,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 564,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 563,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Run log",
                                className: "mt-5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-h-[240px] overflow-y-auto px-4 py-3 font-mono text-[11px] leading-relaxed text-ink/75",
                                    children: logs.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-greige-dk",
                                        children: "idle — nothing charged against this window yet."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 607,
                                        columnNumber: 17
                                    }, this) : logs.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: l.status === "error" ? "text-verm" : "",
                                            children: [
                                                "[",
                                                String(l.phase).padStart(2, "0"),
                                                "] ",
                                                l.status === "done" ? "set" : l.status,
                                                " · ",
                                                l.label,
                                                l.ms ? ` · ${l.ms}ms` : ""
                                            ]
                                        }, l.id, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 610,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 605,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 604,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio.tsx",
                        lineNumber: 562,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "xl:col-span-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Manuscript",
                            right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[11px] tabular-nums text-greige-dk",
                                children: novel ? `${novel.words.toLocaleString("en-US")} w · ${novel.pages} pp` : "—"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 625,
                                columnNumber: 15
                            }, this),
                            children: !novel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-6 py-20 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                                        className: "mx-auto h-14 w-14 text-ink/25"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 632,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 font-display text-2xl",
                                        children: "The galley is empty."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 633,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mx-auto mt-2 max-w-[38ch] text-sm text-greige-dk",
                                        children: "Run today's slate above — five slots, five shelves, five age ranges — or charge a single imprint."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 634,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 631,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-h-[68vh] overflow-y-auto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-b border-ink/20 px-6 py-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "border border-ink/30 px-2 py-0.5 label",
                                                        children: [
                                                            "No. ",
                                                            novel.dayNo
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 642,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "label text-greige-dk",
                                                        children: cat.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 643,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `label ${novel.demo ? "text-greige-dk" : "text-verm"}`,
                                                        children: novel.demo ? "specimen prose" : `live · ${novel.provider}`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 644,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 641,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95]",
                                                children: novel.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 648,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 label text-greige-dk",
                                                children: [
                                                    novel.author,
                                                    " · ",
                                                    novel.subtitle
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 649,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-5 max-w-[62ch] font-display text-[16px] italic leading-relaxed text-ink/80",
                                                children: novel.logline
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 652,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-5 flex flex-wrap gap-2",
                                                children: [
                                                    "full",
                                                    "epub",
                                                    "interior",
                                                    "wrap",
                                                    "cover",
                                                    "sheet",
                                                    "poster",
                                                    "kit"
                                                ].map((part)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: `/api/pdf/${novel.id}?part=${part}`,
                                                        className: `border px-3 py-1.5 label transition-colors ${part === "full" ? "border-ink bg-ink text-paper hover:border-verm hover:bg-verm" : part === "epub" ? "border-verm/70 text-verm hover:bg-verm hover:text-paper" : "border-ink/35 hover:border-verm hover:text-verm"}`,
                                                        children: [
                                                            "↓",
                                                            " ",
                                                            part === "sheet" ? "kdp sheet" : part === "kit" ? "marketing kit" : part === "epub" ? "epub · kindle" : part === "wrap" ? "cover wrap" : part
                                                        ]
                                                    }, part, true, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 655,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 653,
                                                columnNumber: 19
                                            }, this),
                                            novel.demo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-4 border-l-2 border-verm bg-paper-2 px-4 py-3 text-[13px] leading-relaxed text-greige-dk",
                                                children: "Specimen manuscript — part one is the bundled novel, set in real type. Add GEMINI_API_KEY, MISTRAL_API_KEY or NVIDIA_API_KEY and the press writes five original books a day, one per age range, on their own shelves."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 680,
                                                columnNumber: 21
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 640,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-6 py-6",
                                        children: [
                                            novel.provider === "ledger" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mb-8 border-l-2 border-verm bg-paper-2 px-4 py-3 text-[13px] leading-relaxed text-greige-dk",
                                                children: "Archival ledger row — this day's manuscript was archived out of the hot store. The bundled specimen is set in its place so the galley still reads as a book."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 689,
                                                columnNumber: 21
                                            }, this) : null,
                                            chapters.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                                    className: "mb-10 last:mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "label text-[8px] text-greige-dk",
                                                                    children: "Chapter"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 697,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-display text-[24px] leading-none",
                                                                    children: ROMAN(c.n) ?? c.n
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 698,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "mx-auto mt-3 block h-px w-8 bg-ink"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 699,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-3 font-display text-[17px] font-semibold",
                                                                    children: c.title
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 700,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 696,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-5 space-y-4 font-[Times_New_Roman,serif] text-[15px] leading-[1.62] text-ink/90",
                                                            children: c.paragraphs.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                                                    className: "text-justify indent-[15px]",
                                                                    initial: reduce ? false : {
                                                                        opacity: 0,
                                                                        y: 6
                                                                    },
                                                                    animate: {
                                                                        opacity: 1,
                                                                        y: 0
                                                                    },
                                                                    transition: {
                                                                        duration: 0.35,
                                                                        delay: Math.min(i * 0.04, 0.3)
                                                                    },
                                                                    children: p
                                                                }, i, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 704,
                                                                    columnNumber: 27
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 702,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, c.n, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 695,
                                                    columnNumber: 21
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 687,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 639,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio.tsx",
                            lineNumber: 622,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio.tsx",
                        lineNumber: 621,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "xl:col-span-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Novel stats",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[11px] tabular-nums text-verm",
                                    children: [
                                        novel?.words?.toLocaleString("en-US") ?? "—",
                                        " w"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 728,
                                    columnNumber: 20
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-baseline justify-between font-mono text-[11px] tabular-nums text-greige-dk",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        novel ? novel.words.toLocaleString("en-US") : 0,
                                                        " words"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 732,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "target 50,000 w"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 733,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 731,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-2 h-2 w-full bg-ink/12",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-full bg-verm transition-[width] duration-700",
                                                style: {
                                                    width: `${Math.min(100, (novel?.words ?? 0) / 50000 * 100).toFixed(1)}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 736,
                                                columnNumber: 13
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 735,
                                            columnNumber: 11
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                            className: "mt-4 space-y-1.5 font-mono text-[11px] tabular-nums",
                                            children: [
                                                [
                                                    "chapters",
                                                    novel ? String(novel.chapters?.length ?? 0) : "—"
                                                ],
                                                [
                                                    "pages",
                                                    novel ? String(novel.pages) : "—"
                                                ],
                                                [
                                                    "words",
                                                    novel ? novel.words.toLocaleString("en-US") : "—"
                                                ],
                                                [
                                                    "target",
                                                    "50,000 w · 20 chapters"
                                                ]
                                            ].map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between border-b border-ink/12 pb-1.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            className: "text-greige-dk",
                                                            children: k
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 749,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: v
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 750,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, k, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 748,
                                                    columnNumber: 15
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 741,
                                            columnNumber: 11
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 text-[12px] leading-relaxed text-greige-dk",
                                            children: "Complete, unabridged novel written in a single pass. Master Bot enforces storytelling, emotional stakes, and pacing. Pro Desk Bot automatically repairs continuity and chapter hooks."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 754,
                                            columnNumber: 11
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 730,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 726,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Craft analysis",
                                className: "mt-5",
                                right: craft ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[13px] text-verm",
                                    children: craft.grade
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 761,
                                    columnNumber: 73
                                }, this) : null,
                                children: !craft ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "px-4 py-5 text-[13px] text-greige-dk",
                                    children: "Measured once the interior is set."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 763,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[13px] leading-relaxed text-ink/80",
                                            children: craft.verdict
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 766,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-4 space-y-3",
                                            children: craft.signals.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-baseline justify-between gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "label text-greige-dk",
                                                                    children: s.label
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 771,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-mono text-[11px] tabular-nums",
                                                                    children: s.display
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 772,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 770,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-1.5 h-1.5 w-full bg-ink/10",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: `h-full ${STATE_COLOR[s.state]}`,
                                                                style: {
                                                                    width: s.state === "good" ? "88%" : s.state === "ok" ? "56%" : "26%"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 775,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 774,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1 text-[12px] leading-snug text-greige-dk",
                                                            children: s.note
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 780,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, s.label, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 769,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 767,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                            className: "mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-ink/20 pt-3 font-mono text-[11px] tabular-nums",
                                            children: [
                                                [
                                                    "sentences",
                                                    String(craft.sentences)
                                                ],
                                                [
                                                    "avg sentence",
                                                    `${craft.avgSentence} w`
                                                ],
                                                [
                                                    "swing",
                                                    `${craft.stdevSentence} σ`
                                                ],
                                                [
                                                    "dialogue",
                                                    `${craft.dialogueShare}%`
                                                ],
                                                [
                                                    "punch paras",
                                                    String(craft.punchParas)
                                                ],
                                                [
                                                    "longest",
                                                    `${craft.longestSentence} w`
                                                ]
                                            ].map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            className: "text-greige-dk",
                                                            children: k
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 794,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            children: v
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 795,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, k, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 793,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 784,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 765,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 761,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Proof jacket",
                                className: "mt-5",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-verm",
                                    children: meta.price
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 804,
                                    columnNumber: 63
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-4 p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-[104px] shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative aspect-[2/3] overflow-hidden border border-ink/30 bg-ink",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: "images/cover.jpg",
                                                        alt: "Cover",
                                                        className: "absolute inset-0 h-full w-full object-cover"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 808,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-black/75 to-transparent"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 809,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative px-2 pt-3 text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-display text-[11px] leading-[1.1] text-white",
                                                                children: novel?.title ?? "—"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 811,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mx-auto mt-1.5 block h-px w-4 bg-verm"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 812,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1.5 label text-[5.5px] text-white/80",
                                                                children: (novel?.author ?? "").toUpperCase()
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 813,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 810,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "absolute inset-x-0 bottom-0 h-1 bg-verm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 815,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 807,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 806,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                            className: "flex-1 space-y-1.5",
                                            children: [
                                                [
                                                    "Shelf",
                                                    cat.name
                                                ],
                                                [
                                                    "Trim",
                                                    "6 × 9 in"
                                                ],
                                                [
                                                    "Interior",
                                                    "black-only"
                                                ],
                                                [
                                                    "Chapters",
                                                    novel ? String(novel.chapters?.length ?? 0) : "—"
                                                ],
                                                [
                                                    "Words",
                                                    novel ? novel.words.toLocaleString("en-US") : "—"
                                                ],
                                                [
                                                    "Engine",
                                                    novel?.provider ?? "—"
                                                ]
                                            ].map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-baseline justify-between gap-2 border-b border-ink/12 pb-1.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            className: "label text-greige-dk",
                                                            children: k
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 828,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            className: "font-mono text-[11px] tabular-nums",
                                                            children: v
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 829,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, k, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 827,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 818,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 805,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 804,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$virality$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ViralityDesk"], {
                                novel: novel,
                                cat: cat
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 836,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Marketing kit",
                                className: "mt-5",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-greige-dk",
                                    children: "tap to copy"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 839,
                                    columnNumber: 64
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-h-[38vh] overflow-y-auto",
                                    children: [
                                        field("title", novel?.title ?? ""),
                                        field("author", novel?.author ?? ""),
                                        field("price", meta.price),
                                        (kit?.hooks ?? []).slice(0, 6).map((h, i)=>field(`hook ${i + 1}`, h)),
                                        (kit?.captions ?? []).slice(0, 4).map((c, i)=>field(`post ${i + 1}`, c)),
                                        meta.keywords.slice(0, 7).map((k, i)=>field(`keyword ${i + 1}`, k)),
                                        meta.categories.map((c, i)=>field(`category ${i + 1}`, c)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2 p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `/api/pdf/${novel?.id ?? ""}?part=poster`,
                                                    className: "border border-ink/40 px-3 py-1.5 label hover:border-verm hover:text-verm",
                                                    children: "↓ poster.svg"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 849,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `/api/pdf/${novel?.id ?? ""}?part=kit`,
                                                    className: "border border-ink/40 px-3 py-1.5 label hover:border-verm hover:text-verm",
                                                    children: "↓ kit.txt"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 852,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 848,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 840,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 839,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "Pro desk",
                                className: "mt-5",
                                right: pro ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[13px] text-verm",
                                    children: [
                                        pro.score,
                                        "/",
                                        pro.max,
                                        " · ",
                                        pro.grade
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 863,
                                    columnNumber: 26
                                }, this) : null,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        novel && (fails > 0 || warns > 0 || !novel.words || novel.words === 0) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-4 border border-verm/40 bg-verm/5 p-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: async ()=>{
                                                                if (!novelId) return;
                                                                setBusy("repair");
                                                                setErr("");
                                                                try {
                                                                    const res = await fetch("/api/repair", {
                                                                        method: "POST",
                                                                        headers: {
                                                                            "Content-Type": "application/json"
                                                                        },
                                                                        body: JSON.stringify({
                                                                            novelId
                                                                        })
                                                                    });
                                                                    const data = await res.json();
                                                                    setErr(data.message || "Repair complete.");
                                                                    if (data.action === "restarted") {
                                                                        // Poll for the pipeline to finish
                                                                        setTimeout(()=>{
                                                                            load(novelId);
                                                                            refreshSlate();
                                                                        }, 2000);
                                                                    } else {
                                                                        await load(novelId);
                                                                    }
                                                                } finally{
                                                                    setBusy("");
                                                                }
                                                            },
                                                            disabled: busy !== "" || isRunning,
                                                            className: "bg-verm px-5 py-2.5 label text-paper transition-colors hover:bg-ink disabled:opacity-40",
                                                            children: busy === "repair" ? "🔧 Bot repairing…" : novel.words === 0 ? "🔧 Write this novel now" : "🔧 Fix all failures"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 870,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[12px] text-greige-dk",
                                                            children: novel.words === 0 ? "Novel is empty — the bot will restart the full pipeline and write 20 chapters." : `${fails} blocking · ${warns} advisory — the bot will diagnose and repair.`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 899,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 869,
                                                    columnNumber: 19
                                                }, this),
                                                novel.words === 0 && novel.demo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-2 text-[12px] text-verm-dk font-semibold",
                                                    children: "⚠ To generate a 50,000-word AI novel, add GEMINI_API_KEY or NVIDIA_API_KEY in the Key Vault at /setup first."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 906,
                                                    columnNumber: 21
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 868,
                                            columnNumber: 17
                                        }, this) : null,
                                        !pro ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[13px] text-greige-dk",
                                            children: "Instruments run the moment a manuscript exists."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 914,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[13px] leading-relaxed text-ink/80",
                                                    children: fails + warns === 0 ? `All ${pro.max} instruments pass. Readability ${pro.stats.flesch}, hooks ${(pro.stats.hookRate * 100).toFixed(0)}%, advisory ${pro.stats.advisory}.` : `${fails} blocking · ${warns} advisory · readability ${pro.stats.flesch} · hooks ${(pro.stats.hookRate * 100).toFixed(0)}% · ${pro.stats.advisory}.`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 917,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "mt-3 max-h-[46vh] space-y-2.5 overflow-y-auto pr-1",
                                                    children: pro.findings.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "border-b border-ink/12 pb-2.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-baseline justify-between gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[13px] font-semibold tracking-tight",
                                                                            children: f.label
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/studio.tsx",
                                                                            lineNumber: 926,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: `label ${f.state === "pass" ? "text-verm" : f.state === "warn" ? "text-foil" : "text-ink"}`,
                                                                            children: f.state
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/studio.tsx",
                                                                            lineNumber: 927,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 925,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-0.5 text-[12px] leading-snug text-greige-dk",
                                                                    children: f.detail
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 931,
                                                                    columnNumber: 25
                                                                }, this),
                                                                f.state !== "pass" && f.fix ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "mt-1 text-[12px] leading-snug text-verm-dk",
                                                                    children: [
                                                                        "↳ ",
                                                                        f.fix
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/studio.tsx",
                                                                    lineNumber: 932,
                                                                    columnNumber: 56
                                                                }, this) : null
                                                            ]
                                                        }, f.id, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 924,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 922,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 916,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 865,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 860,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "KDP publish agent",
                                className: "mt-5",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `label ${jobColor(lastJob?.status ?? "")}`,
                                    children: lastJob?.status ?? "idle"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 945,
                                    columnNumber: 20
                                }, this),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>publishNow(Boolean(activeJob) === false && Boolean(lastJob)),
                                                    disabled: !novel || busy !== "",
                                                    className: "bg-ink px-4 py-2.5 label text-paper transition-colors hover:bg-verm disabled:opacity-40",
                                                    children: busy === "publish" ? "Agent working…" : lastJob ? "Re-run publish job" : "Publish this book"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 949,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "self-center font-mono text-[10.5px] text-greige-dk",
                                                    children: lastJob?.transport ?? "—"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 957,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 948,
                                            columnNumber: 15
                                        }, this),
                                        !lastJob ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 text-[12.5px] leading-relaxed text-greige-dk",
                                            children: "Queued automatically the moment an imprint finishes setting — log in, drop the files, paste the fields, stop at review."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 961,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-3 space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-1.5",
                                                    children: (lastJob.error ? [
                                                        lastJob.error
                                                    ] : []).map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "border border-ink/25 px-2 py-1 font-mono text-[10.5px] text-greige-dk",
                                                            children: e
                                                        }, e, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 968,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 966,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "max-h-[26vh] overflow-y-auto border border-ink/15 bg-ink px-3 py-2.5 font-mono text-[10.5px] leading-relaxed text-paper/85",
                                                    children: [
                                                        lastJob.log.slice(-9).map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: l.level === "error" ? "text-verm-lt" : l.level === "warn" ? "text-foil" : "",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-paper/40",
                                                                        children: l.t.slice(11, 19)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/studio.tsx",
                                                                        lineNumber: 976,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    " ",
                                                                    l.msg
                                                                ]
                                                            }, i, true, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 975,
                                                                columnNumber: 23
                                                            }, this)),
                                                        JOB_ACTIVE.includes(lastJob.status) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "running-dot text-verm-lt",
                                                            children: [
                                                                lastJob.status,
                                                                "…"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 979,
                                                            columnNumber: 60
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 973,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-1.5",
                                                    children: (lastJob.files ?? []).map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: f,
                                                            className: "border border-ink/35 px-2 py-1 label hover:border-verm hover:text-verm",
                                                            children: [
                                                                "↓ ",
                                                                f.split("part=")[1] ?? "file"
                                                            ]
                                                        }, f, true, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 983,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 981,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[12px] leading-relaxed text-greige-dk",
                                                    children: [
                                                        "Amazon has no public API: this agent drives an authenticated headless session. With no credentials it assembles the whole package and parks the job — add ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[11px]",
                                                            children: "KDP_EMAIL"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 990,
                                                            columnNumber: 53
                                                        }, this),
                                                        " +",
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[11px]",
                                                            children: "KDP_PASSWORD"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio.tsx",
                                                            lineNumber: 991,
                                                            columnNumber: 21
                                                        }, this),
                                                        " and Playwright, and all five slots publish themselves."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/studio.tsx",
                                                    lineNumber: 988,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio.tsx",
                                            lineNumber: 965,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 947,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 942,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                                title: "KDP imprint sheet",
                                className: "mt-5",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-greige-dk",
                                    children: "blurb"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio.tsx",
                                    lineNumber: 999,
                                    columnNumber: 68
                                }, this),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "px-4 py-3 text-[13px] leading-relaxed text-ink/80",
                                        children: meta.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 1000,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-ink/20 px-4 py-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label text-greige-dk",
                                                children: "publish route"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 1004,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                className: "mt-2 space-y-1.5 text-[12.5px] leading-snug text-ink/75",
                                                children: [
                                                    "KDP → Bookshelf → Create → Paperback",
                                                    "Paste title, author, subtitle from the kit",
                                                    "Upload interior.pdf (6×9) and cover.pdf",
                                                    "Paste the blurb, 7 keywords, 3 categories",
                                                    `Set ${meta.price} · 70% royalty · worldwide`,
                                                    "Kindle Previewer → Submit for review"
                                                ].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-[10px] text-verm",
                                                                children: String(i + 1).padStart(2, "0")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 1015,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: s
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio.tsx",
                                                                lineNumber: 1016,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, s, true, {
                                                        fileName: "[project]/src/components/studio.tsx",
                                                        lineNumber: 1014,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 1005,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-3 text-[12px] leading-relaxed text-greige-dk",
                                                children: "Amazon publishes no public KDP API, so no bot can submit for you — this is the complete hand-off, every field one tap from the clipboard."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio.tsx",
                                                lineNumber: 1020,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio.tsx",
                                        lineNumber: 1003,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio.tsx",
                                lineNumber: 999,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio.tsx",
                        lineNumber: 724,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio.tsx",
                lineNumber: 560,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio.tsx",
        lineNumber: 355,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/virality.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ViralityDesk",
    ()=>ViralityDesk
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trends$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trends.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const BAND = {
    viral: "text-verm",
    good: "text-foil",
    weak: "text-greige-dk"
};
function ViralityDesk({ novel, cat }) {
    const [res, setRes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const hook = novel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trends$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scoreHook"])((novel.logline.split(".")[0] ?? "") + ".", cat) : null;
    const title = novel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trends$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scoreTitle"])(novel.title) : null;
    const trends = res?.trends ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trends$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shelfTrends"])(cat).slice(0, 4);
    // computed after mount only: server and browser can sit in different time
    // zones, and a weekday rendered twice must never disagree
    const [localSlot, setLocalSlot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>setLocalSlot((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trends$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postingSlot"])()), []);
    const slot = res?.slot ?? localSlot;
    async function generate() {
        if (!novel) return;
        setBusy(true);
        setErr("");
        try {
            const r = await fetch("/api/trends", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    novelId: novel.id
                })
            });
            const d = await r.json();
            if (!r.ok) {
                setErr(String(d?.error ?? "Variant generation failed."));
                return;
            }
            setRes(d);
        } finally{
            setBusy(false);
        }
    }
    const copy = (k, v)=>{
        navigator.clipboard?.writeText(v).then(()=>{
            setCopied(k);
            setTimeout(()=>setCopied(null), 1400);
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mt-5 border border-ink/25 bg-white/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "flex items-center justify-between border-b border-ink/25 bg-paper-2 px-4 py-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "label",
                        children: "Virality desk"
                    }, void 0, false, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: generate,
                        disabled: !novel || busy,
                        className: "border border-ink/40 px-3 py-1 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40",
                        children: busy ? "Writing variants…" : res ? `Regenerate · ${res.source}` : "Write title & hook variants"
                    }, void 0, false, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/virality.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-5 p-4",
                children: [
                    err ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "border-l-2 border-verm pl-3 text-[13px] text-verm-dk",
                        children: err
                    }, void 0, false, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 79,
                        columnNumber: 16
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-3 sm:grid-cols-2",
                        children: [
                            title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-ink/20 p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-baseline justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label text-greige-dk",
                                                children: "Title at 100 px"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 86,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `font-mono text-[13px] ${BAND[title.band]}`,
                                                children: [
                                                    title.score,
                                                    "/",
                                                    title.max
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 87,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-2 space-y-1",
                                        children: title.signals.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex gap-2 text-[12px] leading-snug",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: s.ok ? "text-verm" : "text-greige",
                                                        children: s.ok ? "✓" : "·"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 92,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-greige-dk",
                                                        children: s.note
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 93,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, s.label, true, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 91,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 89,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this) : null,
                            hook ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-ink/20 p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-baseline justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label text-greige-dk",
                                                children: "First line of the blurb"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 103,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `font-mono text-[13px] ${BAND[hook.band]}`,
                                                children: [
                                                    hook.score,
                                                    "/",
                                                    hook.max
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 104,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-2 space-y-1",
                                        children: hook.signals.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex gap-2 text-[12px] leading-snug",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: s.ok ? "text-verm" : "text-greige",
                                                        children: s.ok ? "✓" : "·"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 109,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-greige-dk",
                                                        children: s.note
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 110,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, s.label, true, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 108,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    res && (res.titles.length || res.hooks.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3 border-t border-ink/20 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "label text-verm",
                                children: [
                                    "Ranked variants · ",
                                    res.source === "model" ? "written by the model" : "local, no key"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            res.hooks.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "label text-greige-dk",
                                        children: "Hooks"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 124,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-1.5 space-y-1.5",
                                        children: res.hooks.map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>copy(`h${i}`, h.text),
                                                    className: "flex w-full items-start gap-2 border border-ink/15 px-2.5 py-2 text-left transition-colors hover:border-verm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[10px] text-verm",
                                                            children: h.score
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 133,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex-1 text-[12.5px] leading-snug",
                                                            children: h.text
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 134,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "label text-greige-dk",
                                                            children: copied === `h${i}` ? "✓" : "copy"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 135,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/virality.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 23
                                                }, this)
                                            }, h.text + i, false, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 127,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 125,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 123,
                                columnNumber: 15
                            }, this) : null,
                            res.titles.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "label text-greige-dk",
                                        children: "Titles"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 144,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-1.5 space-y-1.5",
                                        children: res.titles.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>copy(`t${i}`, t.text),
                                                    className: "flex w-full items-start gap-2 border border-ink/15 px-2.5 py-2 text-left transition-colors hover:border-verm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[10px] text-verm",
                                                            children: t.score
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 153,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex-1 text-[12.5px] leading-snug",
                                                            children: t.text
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "label text-greige-dk",
                                                            children: copied === `t${i}` ? "✓" : "copy"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/virality.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/virality.tsx",
                                                    lineNumber: 148,
                                                    columnNumber: 23
                                                }, this)
                                            }, t.text + i, false, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 147,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 145,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 143,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-ink/20 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "label text-greige-dk",
                                children: [
                                    "Moving on this shelf · ",
                                    cat.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "mt-2 space-y-2.5",
                                children: trends.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-baseline justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[13px] font-semibold tracking-tight",
                                                        children: t.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-[10px] text-verm",
                                                        children: "●".repeat(t.strength)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/virality.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 171,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[12px] leading-snug text-greige-dk",
                                                children: t.why
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/virality.tsx",
                                                lineNumber: 175,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, t.id, true, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 170,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    slot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-ink/20 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "label text-greige-dk",
                                children: "Release slot"
                            }, void 0, false, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1.5 text-[13px] leading-snug",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: slot.best
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 186,
                                        columnNumber: 15
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-greige-dk",
                                        children: [
                                            "· today is ",
                                            slot.today
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/virality.tsx",
                                        lineNumber: 186,
                                        columnNumber: 44
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 185,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-[12px] leading-snug text-greige-dk",
                                children: slot.why
                            }, void 0, false, {
                                fileName: "[project]/src/components/virality.tsx",
                                lineNumber: 188,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 183,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "border-t border-ink/15 pt-3 text-[12px] leading-relaxed text-greige-dk",
                        children: "Shelf signals are curated, not live telemetry — strength is our editorial read of each platform. Every score on this panel is computed from your own text."
                    }, void 0, false, {
                        fileName: "[project]/src/components/virality.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/virality.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/virality.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/ages.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Five age ranges, one per daily slot. Every day covers all five, so the
 * press ships a book for a child, a teenager, a twenty-something, an adult
 * and a mature reader — five different books, five different customers.
 */ __turbopack_context__.s([
    "AGE_BANDS",
    ()=>AGE_BANDS,
    "ageBandOf",
    ()=>ageBandOf,
    "bandForSlot",
    ()=>bandForSlot
]);
const AGE_BANDS = [
    {
        id: "middle",
        name: "Middle Grade",
        range: "8–12",
        tone: "Warm, quick, wonder-first. Short chapters, a child protagonist who solves the problem without adults, jokes that land, and a sentence a nine-year-old can read aloud.",
        content: "No gore, no explicit romance, no swearing. Fear comes from the situation, never from cruelty for its own sake.",
        shelf: "Children's Books > Ages 8-12 > Action & Adventure"
    },
    {
        id: "ya",
        name: "Young Adult",
        range: "13–17",
        tone: "Close, fast, identity-forward. First person or tight close third, a voice that sounds like the reader, and a first real stake — a choice that cannot be undone.",
        content: "Romance chaste to first-kiss; violence consequential, never gratuitous; no explicit sexual content.",
        shelf: "Teen & Young Adult > Coming of Age"
    },
    {
        id: "na",
        name: "New Adult",
        range: "18–25",
        tone: "First job, first love, first failure. Sharper edges and quicker dialogue; the protagonist is old enough to know better and does it anyway.",
        content: "On-page romance including intimacy, adult language, themes of work, money and belonging.",
        shelf: "Romance > New Adult"
    },
    {
        id: "adult",
        name: "Adult",
        range: "26–54",
        tone: "Full literary complexity: moral ambiguity, long consequence, interior life carried by clause rhythm rather than exclamation.",
        content: "Violence and intimacy as the shelf demands; nothing gratuitous, nothing hidden from the reader.",
        shelf: "Literary Fiction > Adult"
    },
    {
        id: "mature",
        name: "Mature",
        range: "55+",
        tone: "Legacy, memory and reckoning. Slower burn, intergenerational stakes, a protagonist looking back as well as forward, and prose that trusts the reader's patience.",
        content: "Clean by default; intimacy implied rather than described; violence remembered more than shown.",
        shelf: "Fiction > Sagas & Generations"
    }
];
function ageBandOf(id) {
    return AGE_BANDS.find((b)=>b.id === id) ?? AGE_BANDS[3];
}
function bandForSlot(slot) {
    return AGE_BANDS[slot % AGE_BANDS.length];
}
}),
"[project]/src/lib/analysis.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The Pro Desk — thirty instruments run against one manuscript.
 * Every check here is computed from the actual text and the actual listing
 * data, never asserted: readability, hooks, POV, tags, continuity, copy-edit,
 * pacing, and every KDP listing rule that gets a book bounced.
 */ __turbopack_context__.s([
    "BRAND_WORDS",
    ()=>BRAND_WORDS,
    "analysePro",
    ()=>analysePro,
    "cleanKeywords",
    ()=>cleanKeywords
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$series$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/series.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ages.ts [app-ssr] (ecmascript)");
;
;
const ALLOWED_HTML = new Set([
    "p",
    "b",
    "i",
    "em",
    "strong",
    "br",
    "ul",
    "ol",
    "li",
    "h3"
]);
const BRAND_WORDS = [
    "amazon",
    "kindle",
    "kdp",
    "bestseller",
    "#1",
    "free",
    "asin",
    "b00"
];
function cleanKeywords(list) {
    const out = [];
    for (const raw of list){
        const k = String(raw).trim().slice(0, 50);
        if (!k || out.some((x)=>x.toLowerCase() === k.toLowerCase())) continue;
        if (BRAND_WORDS.some((b)=>k.toLowerCase().includes(b))) continue;
        out.push(k);
        if (out.length === 7) break;
    }
    while(out.length < 7)out.push(`${[
        "quiet",
        "slow burn",
        "character driven",
        "book club",
        "award",
        "debut",
        "unreliable"
    ][out.length]} fiction novel`);
    return out.slice(0, 7);
}
const TELLING = [
    "was",
    "were",
    "felt",
    "seemed",
    "appeared",
    "realized",
    "realised",
    "knew"
];
const SAID_BOOKISM = /\b(retorted|opined|queried|exclaimed|interjected|declaimed|intoned|remarked|jested|mused|stated flatly|added sharply|shot back)\b/gi;
const REPEATED = /\b(\w{2,})\s+\1\b/gi;
const FIRST_PERSON = /\b(I|me|my|mine|myself)\b/g;
const state = (ok, warn)=>ok ? "pass" : warn ? "warn" : "fail";
function syllables(word) {
    const w = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return 0;
    const groups = w.match(/[aeiouy]+/g)?.length ?? 1;
    const silent = w.endsWith("e") && !/[aeiouy]e$/.test(w) && groups > 1;
    return Math.max(1, groups - (silent ? 1 : 0));
}
function text(chapters) {
    return (chapters ?? []).map((c)=>c.paragraphs.join("\n\n")).join("\n\n");
}
function analysePro(novel, cat) {
    const body = text(novel.chapters);
    const words = body.split(/\s+/).filter(Boolean);
    const W = Math.max(1, words.length);
    const sentences = (body.match(/[^.!?]+[.!?]*/g) ?? []).map((s)=>s.trim()).filter((s)=>s.split(/\s+/).length >= 3);
    const S = Math.max(1, sentences.length);
    const syl = words.reduce((a, w)=>a + syllables(w), 0);
    const flesch = 206.835 - 1.015 * (W / S) - 84.6 * (syl / W);
    const gradeLevel = Math.round((0.39 * (W / S) + 11.8 * (syl / W) - 15.59) * 10) / 10;
    const findings = [];
    /* ─────────────────────────── craft ─────────────────────────── */ findings.push({
        id: "readability",
        group: "craft",
        label: "Readability",
        state: state(flesch >= 55 && flesch <= 85, flesch >= 40 && flesch <= 92),
        detail: `Flesch reading ease ${flesch.toFixed(1)} · grade ${gradeLevel.toFixed(1)} · ${(W / S).toFixed(1)} words per sentence.`,
        fix: flesch > 90 ? "Sentences are running short for a novel — merge beats into longer periods." : flesch < 45 ? "Dense: split the longest paragraphs in two." : "Comfortable for adult trade fiction."
    });
    const chapters = novel.chapters ?? [];
    const hooks = chapters.filter((c)=>{
        const last = (c.paragraphs[c.paragraphs.length - 1] ?? "").trim();
        const lastSentence = (last.match(/[^.!?]+[.!?]*$/) ?? [
            last
        ])[0].trim();
        return /\?$/.test(lastSentence) || /[…]$/.test(lastSentence) || /\b(but|until|yet|never|not once|now)\b/i.test(lastSentence) || lastSentence.split(/\s+/).length <= 14;
    });
    const hookRate = chapters.length ? hooks.length / chapters.length : 0;
    findings.push({
        id: "hooks",
        group: "craft",
        label: "Chapter hooks",
        state: state(hookRate >= 0.7, hookRate >= 0.45),
        detail: `${hooks.length} of ${chapters.length} chapters end on an open question or a turn (${(hookRate * 100).toFixed(0)}%).`,
        fix: hookRate < 0.7 ? "Rewrite the final line of every failing chapter so it withholds something." : "Read-through is engineered."
    });
    const povShifts = chapters.filter((c)=>{
        const t = c.paragraphs.join(" ");
        const first = (t.match(FIRST_PERSON) ?? []).length;
        return first / Math.max(1, t.split(/\s+/).length) > 0.02;
    }).length;
    findings.push({
        id: "pov",
        group: "craft",
        label: "POV discipline",
        state: state(povShifts <= chapters.length * 0.15, povShifts <= chapters.length * 0.4),
        detail: `${povShifts} chapter${povShifts === 1 ? "" : "s"} drift into first-person narration inside a close-third book.`,
        fix: povShifts ? "Pull the intrusions back into the character's sensory field." : "The camera never leaves its owner."
    });
    const saidBookisms = (body.match(SAID_BOOKISM) ?? []).length;
    const tags = (body.match(/\b(said|asked|replied|answered)\b/gi) ?? []).length;
    findings.push({
        id: "tags",
        group: "craft",
        label: "Dialogue tags",
        state: state(saidBookisms <= 2 && tags / Math.max(1, W) > 0.0006, saidBookisms <= 6),
        detail: `${tags} plain tags, ${saidBookisms} said-bookism${saidBookisms === 1 ? "" : "s"} (retorted, opined, mused…).`,
        fix: saidBookisms ? "Replace stock tags with action beats." : "Tags stay invisible, as they should."
    });
    const telling = words.filter((w)=>TELLING.includes(w.toLowerCase())).length;
    const tellingRate = telling / W * 100;
    findings.push({
        id: "showtell",
        group: "craft",
        label: "Show, don't tell",
        state: state(tellingRate < 3.4, tellingRate < 5.2),
        detail: `${tellingRate.toFixed(2)}% of words are state-of-mind verbs (was, felt, seemed, knew).`,
        fix: tellingRate >= 3.4 ? "Convert the weakest third into action or image." : "The prose is dramatising rather than reporting."
    });
    const cast = (novel.cast ?? []).map((c)=>c.split("—")[0].split(/[,(.]/)[0].trim()).filter((c)=>c.length > 2);
    const gaps = cast.filter((name)=>{
        const hits = (body.match(new RegExp(`\\b${name.split(/\s+/)[0]}\\b`, "gi")) ?? []).length;
        return hits < 3;
    });
    findings.push({
        id: "continuity",
        group: "craft",
        label: "Continuity",
        state: state(gaps.length === 0, gaps.length <= 1),
        detail: gaps.length ? `${gaps.join(", ")} — announced in the cast but never properly present.` : `All ${cast.length} cast members appear on the page.`,
        fix: gaps.length ? "Give each missing character a scene or cut them from the cast list." : "No dangling characters."
    });
    const chapterWords = chapters.map((c)=>c.paragraphs.join(" ").split(/\s+/).filter(Boolean).length);
    const median = chapterWords.length ? [
        ...chapterWords
    ].sort((a, b)=>a - b)[Math.floor(chapterWords.length / 2)] : 0;
    const thin = chapterWords.filter((n)=>median && n < median * 0.55).length;
    const paceVar = chapterWords.length ? Math.sqrt(chapterWords.reduce((a, n)=>a + (n - median) ** 2, 0) / chapterWords.length) / Math.max(1, median) : 0;
    findings.push({
        id: "pacing",
        group: "craft",
        label: "Pacing curve",
        state: state(paceVar < 0.45 && thin === 0, paceVar < 0.75),
        detail: `${chapterWords.length} chapters, median ${median} w, spread ${(paceVar * 100).toFixed(0)}%; ${thin} unusually thin.`,
        fix: thin || paceVar >= 0.45 ? "Pad or split the outliers so no chapter falls under half the median." : "Even pacing across the arc."
    });
    const violence = (body.match(/\b(blood|kill|dead|murder|knife|gun|body|wound)\b/gi) ?? []).length;
    const sexual = (body.match(/\b(naked|bed|skin|desire|mouth|tasted|undressed)\b/gi) ?? []).length;
    const profanity = (body.match(/\b(hell|damn|goddamn|bastard)\b/gi) ?? []).length;
    const advisory = sexual / (W / 1000) > 6 || profanity / (W / 1000) > 12 ? "Mature 18+" : violence / (W / 1000) > 14 ? "Violence" : violence / (W / 1000) > 6 || profanity > 0 ? "Mild" : "Clean";
    findings.push({
        id: "advisory",
        group: "craft",
        label: "Content advisory",
        state: "pass",
        detail: `${advisory} — flagged for the description page so the right reader arrives (violence ${violence}, intimacy ${sexual}, language ${profanity} per full text).`
    });
    /* ─────────────────────────── copy-edit ─────────────────────────── */ const repeats = (body.match(REPEATED) ?? []).filter((m)=>!/^(had|that|so|very)$/i.test(m.split(/\s+/)[0]));
    findings.push({
        id: "dupes",
        group: "copy",
        label: "Stutter words",
        state: state(repeats.length === 0, repeats.length <= 2),
        detail: repeats.length ? `${repeats.slice(0, 3).join(" · ")}${repeats.length > 3 ? ` +${repeats.length - 3}` : ""}` : "No doubled words.",
        fix: repeats.length ? "Delete the second occurrence." : "Clean."
    });
    const dblSpace = (body.match(/[^.!?] {2,}[A-Z]/g) ?? []).length;
    findings.push({
        id: "spaces",
        group: "copy",
        label: "Spacing",
        state: state(dblSpace === 0, dblSpace <= 3),
        detail: `${dblSpace} stray double space${dblSpace === 1 ? "" : "s"} before a capital.`
    });
    const quotes = (body.match(/["“”]/g) ?? []).length;
    findings.push({
        id: "quotes",
        group: "copy",
        label: "Quote integrity",
        state: state(quotes % 2 === 0, true),
        detail: `${quotes} quote marks — ${quotes % 2 === 0 ? "balanced" : "ONE IS UNPAIRED, the typesetter will run a straight quote onto a new line"}.`
    });
    const longSentences = sentences.filter((s)=>s.split(/\s+/).length > 45).length;
    findings.push({
        id: "runons",
        group: "copy",
        label: "Run-on sentences",
        state: state(longSentences === 0, longSentences <= 2),
        detail: `${longSentences} sentence${longSentences === 1 ? "" : "s"} over 45 words.`,
        fix: longSentences ? "Break the longest at its first semicolon." : "No sentence is asking too much."
    });
    const longParas = (novel.chapters ?? []).flatMap((c)=>c.paragraphs).filter((p)=>p.split(/\s+/).length > 180).length;
    findings.push({
        id: "paras",
        group: "copy",
        label: "Paragraph mass",
        state: state(longParas === 0, longParas <= 4),
        detail: `${longParas} paragraph${longParas === 1 ? "" : "s"} over 180 words — bricks like that break the Kindle page.`,
        fix: longParas ? "Split at the strongest beat." : "Type stands up well on a small screen."
    });
    /* ─────────────────── craft, continued (instruments 9–14) ─────────────────── */ const firstPara = chapters[0]?.paragraphs?.[0] ?? "";
    const firstWords = firstPara.split(/\s+/).filter(Boolean).length;
    findings.push({
        id: "opening",
        group: "craft",
        label: "Opening paragraph",
        state: state(firstWords >= 40 && firstPara.length > 200, firstPara.length > 120),
        detail: `Chapter one opens with ${firstWords} words: “${firstPara.slice(0, 64).trim()}…”`,
        fix: firstPara.length > 200 ? "Opens inside a scene with a person, a place and a problem." : "Chapter one must establish the scene before it breathes."
    });
    const titles = chapters.map((c)=>(c.title ?? "").trim());
    const badTitles = titles.filter((t, i)=>!t || titles.indexOf(t) !== i).length;
    findings.push({
        id: "chapter-titles",
        group: "craft",
        label: "Chapter titles",
        state: state(titles.length > 0 && badTitles === 0, badTitles <= 1),
        detail: `${titles.length} titles, ${badTitles} empty or repeated.`,
        fix: badTitles ? "Every chapter needs its own title — a contents page is the reader's first map." : "All distinct."
    });
    const endings = chapters.map((c)=>{
        const last = (c.paragraphs[c.paragraphs.length - 1] ?? "").trim();
        const s = (last.match(/[^.!?]+[.!?]*$/) ?? [
            last
        ])[0].trim();
        return s.split(/\s+/).filter(Boolean).length;
    });
    const weakEndings = endings.filter((n)=>n > 45 || n < 3).length;
    findings.push({
        id: "chapter-ending",
        group: "craft",
        label: "Closing lines",
        state: state(chapters.length > 0 && weakEndings === 0, weakEndings <= 2),
        detail: `${endings.length - weakEndings} of ${endings.length} chapters close on a short, held line.`,
        fix: weakEndings ? "A chapter must exit on a short line, not a paragraph that runs on." : "Every chapter exits clean."
    });
    const dialogueChapters = chapters.filter((c)=>(c.paragraphs.join(" ").match(/["“]/g) ?? []).length > 8).length;
    findings.push({
        id: "dialogue-spread",
        group: "craft",
        label: "Dialogue spread",
        state: state(dialogueChapters >= Math.min(4, chapters.length), dialogueChapters >= chapters.length / 2),
        detail: `${dialogueChapters} of ${chapters.length} chapters carry real dialogue.`,
        fix: dialogueChapters < chapters.length / 2 ? "Let the characters carry the exposition — nobody wants to be told." : "Voices are present across the arc."
    });
    const allParas = chapters.flatMap((c)=>c.paragraphs);
    let runStarts = 0;
    for(let i = 1; i < allParas.length; i++){
        const a = allParas[i - 1].trim().split(/\s+/)[0];
        const b = allParas[i].trim().split(/\s+/)[0];
        if (a && b && a.toLowerCase() === b.toLowerCase()) runStarts++;
    }
    findings.push({
        id: "para-starts",
        group: "craft",
        label: "Paragraph openings",
        state: state(runStarts <= 2, runStarts <= 6),
        detail: `${runStarts} consecutive paragraph${runStarts === 1 ? "" : "s"} begin with the same word.`,
        fix: runStarts > 2 ? "Vary the first word — repeated openings read as a stutter." : "Openings vary."
    });
    /* ─────────────────── copy-edit, continued (15–17) ─────────────────── */ const spaceBefore = (body.match(/\s+[,.!?;:]/g) ?? []).length;
    const doubledMark = (body.match(/[,.]{2,}/g) ?? []).length;
    findings.push({
        id: "punct-spacing",
        group: "copy",
        label: "Punctuation spacing",
        state: state(spaceBefore === 0 && doubledMark === 0, spaceBefore + doubledMark <= 3),
        detail: `${spaceBefore} space before punctuation, ${doubledMark} doubled marks.`
    });
    const doubleHyphen = (body.match(/--/g) ?? []).length;
    findings.push({
        id: "dashes",
        group: "copy",
        label: "Dash style",
        state: state(doubleHyphen === 0, true),
        detail: doubleHyphen ? `${doubleHyphen} ASCII double hyphens — set an em dash (—) instead.` : `${(body.match(/—/g) ?? []).length} em dashes, no double hyphens.`,
        fix: doubleHyphen ? "Replace every -- with an em dash before the interior is set." : "Typesetter-safe."
    });
    /* ─────────────────── KDP listing (18–30) ─────────────────── */ const meta = novel.meta;
    const keywords = meta?.keywords ?? [];
    const kwProblems = [];
    if (keywords.length !== 7) kwProblems.push(`has ${keywords.length}, KDP wants exactly 7`);
    keywords.forEach((k, i)=>{
        if (k.length > 50) kwProblems.push(`#${i + 1} is ${k.length} chars (max 50)`);
        if (BRAND_WORDS.some((b)=>k.toLowerCase().includes(b))) kwProblems.push(`#${i + 1} uses a brand word`);
    });
    if (new Set(keywords.map((k)=>k.toLowerCase())).size !== keywords.length) kwProblems.push("duplicates present");
    findings.push({
        id: "keywords",
        group: "kdp",
        label: "7 keyword phrases",
        state: state(kwProblems.length === 0, kwProblems.length <= 1),
        detail: kwProblems.length ? kwProblems.join("; ") : `${keywords.length} phrases, all under 50 characters, no brands, no repeats.`,
        fix: kwProblems.length ? "Open the KDP imprint sheet and correct the flagged phrases." : "Search surface is clean."
    });
    const cats = meta?.categories ?? [];
    const catProblems = cats.filter((c)=>!c.includes(" > ")).length + (cats.length === 3 ? 0 : 1);
    findings.push({
        id: "categories",
        group: "kdp",
        label: "3 browse categories",
        state: state(catProblems === 0 && cats.length === 3, catProblems <= 1),
        detail: catProblems || cats.length !== 3 ? `${cats.length} paths, ${catProblems} malformed` : `${cats.join(" · ")}`,
        fix: catProblems ? "Each path must be a full browse trail, e.g. Romance > Fantasy." : "Stacked against the shelf they compete on."
    });
    const desc = meta?.description ?? "";
    const words400 = desc.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    const tagsUsed = [
        ...desc.matchAll(/<(\w+)/g)
    ].map((m)=>m[1].toLowerCase());
    const badTags = tagsUsed.filter((t)=>!ALLOWED_HTML.has(t));
    findings.push({
        id: "blurb",
        group: "kdp",
        label: "Description HTML",
        state: state(badTags.length === 0 && words400 <= 400 && words400 > 40, badTags.length <= 1),
        detail: `${words400} words · ${badTags.length ? `disallowed <${badTags.join(">, <")}>` : "only KDP-safe tags"} · opens with “${desc.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(".")[0].slice(0, 70)}.”`,
        fix: badTags ? "Strip the unsupported tag — KDP silently drops it." : "Renders as written on the product page."
    });
    const priceNum = Number((meta?.price ?? "0").replace(/[^0-9.]/g, ""));
    const inBand = priceNum >= 2.99 && priceNum <= 9.99;
    findings.push({
        id: "price",
        group: "kdp",
        label: "Price & royalty band",
        state: state(inBand, priceNum > 0),
        detail: `${meta?.price ?? "—"} → ${inBand ? "70% royalty (inside $2.99–$9.99)" : priceNum > 0 ? "35% royalty (outside the 70% band)" : "unpriced"}.`,
        fix: inBand ? "Nothing to do." : "Move inside $2.99–$9.99 for the 70% split, or justify the 35%."
    });
    const titleLen = novel.title.length;
    findings.push({
        id: "title",
        group: "kdp",
        label: "Title & subtitle",
        state: state(titleLen <= 100 && titleLen >= 6, titleLen <= 200),
        detail: `"${novel.title}" — ${titleLen} chars. Subtitle held separately as “${novel.subtitle || cat.name}”.`,
        fix: titleLen > 100 ? "Trim: KDP truncates the product title well before that." : "Fits the search result line."
    });
    const perPage = novel.words / Math.max(1, novel.pages);
    // the measure itself is fixed (6×9, 11.5/17.25, 0.86in margins); what varies
    // is how full the pages are — a part-one manuscript is legitimately sparse
    const interiorOk = novel.pages > 0 && perPage <= 320 && perPage >= 40;
    findings.push({
        id: "interior",
        group: "kdp",
        label: "Interior compliance",
        state: state(interiorOk, novel.pages > 0 && perPage >= 40),
        detail: `6 × 9 in · ${novel.pages} pp · ${Math.round(perPage)} words per page · margins 62/62/64/74 pt (0.86/0.89 in) · Times 11.5 pt · black-only, no fills.`,
        fix: interiorOk ? "Passes KDP's file check as-is." : perPage > 320 ? "Pages are overfull — the measure is being exceeded; reset the type." : "Pages are too sparse; the pagination is off the measure."
    });
    const titleLines = Math.ceil(novel.title.length / 15);
    findings.push({
        id: "thumbnail",
        group: "kdp",
        label: "Thumbnail test",
        state: state(titleLines <= 3 && novel.title.length <= 34, titleLines <= 4),
        detail: `Title sets in ${titleLines} line${titleLines === 1 ? "" : "s"} at 100 px; jacket runs one light source on a 2:3 field.`,
        fix: titleLines > 3 ? "Shorten the jacket title — long titles die at 100 pixels." : "Legible at the smallest size Amazon renders."
    });
    /* ─────────────────── read-through & audience (28–30) ─────────────────── */ const TARGET = 50_000;
    const isSpecimen = novel.demo || novel.provider === "ledger" || novel.provider === "bundled specimen";
    findings.push({
        id: "length",
        group: "kdp",
        label: "Manuscript length",
        state: novel.words >= 40000 ? "pass" : isSpecimen ? "warn" : novel.words >= 20000 ? "warn" : "fail",
        detail: novel.words >= 40000 ? `${novel.words.toLocaleString("en-US")} words — full novel.` : isSpecimen ? `${novel.words.toLocaleString("en-US")} words — this is the bundled specimen (the AI-written novel will be ~${TARGET.toLocaleString("en-US")} words). Add a free model key to write a full novel.` : `${novel.words.toLocaleString("en-US")} words — target is ${TARGET.toLocaleString("en-US")}. Re-run the imprint.`,
        fix: novel.words >= 40000 ? "Full-length." : isSpecimen ? "Add any free model key (Gemini / Mistral / NVIDIA) to write a 50,000-word novel." : "Re-run the imprint."
    });
    const seriesName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$series$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deriveSeries"])(novel, cat).name;
    findings.push({
        id: "series",
        group: "kdp",
        label: "Series read-through",
        state: state(Boolean(seriesName), true),
        detail: `“${seriesName}” — book 1. Naming a series is the single biggest read-through lever on Kindle.`
    });
    const band = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ageBandOf"])(novel.ageBand);
    findings.push({
        id: "audience",
        group: "kdp",
        label: "Age range",
        state: state(Boolean(novel.ageBand), true),
        detail: `${band.name} · ages ${band.range} — ${band.content.slice(0, 96)}…`
    });
    const score = findings.reduce((a, f)=>a + (f.state === "pass" ? 1 : f.state === "warn" ? 0.5 : 0), 0);
    const max = findings.length;
    const ratio = score / max;
    const grade = ratio >= 0.85 ? "A" : ratio >= 0.65 ? "B" : "C";
    return {
        score: Math.round(score * 10) / 10,
        max,
        grade,
        findings,
        stats: {
            flesch: Math.round(flesch * 10) / 10,
            gradeLevel,
            hookRate: Math.round(hookRate * 100) / 100,
            saidBookisms,
            povShifts,
            continuityGaps: gaps.length,
            paceVar: Math.round(paceVar * 100) / 100,
            advisory
        }
    };
}
}),
"[project]/src/lib/categories.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * The shelf engine. Four slots a day, drawn from eight of the shelves that
 * actually move units on Kindle, each carrying its own tropes, comps, length
 * target and virality strategy. The slate rotates by day-of-year so no two
 * days publish the same four.
 */ __turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "categoryOf",
    ()=>categoryOf,
    "readingPlan",
    ()=>readingPlan,
    "todaySlate",
    ()=>todaySlate
]);
const CATEGORIES = [
    /* ═══════ ORIGINAL EIGHT ═══════ */ {
        id: "romantasy",
        name: "Romantasy",
        shelves: [
            "Romance > Fantasy",
            "Fantasy > Romantic",
            "Young Adult > Fantasy > Romance"
        ],
        why: "Fantasy romance is the fastest-turning shelf on Kindle Unlimited — TikTok drives backlist, so a series hook sells book one and book two from a single read.",
        tropes: [
            "fated mates",
            "morally grey love interest",
            "only one bed",
            "arranged marriage to the enemy",
            "curse with a cost",
            "touch her and die"
        ],
        comps: [
            "Rebecca Yarros",
            "Sarah J. Maas",
            "Jennifer L. Armentrout"
        ],
        targetWords: 50000,
        minutesPerDay: 15,
        parts: 20,
        price: "$4.99",
        keywords: [
            "fantasy romance kindle unlimited",
            "fae romance arranged marriage",
            "morally grey love interest romance",
            "romantasy enemies to lovers",
            "fated mates spicy fantasy",
            "booktok fantasy romance 2026",
            "dragon shifter romance series"
        ],
        adAdvice: "Open on the wish and the threat in the same paragraph. The ad image is the kiss that hasn't happened; the ad copy is the line he says first. Run it to a 99¢ first-in-series and let the read-through pay.",
        tone: "Close third, sensual, high-stakes, one engineered cliffhanger per part. Visceral detail over abstraction. No purple prose, no fae-name dumps before chapter two."
    },
    {
        id: "darkrom",
        name: "Dark Romance",
        shelves: [
            "Romance > Suspense",
            "Romance > Contemporary",
            "Fiction > Crime > Organized Crime"
        ],
        why: "The most screenshot-able shelf on the platform: readers quote one line to sell it, so every chapter has to contain a line worth quoting.",
        tropes: [
            "arranged marriage to a stranger",
            "the bodyguard who is forbidden",
            "he took her, he keeps her",
            "dynasty with a clean ledger",
            "one name on the ledger that must go"
        ],
        comps: [
            "Penelope Douglas",
            "H.D. Carlton",
            "Ana Huang"
        ],
        targetWords: 50000,
        minutesPerDay: 13,
        parts: 20,
        price: "$4.99",
        keywords: [
            "dark romance kindle unlimited",
            "mafia arranged marriage romance",
            "possessive antihero romance",
            "bratva romance series",
            "forbidden bodyguard romance",
            "morally grey hero dark romance",
            "age gap dark romance novel"
        ],
        adAdvice: "Sell the transgression, not the crime: one line of dialogue, black background, no faces. The reader who wants it knows the shelf by heart — give her the exact trope on the first line of the description.",
        tone: "Lean, present-tense beats inside past tense. Dialogue carries power; the narrator never apologises for him. Sharp paragraph breaks, no moralising."
    },
    {
        id: "thriller",
        name: "Domestic Thriller",
        shelves: [
            "Mystery, Thriller & Suspense > Psychological",
            "Fiction > Thrillers > Domestic",
            "Fiction > Suspense"
        ],
        why: "The highest-converting paid shelf outside romance: readers finish in two sittings and immediately buy the author's next one — so a series name matters more than a title.",
        tropes: [
            "the unreliable wife",
            "one lie at the dinner table",
            "the perfect neighbour",
            "prologue that cannot be explained",
            "missing person, present tense"
        ],
        comps: [
            "Lisa Jewell",
            "Freida McFadden",
            "Shari Lapena"
        ],
        targetWords: 50000,
        minutesPerDay: 12,
        parts: 20,
        price: "$3.99",
        keywords: [
            "psychological thriller kindle",
            "domestic noir novel",
            "unreliable narrator thriller",
            "next door neighbour suspense",
            "books like the girl on the train",
            "family secrets thriller kindle",
            "twist ending thriller free"
        ],
        adAdvice: "The first line of the description is the only line most people read — make it a question the reader answers wrong. Ads are the prologue image: a lit window, a half-packed bag, a phone face down.",
        tone: "Tight close POV, one page per beat, hard cuts. The lie must be planted before it is pulled. Short sentences rationed for the reveals only."
    },
    {
        id: "cozy",
        name: "Cozy Mystery",
        shelves: [
            "Mystery, Thriller & Suspense > Cozy > Amateur Sleuth",
            "Mystery, Thriller & Suspense > Cozy > Small Town",
            "Fiction > Humor > Sitcoms"
        ],
        why: "Cozy readers buy monthly, not once: they subscribe to a town, a bakery and a dog. Series loyalty is the highest of any Kindle shelf, so book one only has to be lovable.",
        tropes: [
            "amateur sleuth with a trade",
            "animal sidekick with opinions",
            "no gore, all gossip",
            "a town with one secret per book",
            "found family over romance"
        ],
        comps: [
            "Agatha Christie",
            "M.C. Beaton",
            "Louise Penny"
        ],
        targetWords: 50000,
        minutesPerDay: 10,
        parts: 20,
        price: "$2.99",
        keywords: [
            "cozy mystery kindle unlimited",
            "small town amateur sleuth",
            "bakery mystery series",
            "clean cozy mystery box set",
            "cat cozy mystery novel",
            "british village mystery",
            "feel good mystery books"
        ],
        adAdvice: "Warmth converts, gore loses. The ad is the shopfront at dusk with one police tape; the copy is the animal. Run free-first-in-series to list-build and price the rest at $3.99.",
        tone: "Warm comic third, local colour, dialogue-forward. Threat stays off-page. Every chapter ends on a kindness or a clue — never on violence."
    },
    {
        id: "litrpg",
        name: "LitRPG & GameLit",
        shelves: [
            "Science Fiction > GameLit",
            "Science Fiction > Space Opera",
            "Fantasy > GameLit"
        ],
        why: "The most ravenous daily-reading audience on Kindle — they read 100 pages a day and demand the next volume inside a fortnight.",
        tropes: [
            "numbers go up",
            "system awakening at the worst moment",
            "class choice with a hidden cost",
            "solo dungeon, no party",
            "guild politics and a public scoreboard"
        ],
        comps: [
            "Luke Chmilenko",
            "Dakota Krout",
            "Andrew Seiple"
        ],
        targetWords: 50000,
        minutesPerDay: 18,
        parts: 20,
        price: "$4.99",
        keywords: [
            "litrpg kindle unlimited",
            "game lit progression fantasy",
            "system apocalypse novel",
            "dungeon crawl rpg book",
            "stats and skills fantasy",
            "litRPG series box set",
            "op protagonist progression"
        ],
        adAdvice: "Show the stat block in the creative — this audience reads numbers as narrative. Publish on a strict cadence; a LitRPG reader who waits two weeks finds another series.",
        tone: "First or close third, system windows set in monospace lines, real arithmetic. Progress must be earned on-page, never narrated after the fact."
    },
    {
        id: "paranormal",
        name: "Paranormal Romance",
        shelves: [
            "Romance > Paranormal",
            "Romance > Vampires",
            "Fantasy > Urban Fantasy"
        ],
        why: "Evergreen rather than viral: this shelf never cools, and the reader who finishes one series starts the next on the same day.",
        tropes: [
            "the bond she refused",
            "hidden town with a charter",
            "witch with a forbidden bloodline",
            "vampire with a badge",
            "academy with a death list"
        ],
        comps: [
            "Kresley Cole",
            "Nalini Singh",
            "Patricia Briggs"
        ],
        targetWords: 50000,
        minutesPerDay: 14,
        parts: 20,
        price: "$4.99",
        keywords: [
            "paranormal romance kindle unlimited",
            "vampire romance series",
            "witch academy romance",
            "rejected mate romance",
            "urban fantasy romance adult",
            "shifter romance box set",
            "slow burn paranormal romance"
        ],
        adAdvice: "Sell the rule, not the monster: 'the bond was refused, and that is a crime'. Cover art must read as a silhouette at thumbnail size — paranormal thumbnails live or die at 100 pixels.",
        tone: "Sensual close third with worldbuilding rationed to half a page per part. The rule broken in chapter one must still matter at the end."
    },
    {
        id: "revenge",
        name: "Revenge & Book-Club Drama",
        shelves: [
            "Literary Fiction > Women's Fiction",
            "Fiction > Family Life > Sagas",
            "Literary Fiction > Sagas"
        ],
        why: "The shelf that gets chosen by reading groups: one strong female protagonist and a wedding to destroy will out-earn a cleverer book every time.",
        tropes: [
            "she rebuilds from nothing",
            "the husband who underestimated her",
            "a wedding to destroy",
            "old money, new grudge",
            "the one who got away comes back"
        ],
        comps: [
            "Liane Moriarty",
            "B.A. Paris",
            "Lucy Foley"
        ],
        targetWords: 50000,
        minutesPerDay: 14,
        parts: 20,
        price: "$4.99",
        keywords: [
            "womens fiction kindle unlimited",
            "revenge novel bestseller",
            "books like big little lies",
            "family drama novel",
            "second chance women fiction",
            "grip lit domestic drama",
            "book club fiction 2026"
        ],
        adAdvice: "Chapter-one injustice is the ad: one sentence of what he said to her. Book-club shelves convert on endorsement copy — put the comp title in the description, not the keyword field.",
        tone: "Literary but propulsive: interior life in short bursts, consequences in long ones. Let the injustice be small enough to be believable."
    },
    {
        id: "scifi",
        name: "First-Contact Science Fiction",
        shelves: [
            "Science Fiction > First Contact",
            "Science Fiction > Exploration",
            "Science Fiction > Hard Science Fiction"
        ],
        why: "The most screenshot-shared non-genre shelf — a single beautiful idea travels further than any ad, and Kindle readers pay full price for the idea.",
        tropes: [
            "the signal was a warning",
            "generation ship with a caste secret",
            "one engineer, one impossible repair",
            "first contact misread as invasion",
            "progression through discovery"
        ],
        comps: [
            "Becky Chambers",
            "Dennis E. Taylor",
            "Andy Weir"
        ],
        targetWords: 50000,
        minutesPerDay: 15,
        parts: 20,
        price: "$4.99",
        keywords: [
            "first contact science fiction",
            "hard sci fi kindle unlimited",
            "generation ship novel",
            "space exploration thriller",
            "first contact with aliens book",
            "engineering science fiction",
            "big idea scifi 2026"
        ],
        adAdvice: "The idea is the creative: one line of the discovery set in type over a quiet image. Science-fiction readers buy the premise and forgive nothing that contradicts it.",
        tone: "Cold precise prose, wonder earned by accuracy, character first and physics second. Never explain the idea twice."
    },
    /* ═══════ EIGHT NEW SHELVES ═══════ */ {
        id: "horror",
        name: "Horror",
        shelves: [
            "Literature & Fiction > Horror",
            "Literature & Fiction > Dark Fiction",
            "Mystery, Thriller & Suspense > Supernatural"
        ],
        why: "Horror converts on dread, not on gore — a reader who sleeps badly after one book buys the next one to prove they can handle it.",
        tropes: [
            "the house that should not exist",
            "children who know too much",
            "a door that was not there yesterday",
            "wrong turn, no signal",
            "the thing that follows you home"
        ],
        comps: [
            "Stephen King",
            "Paul Tremblay",
            "T. Kingfisher"
        ],
        targetWords: 50000,
        minutesPerDay: 12,
        parts: 20,
        price: "$4.99",
        keywords: [
            "horror novel page turner",
            "supernatural suspense thriller",
            "haunted house novel",
            "creepy psychological horror",
            "dark fiction new release",
            "horror books like stephen king",
            "gothic horror atmospheric"
        ],
        adAdvice: "One image, one shadow: the ad is the moment before the scare, never the scare itself.",
        tone: "Slow dread over jump-scares. Build the wrong feeling paragraph by paragraph. When the horror arrives it should feel inevitable, not surprising."
    },
    {
        id: "dystopian",
        name: "Dystopian & Post-Apocalyptic",
        shelves: [
            "Science Fiction > Dystopian",
            "Science Fiction > Post-Apocalyptic",
            "Teen & Young Adult > Dystopian"
        ],
        why: "Dystopian readers are politically engaged and share the premise as a warning — virality is built into the genre.",
        tropes: [
            "one rule that must not be broken",
            "the test that decides your life",
            "a wall with two sides",
            "rebellion led by the wrong person",
            "the world ended but someone is in charge"
        ],
        comps: [
            "Suzanne Collins",
            "Margaret Atwood",
            "Veronica Roth"
        ],
        targetWords: 50000,
        minutesPerDay: 14,
        parts: 20,
        price: "$4.99",
        keywords: [
            "dystopian novel new release",
            "post apocalyptic fiction",
            "dystopian ya crossover adult",
            "survival fiction series",
            "totalitarian society novel",
            "rebellion dystopian book",
            "dark future science fiction"
        ],
        adAdvice: "The rule is the ad. State the law the society enforces, then show the person who breaks it.",
        tone: "Urgent close third, concrete sensory detail about what is different. Never lecture — the world teaches itself through what the character sees and touches."
    },
    {
        id: "historicalrom",
        name: "Historical Romance",
        shelves: [
            "Romance > Historical",
            "Romance > Regency",
            "Literature & Fiction > Historical"
        ],
        why: "Regency and Victorian romance readers consume by the dozen — they are loyal to a period, not to an author, so a consistent shelf outperforms a single hit.",
        tropes: [
            "the duke who must marry by spring",
            "a governess with a secret",
            "the scandal that would ruin them both",
            "a ball where nothing is what it seems",
            "enemies at the estate, lovers by winter"
        ],
        comps: [
            "Julia Quinn",
            "Tessa Dare",
            "Lisa Kleypas"
        ],
        targetWords: 50000,
        minutesPerDay: 13,
        parts: 20,
        price: "$3.99",
        keywords: [
            "regency romance novel",
            "historical romance duke",
            "victorian romance novel",
            "enemies to lovers historical",
            "bridgerton style romance",
            "clean historical romance",
            "arranged marriage regency"
        ],
        adAdvice: "The scandal is the hook: 'She was not supposed to be in that room.' Cover art = one silhouette against candlelight.",
        tone: "Warm, witty, period-appropriate without being stiff. Dialogue carries the tension. The love story drives every scene."
    },
    {
        id: "selfhelp",
        name: "Self-Help & Personal Growth",
        shelves: [
            "Self-Help > Personal Transformation",
            "Self-Help > Motivational",
            "Business & Money > Personal Finance"
        ],
        why: "Non-fiction self-help is the highest-margin Kindle category: readers pay more, read faster, and gift the book — one buyer becomes three.",
        tropes: [
            "the morning routine that changed everything",
            "five rules nobody told you",
            "the one habit holding you back",
            "a framework with a name",
            "real stories from real people"
        ],
        comps: [
            "James Clear",
            "Mark Manson",
            "Brené Brown"
        ],
        targetWords: 50000,
        minutesPerDay: 12,
        parts: 20,
        price: "$4.99",
        keywords: [
            "self help personal growth",
            "motivational book habits",
            "personal development guide",
            "life changing books",
            "mindset success book",
            "self improvement new release",
            "practical advice daily habits"
        ],
        adAdvice: "The title IS the ad. If the title does not make someone screenshot it, change the title.",
        tone: "Direct, warm, conversational. Short paragraphs. Stories first, frameworks second. Every chapter opens with a person, not a principle."
    },
    {
        id: "ya-fantasy",
        name: "YA Fantasy Adventure",
        shelves: [
            "Teen & Young Adult > Fantasy > Epic",
            "Teen & Young Adult > Action & Adventure",
            "Children's Books > Fantasy & Magic"
        ],
        why: "YA fantasy is the crossover shelf — adults read it too, and BookTok promotes it harder than any adult genre.",
        tropes: [
            "the chosen one who does not want it",
            "a school where the rules are deadly",
            "magic that costs something real",
            "a quest with a team of misfits",
            "the mentor who is hiding something"
        ],
        comps: [
            "Rick Riordan",
            "Leigh Bardugo",
            "Cassandra Clare"
        ],
        targetWords: 50000,
        minutesPerDay: 14,
        parts: 20,
        price: "$4.99",
        keywords: [
            "ya fantasy adventure novel",
            "teen fantasy magic school",
            "young adult epic fantasy",
            "chosen one ya book",
            "fantasy quest adventure",
            "booktok ya fantasy",
            "coming of age fantasy novel"
        ],
        adAdvice: "The team photo is the ad: five characters, one line about each. Readers buy the group, not the hero.",
        tone: "Fast, funny, high-stakes. The protagonist's voice carries everything. Keep descriptions short. Let action do the worldbuilding."
    },
    {
        id: "mystery",
        name: "Detective & Police Procedural",
        shelves: [
            "Mystery, Thriller & Suspense > Police Procedural",
            "Mystery, Thriller & Suspense > Hard-Boiled",
            "Mystery, Thriller & Suspense > Private Investigators"
        ],
        why: "Procedural readers read in strict series order and never skip — a detective with a name and a city is a franchise, not a book.",
        tropes: [
            "the cold case that just got warm",
            "a detective with a personal stake",
            "evidence that does not add up",
            "the witness who is lying",
            "a partner you cannot trust"
        ],
        comps: [
            "Michael Connelly",
            "Tana French",
            "Robert Galbraith"
        ],
        targetWords: 50000,
        minutesPerDay: 13,
        parts: 20,
        price: "$4.99",
        keywords: [
            "detective mystery novel",
            "police procedural thriller",
            "cold case mystery book",
            "private investigator novel",
            "crime fiction new release",
            "hard boiled detective series",
            "whodunit mystery page turner"
        ],
        adAdvice: "The evidence is the ad: one object, one question. 'The witness said she was alone. The footage says otherwise.'",
        tone: "Lean, present-tense investigation beats. Dialogue is interrogation. The detective earns every answer. Clues are planted for the reader, not hidden from them."
    },
    {
        id: "comedy",
        name: "Humorous Fiction & Satire",
        shelves: [
            "Literature & Fiction > Humor & Satire",
            "Literature & Fiction > Humorous",
            "Romance > Romantic Comedy"
        ],
        why: "Funny books are the most-gifted category on Kindle — one reader buys it for three friends, so the multiplier is built in.",
        tropes: [
            "the worst day becomes the best story",
            "a family reunion from hell",
            "accidental fame",
            "one lie that spirals for 300 pages",
            "the fish out of water who stays"
        ],
        comps: [
            "Fredrik Backman",
            "Jasmine Guillory",
            "Kevin Kwan"
        ],
        targetWords: 50000,
        minutesPerDay: 11,
        parts: 20,
        price: "$3.99",
        keywords: [
            "funny novel feel good",
            "humorous fiction book",
            "romantic comedy novel",
            "satire fiction new release",
            "lighthearted comedy book",
            "funny books for adults",
            "witty fiction kindle"
        ],
        adAdvice: "The funniest line in the book is the ad. If nobody screenshots a line, the book is not funny enough.",
        tone: "Warm, fast, dialogue-heavy. The joke is in the gap between what a character says and what they mean. Never punch down. Endings must be earned, not silly."
    },
    {
        id: "epic",
        name: "Epic Fantasy",
        shelves: [
            "Science Fiction & Fantasy > Fantasy > Epic",
            "Science Fiction & Fantasy > Fantasy > Sword & Sorcery",
            "Literature & Fiction > Action & Adventure"
        ],
        why: "Epic fantasy readers accept the longest books on the platform and are the most loyal to a series — a first volume that hooks them locks in five more sales.",
        tropes: [
            "a throne contested by three bloodlines",
            "the weapon that chooses its owner",
            "a map with one blank region",
            "the alliance that cannot hold",
            "magic with a blood cost"
        ],
        comps: [
            "Brandon Sanderson",
            "Joe Abercrombie",
            "Robin Hobb"
        ],
        targetWords: 50000,
        minutesPerDay: 16,
        parts: 20,
        price: "$4.99",
        keywords: [
            "epic fantasy novel series",
            "sword and sorcery adventure",
            "high fantasy world building",
            "fantasy war novel",
            "magic system fantasy book",
            "dark epic fantasy adult",
            "fantasy quest kingdom novel"
        ],
        adAdvice: "The map is the ad. If the world is not interesting enough to look at as a map, the book is not epic enough.",
        tone: "Rich but clear. Big world, small moments. The politics must be felt through individual characters. Never drown the reader in names on page one."
    }
];
function todaySlate(base = new Date()) {
    const dayIndex = Math.floor((Date.UTC(base.getFullYear(), base.getMonth(), base.getDate()) - Date.UTC(2026, 0, 1)) / 86400000);
    const start = (dayIndex % CATEGORIES.length + CATEGORIES.length) % CATEGORIES.length;
    const stride = 7; // coprime with 16 → five distinct shelves in any run of five
    return [
        0,
        1,
        2,
        3,
        4
    ].map((i)=>CATEGORIES[(start + i * stride) % CATEGORIES.length]);
}
function categoryOf(id) {
    return CATEGORIES.find((c)=>c.id === id) ?? CATEGORIES[0];
}
function readingPlan(cat) {
    const chapters = cat.parts;
    const perChapter = Math.round(cat.targetWords / chapters);
    const minutes = Math.round(perChapter / 250);
    return {
        perDay: perChapter,
        minutes,
        percentPerDay: Number((1 / chapters * 100).toFixed(1)),
        totalHours: Math.round(cat.targetWords / 250 / 60 * 10) / 10,
        parts: chapters
    };
}
}),
"[project]/src/lib/manuscript.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEMO_BOOKS",
    ()=>DEMO_BOOKS,
    "GENRES",
    ()=>GENRES,
    "SEED_TITLES",
    ()=>SEED_TITLES,
    "SPECIMEN_AUTHOR",
    ()=>SPECIMEN_AUTHOR,
    "SPECIMEN_CAST",
    ()=>SPECIMEN_CAST,
    "SPECIMEN_LOGLINE",
    ()=>SPECIMEN_LOGLINE,
    "SPECIMEN_META",
    ()=>SPECIMEN_META,
    "SPECIMEN_PLATES",
    ()=>SPECIMEN_PLATES,
    "SPECIMEN_PREMISE",
    ()=>SPECIMEN_PREMISE,
    "SPECIMEN_TITLE",
    ()=>SPECIMEN_TITLE,
    "chapterPrompt",
    ()=>chapterPrompt,
    "coverPrompt",
    ()=>coverPrompt,
    "kdpPrompt",
    ()=>kdpPrompt,
    "platesPrompt",
    ()=>platesPrompt,
    "premisePrompt",
    ()=>premisePrompt,
    "spinePrompt",
    ()=>spinePrompt
]);
const SPECIMEN_TITLE = "The Cartographer of Small Hours";
const SPECIMEN_AUTHOR = "R. L. Marchetti";
;
const _UNUSED_OLD_CHAPTERS = [
    {
        n: 1,
        title: "The Estate of Small Hours",
        paragraphs: [
            "The road into Aldeburgh Reach ended the way a sentence ends when a man has lost his nerve: abruptly, and with the sense of something withheld. Ismar Vell stopped the survey van where the tarpau gave out to shingle and sat with the engine ticking, reading the tide table somebody had chalked on a fence post in a hand he almost recognised.",
            "He was twenty-six and had been sent to draw a line. The Ordnance wanted the new shoreline by the fifteenth — a formality, they had called it in the warm room, the way men in warm rooms call other people's houses a formality. Three winters had taken forty metres of the Reach, and every map in the county still showed the old grass.",
            "Below him the town was putting its lights on one at a time, the way it did at five in the afternoon, as though darkness were a visitor to be greeted politely and shown out again at first light. It would not work. He had read the reports. Within nine years the Reach would be water, and the only question left in Aldeburgh was who would be told first.",
            "He took the notebook out, wrote the date, and under the date a single word he would not be able to explain to anyone later: received. Then he walked down into the town to be received."
        ]
    },
    {
        n: 2,
        title: "What the Tide Returns",
        paragraphs: [
            "The tide gave back a bicycle, then a chair, then in February a crate of crates stencilled with the name of a shop that had closed before Ismar was born. The town had a word for this — answering — and used it without irony. The sea answers; you must be there to receive it.",
            "He walked the strand at low water with a levelling staff and a notebook kept for the wrong reasons. Each morning the beach was a different arrangement of the same losses, and each morning an old man named Coombe was already there before him, hands behind his back, reading the water the way another man reads a ledger.",
            "\"You'll want the parish side,\" Coombe said on the fourth day, without turning. \"The Ordnance side tells you where the water is. The parish side tells you where it's going.\" He said it mildly, as a courtesy, and Ismar spent the rest of the morning pretending he had not been told anything he did not already know.",
            "That evening he found the van's nearside tyre flat and no stone near enough to have done it. He did not mention this to anyone either. In a small place, being told something early is a kind of admission, and he had not decided yet what he was willing to admit."
        ]
    },
    {
        n: 3,
        title: "A Room Kept for Letters",
        paragraphs: [
            "The sub-post office had been closed eleven months, but the key was still kept at the Seamans' Mission, and the mission still kept the woman who kept the key. Her name was Aisling Roche, she was thirty-one, and she had a habit of answering a question half a beat before it was finished, which made Ismar feel perpetually interrupted by someone more honest than he was.",
            "Behind the counter, in a room the size of a decent cupboard, were four sacks of mail. Not undelivered — the word on the forms was unclaimable. Addresses that had been dissolved. The Reach had two hundred and eleven houses on the 1958 map and one hundred and forty on the one Ismar had brought, and the difference was sitting in sacks, cancelled, indexed by year.",
            "\"Somebody signs for them still,\" Aisling said. \"Every Friday. It's on the form.\" She let that stand in the air until he understood that he was the somebody, and that the form had been waiting, with the patience of forms, for a signature he had not yet given.",
            "He signed. He told himself it was to gain access, that the signature was an instrument of the survey, and he kept telling himself this for as long as it took him to walk back to the van in the dark, which was not long at all."
        ]
    },
    {
        n: 4,
        title: "The Surveyor's Objection",
        paragraphs: [
            "He wrote the objection at eleven at night in a boarding house that smelled of paraffin and boiled wool, and he made it technical on purpose, because the technical register is the only one in which a man may say what he actually means. The line, he wrote, is not where you have drawn it. The line is where the town believes it is, and you will not get the difference into a spreadsheet.",
            "The reply came in four days, on paper with a watermark, and it was kind. Kindness was what they had instead of an argument. The shoreline is a legal fact; the perception of residents, however understandable, cannot be surveyed. He read it twice, and then, because the boarding house was very quiet, he read it a third time to hear how it sounded coming from somebody else's mouth.",
            "In the morning he did not go to the van. He went to the sacks."
        ]
    },
    {
        n: 5,
        title: "Salt in the Ledger",
        paragraphs: [
            "Open, they were worse than he expected and better than he had imagined. Bills. Announcements. A postcard from a hotel in Palermo in a hand that pressed hard on the downstrokes. And underneath, in a box dated the year of the flood, forty-one letters with no address at all — only a name, and beneath the name a word he had chalked himself on a fence post three days earlier.",
            "Aisling watched him work without offering to help, which he understood later was the largest kindness anyone in the Reach extended him that winter. At one point she said, \"They're not yours to open.\" He said he knew. Neither of them moved for a while.",
            "What he found was not a secret. Secrets are for towns with somewhere to go. It was an inventory of ordinary want: a father asking after a son, a woman withdrawing a kindness, a boy describing a bicycle in a detail that can only ever mean I am leaving. It broke him in a way that two hundred and eleven houses had never once managed.",
            "He worked until the paraffin lamp in the yard burnt out and the room went the colour of the sacks themselves. Sometime after three he heard the mission bell go for no reason he could later defend, and he stopped, and the silence that came in behind it was the first silence in eleven months that seemed to belong to the room."
        ]
    },
    {
        n: 6,
        title: "The Woman Who Kept the Lights",
        paragraphs: [
            "There was a house on the north side with a lamp in the upstairs window that no one could account for. It burned from four in the afternoon until the tide turned, every day of that winter, in a room whose registered occupant had died in 1961.",
            "Ismar asked at the mission, at the shipyard, at the two remaining public houses. The answers were variations on a single answer: someone should turn it off; no one will be the one to turn it off. It was, he came to see, the entire constitution of Aldeburgh Reach — a series of refusals arranged to look like a custom.",
            "Aisling told him the rest on the harbour wall, coat pulled to her chin, speaking to the water rather than to him: the Coombe girl had gone out on the tide the year the letters stopped; the lamp was her mother's; her mother had been dead eight years; and still the window was warm. She said it flatly, the way you give a stranger news that has stopped being news to you.",
            "He wanted to say that a lamp left burning for thirty years is a machine for not-finishing something, because that was the register he had, and he had nothing better in it. Instead he said nothing, and they watched the window until it went grey with the morning, which is a thing two people do only when they have run out of easier things."
        ]
    },
    {
        n: 7,
        title: "Charts of an Inland Sea",
        paragraphs: [
            "He spent six days drawing the wrong chart. Not wrong in method — in subject. He surveyed the town instead of the water: the pitch of roofs, the depth of doorsteps, the height at which a house had learned to expect the sea. It was the only survey he had ever made that nobody else could verify.",
            "The Ordnance wrote again, then telephoned, then stopped telephoning. In the warm room they said the word formality a second time and found it did not work as well as it had in October. Ismar answered courteously and kept drawing. On the fourteenth of February he finished, and the chart was beautiful, and it was of nothing.",
            "Coombe came to look at it. For a long time he said nothing at all, and Ismar understood that he was not being assessed but received — the way one receives a letter that has taken nine years to arrive."
        ]
    },
    {
        n: 8,
        title: "Low Water",
        paragraphs: [
            "They came for the chart in March, and in April the first eleven houses came down, quietly, out of season, with a machine that sounded like an animal being polite. Aisling signed for the paperwork on a Friday, in the room the size of a cupboard, with the pen he had left behind on purpose.",
            "The lamp went out in the spring of that year. No one saw it happen; everybody knows the date. In the years after, when people in the Reach told the story of the surveyor — and they told it, though he had done nothing in it worth the telling — they always reached the same line and stopped: he came to measure the water, and he measured us instead.",
            "At low water you can still walk out to where the street was. The tide answers; you must be there to receive it. Some evenings, if you are the kind of person who is, the sand holds a little of the day's heat and the whole lost street is legible under your feet, running out from the shore in the direction the houses used to keep."
        ]
    }
];
const _END_OLD = null;
const SPECIMEN_PLATES = [
    {
        slot: "frontispiece",
        file: "images/plate-intro.jpg",
        caption: "Plate I — The marsh at first light, from the 1958 survey."
    },
    {
        slot: "mid",
        file: "images/plate-mid.jpg",
        caption: "Plate II — The unclaimable room, sub-post office, Aldeburgh Reach."
    },
    {
        slot: "outro",
        file: "images/plate-outro.jpg",
        caption: "Plate III — Low water, looking north along the lost street."
    }
];
const SPECIMEN_META = {
    subtitle: "A Novel",
    keywords: [
        "literary fiction small town coastal",
        "novels about memory and grief",
        "british coastal literary fiction",
        "epistolary novel family secrets",
        "quiet literary fiction for book clubs",
        "historical fiction 1970s england",
        "coastal village mystery literary"
    ],
    categories: [
        "Literary Fiction > Small Town & Rural",
        "Fiction > Historical > 20th Century",
        "Fiction > Sagas & Generations"
    ],
    description: "<p><b>He came to measure the water. He measured them instead.</b></p><p>1974. Junior surveyor Ismar Vell is sent to Aldeburgh Reach to redraw a shoreline the sea has already taken — forty metres of it, in three winters. The town has nine years left on the maps and no intention of being the first to say so.</p><p>Behind the shuttered sub-post office are four sacks of mail the state calls <i>unclaimable</i>, and one of them carries a name he chalked on a fence post himself.</p><p>From the author of the Aldeburgh sequence comes a novel about the difference between a line on a chart and a line a town refuses to cross — and about the ordinary, unglamorous want that outlives a street.</p><p><i>For readers of Marilynne Robinson, Elizabeth Strout and Graham Swift.</i></p>",
    price: "$4.99",
    series: ""
};
const SPECIMEN_LOGLINE = "A junior surveyor sent to redraw a drowning town's shoreline discovers its shuttered post office has kept every letter the sea made undeliverable — and one of them is addressed to him.";
const SPECIMEN_PREMISE = "Aldeburgh Reach is losing the sea at forty metres a winter, and the Ordnance has nine years of maps left to sell. Ismar Vell arrives to draw the new shoreline and finds the town's real survey has already been kept: four sacks of unclaimable mail, a sub-postmistress who signs for them every Friday, and a lamp in a dead woman's window that nobody will be the one to switch off.";
const SPECIMEN_CAST = [
    "Ismar Vell — junior surveyor, twenty-six, sent to draw a line",
    "Aisling Roche — sub-postmistress, keeper of the key",
    "Coombe — tide reader, eighty-one, reads the water like a ledger",
    "The lamp on the north side — a window kept warm since 1961"
];
const SEED_TITLES = [
    {
        title: "The Cartographer of Small Hours",
        author: "R. L. Marchetti",
        genre: "Literary Fiction",
        logline: SPECIMEN_LOGLINE
    },
    {
        title: "Nine Hours of Weather",
        author: "Cora Bellingham",
        genre: "Psychological Thriller",
        logline: "A meteorologist on a remote island station falsifies one fog report to protect a friend — and spends nine hours discovering who has been falsifying them for years."
    },
    {
        title: "The Glass Almanac",
        author: "T. Okonkwo-Réis",
        genre: "Speculative",
        logline: "In a city that records every deed in etched glass, a teenage archivist finds a page that rewrites itself each night — and it is correcting her family."
    },
    {
        title: "Vesper Lane, No. 6",
        author: "Marguerite Hale",
        genre: "Gothic Romance",
        logline: "A restorer hired to strip eleven layers of wallpaper from a shuttered townhouse uncovers, one layer at a time, the love letters of the woman she resembles."
    },
    {
        title: "The Borrowed Verdict",
        author: "D. F. Aiken",
        genre: "Crime",
        logline: "A small-town solicitor wins a case with evidence she did not verify. Eighteen years later the man she freed comes back to thank her, and she has one night to decide what that means."
    }
];
const DEMO_BOOKS = {
    romantasy: {
        title: "The Vow of Ash and Ivy",
        author: "Seraphine Vale",
        logline: "A bride given to the enemy court to keep a fragile peace discovers her wedding gift is the only magic his family cannot bind — and that he has been hunting for her across three kingdoms.",
        premise: "Ivy is traded to the Hallow Court at nineteen to stop a war her mother started. Her husband is the man who burned her village's treaty, he keeps his dead brother's sword above their bed, and the mark on her wrist wakes on their wedding night."
    },
    darkrom: {
        title: "Ledger of the Vanished",
        author: "Nadia Corvi",
        logline: "She was promised to settle a debt she never signed for — and the man collecting it is the only one in the city who has never lied to her.",
        premise: "Mira is handed over at twenty-three against a ledger entry written in her father's hand. Dario keeps the family's clean books and his own unfinished list, and the last name on it belongs to the man who sold her."
    },
    thriller: {
        title: "The Neighbour Keeps the Lights On",
        author: "Halley Byrne",
        logline: "Every night at eleven the house opposite switches on an empty room — and the woman watching knows exactly who is supposed to be in it.",
        premise: "Ruth sees the light from her kitchen window for fourteen nights before she knocks. The house is sold, the family is abroad, and the only person with a key is the one who told Ruth's husband he was dead."
    },
    cozy: {
        title: "Scones, Slander and a Suspect",
        author: "Mabel Hart",
        logline: "The village's kindest woman dies between two batches of scones, and the only witness is a cat who has never once been wrong.",
        premise: "Nell inherits a bakery, a debt and a cat named Biscuit on the same Tuesday. By Friday the parish council has three secrets, the new vicar has two alibis, and the flour bin has something that is not flour in it."
    },
    litrpg: {
        title: "Floor Zero Was a Tutorial",
        author: "R. K. Ashdown",
        logline: "The system gave everyone a class. The janitor got the one that should have been deleted — and it levels faster than anything on the leaderboard.",
        premise: "When the tower opens, every player wakes with a build. Cal wakes with Debug, a skill the tutorial never mentions, and a notification that says the last person to hold it was erased from the rankings by name."
    },
    paranormal: {
        title: "The Refused Bond",
        author: "Iona Wren",
        logline: "She refused the bond in front of the whole pack — which under their law makes her either free or property, and the tribunal sits at moonrise.",
        premise: "Sera says no to the alpha's son on the night of her choosing, a ceremony that has not produced a refusal in four hundred years. The pack has one month to decide what to do with a wolf that cannot be claimed."
    },
    revenge: {
        title: "Everything She Wasn't Allowed To Keep",
        author: "Josephine Alder",
        logline: "He took the house, the company and the story of their marriage. She is going to take the wedding back.",
        premise: "On the morning of her twentieth anniversary, Lenore is served with a settlement that grants her nothing she built. Ninety days later she owns the venue where the reception is still booked."
    },
    scifi: {
        title: "The Signal Was a Warning Label",
        author: "Oren Kade",
        logline: "The first message from the void was a set of instructions for dismantling a star — and Earth has already built the tool it describes.",
        premise: "Deep-field astronomer Wren Solano reads a repeating burst as interference for eleven months. Then it stops, and the silence is arithmetic: something has noticed that we finished reading it."
    },
    horror: {
        title: "The House That Remembers",
        author: "Delia Cross",
        logline: "A family moves into a house that changes shape at night — and the blueprints match a building that burned down in 1943.",
        premise: "When the Calders find a room on the third floor that was not there when they bought the house, the estate agent insists the floor plan is correct. The room disagrees."
    },
    dystopian: {
        title: "The Last Exam",
        author: "Yael Orin",
        logline: "In a city where your test score decides whether you live above ground or below, one student finds the answer key — and it is blank.",
        premise: "Mira has three days to pass the Assessment that will determine her entire life. The student who scored highest last year has disappeared. The examiner is her mother."
    },
    historicalrom: {
        title: "The Scandal at Ashford",
        author: "Catherine Hale",
        logline: "A governess hired to teach a duke's daughter discovers the duke cannot read — and the season starts in six weeks.",
        premise: "Miss Eleanor Vane arrives at Ashford Hall expecting one pupil. She gets two: a twelve-year-old girl and her father, a duke who has hidden his secret behind a wall of servants for twenty years."
    },
    selfhelp: {
        title: "The 5 AM Reset",
        author: "David Lam",
        logline: "A burned-out executive discovers that every successful habit he built was actually making him worse — and the fix takes five minutes a morning.",
        premise: "After his third promotion and his second divorce, David Lam stopped doing everything the productivity books told him to do. What happened next is the reason this book exists."
    },
    "ya-fantasy": {
        title: "The Last Map Maker",
        author: "Priya Deshpande",
        logline: "A girl who draws maps that come true must chart a country that is trying to erase itself from every atlas on Earth.",
        premise: "Fourteen-year-old Kaia can draw a map of a place she has never been, and by morning the place will match her lines. When an entire country vanishes from every map overnight, she is the only person who can draw it back."
    },
    mystery: {
        title: "The Cold Witness",
        author: "Frank Adler",
        logline: "A retired detective reopens the one case he could not solve — and discovers his own fingerprints at the scene.",
        premise: "Thirty years ago, a woman disappeared from a locked room and Walt Brogan failed to find her. Now the room has been demolished — and inside the wall is a tape recorder with his voice on it, speaking words he does not remember saying."
    },
    comedy: {
        title: "The Worst Best Man",
        author: "Nina Chang",
        logline: "A best man who has never been in love must write the perfect wedding speech for a groom who stole his girlfriend — in a weekend.",
        premise: "When Leo's oldest friend asks him to be best man, Leo says yes before learning that the bride is his ex. The wedding is in four days. The speech must be funny, heartfelt, and must not, under any circumstances, include the word 'actually'."
    },
    epic: {
        title: "The Throne of Broken Oaths",
        author: "Aric Voss",
        logline: "Three bloodlines claim a throne that kills anyone who sits on it — and the fourth heir, the one nobody counted, cannot die.",
        premise: "The Iron Seat has killed every ruler who claimed it for nine hundred years. The kingdom has learned to crown quickly and mourn faster. When a blacksmith's daughter survives the chair, the three great houses discover something worse than a living queen: a queen with no bloodline they can challenge."
    }
};
const GENRES = [
    "Literary Fiction",
    "Psychological Thriller",
    "Gothic Romance",
    "Speculative",
    "Crime",
    "Historical Family Saga"
];
function premisePrompt(genre, avoidTitles, seed) {
    const avoid = avoidTitles.length > 0 ? `\nCRITICAL: DO NOT use any of these existing plots or titles: ${avoidTitles.join(" | ")}.` : "";
    return `You are the premise engine of a professional novel press preparing a Kindle eBook.

Write ONE highly original premise for a ${genre}${seed ? ` inspired by this working title: "${seed}"` : ""}.${avoid}

Rules:
- The logline: one clear want, one threat, one setting. 12 words max. Plain words — no fancy vocabulary in the logline.
- The title: 2–5 words, easy to say out loud, easy to remember.
- Invent a pen name (two parts, any background).
- Four cast members: "Name — role, one sharp detail". Use simple language.
- No existing characters, no copyrighted material.
- Write as if a smart teenager could read it and a forty-year-old would still find it gripping.

Return ONLY JSON:
{"title":"","subtitle":"A Novel","author":"","genre":"${genre}","logline":"","premise":"","cast":[]}`;
}
function spinePrompt(premise) {
    return `You are the structural engine of a professional novel press. Target: a complete novel of roughly 45,000 words, 8 chapters.

PREMISE: ${premise.premise}
LOGLINE: ${premise.logline}
CAST: ${premise.cast.join(" | ")}

Design the 8-chapter spine. Chapter one must open in the middle of a problem and end on an unresolved question in its final line. Chapters 3 and 6 end on turns, never resolutions. The last chapter pays every debt.

Return ONLY JSON:
{"chapters":[{"n":1,"title":"","beats":["","",""]}],"engine":"<one sentence: what keeps a reader turning past 6% and past 41%>"}`;
}
function chapterPrompt(premise, chapter) {
    return `You are a senior literary novelist at a professional press. Write chapter ${chapter.n} of "${premise.title}" (${premise.genre}).

LOGLINE: ${premise.logline}
CAST: ${premise.cast.join(" | ")}
CHAPTER TITLE: ${chapter.title}
BEATS: ${(chapter.beats || []).join(" → ")}

Requirements: 1,800–2,400 words. Close third person. Concrete nouns, no cliché, no purple prose, no meta commentary. Cut filter words (felt, saw, seemed, wondered). Vary sentence length; ration one-sentence paragraphs. The chapter must end on a line that makes stopping difficult.

Return ONLY JSON:
{"n":${chapter.n},"title":"${chapter.title}","paragraphs":[]}`;
}
function platesPrompt(premise, slot) {
    const brief = {
        frontispiece: "the opening image of the novel, a wide establishing scene at dawn",
        mid: "the turning point of the novel, an interior scene, one shaft of light",
        outro: "the final image of the novel, resolution, low light, open horizon"
    };
    return `Masterpiece vintage book illustration. ${brief[slot]} for the novel "${premise.title}" (${premise.genre}). ${premise.logline} Rendered strictly as a high-end nineteenth-century steel engraving printed on warm ivory book stock. Exquisite detail, fine cross-hatched line work, ink black on cream paper, atmospheric lighting, photogravure quality. ABSOLUTELY NO TEXT, NO LETTERS, NO CAPTIONS, NO WATERMARK.`;
}
function coverPrompt(premise) {
    return `Award-winning bestselling traditional publishing book cover art for the novel "${premise.title}". ${premise.logline}. Breathtaking cinematic composition, 8k resolution, highly detailed, striking silhouette, perfect lighting, moody atmosphere, rich textures. Epic and professional. ABSOLUTELY NO TEXT, NO LETTERS, NO WATERMARKS, NO TYPOGRAPHY. Clean empty space at the top.`;
}
function kdpPrompt(premise) {
    return `You are the imprint sheet of a professional novel press, preparing an Amazon KDP listing.

TITLE: ${premise.title}
GENRE: ${premise.genre}
LOGLINE: ${premise.logline}
PREMISE: ${premise.premise}

Produce:
- "keywords": exactly 7 distinct search phrases, each under 50 characters, no brand names, no repetition of the same leading word.
- "categories": exactly 3 real Amazon browse-node style paths, most specific first.
- "description": HTML under 400 words. First sentence must work as the only line a skimmer reads. One <p><b> hook, two body paragraphs, a closing italic line naming comparable authors.
- "price": a price string like "$4.99".

Return ONLY JSON:
{"subtitle":"A Novel","keywords":[],"categories":[],"description":"","price":"$4.99"}`;
}
}),
"[project]/src/lib/plans.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FREE_PLAN",
    ()=>FREE_PLAN,
    "PLANS",
    ()=>PLANS,
    "PLAN_ORDER",
    ()=>PLAN_ORDER,
    "planOf",
    ()=>planOf,
    "quotaOf",
    ()=>quotaOf
]);
const PLANS = {
    proof: {
        id: "proof",
        name: "Proof",
        price: 0,
        cadence: "free forever",
        perDay: "1 / week",
        limit: 1,
        windowDays: 7,
        wordCap: 18000,
        blurb: "Read the press and run one specimen imprint a week.",
        lines: [
            "1 imprint every 7 days",
            "1 slot, any shelf",
            "Full interior PDF + KDP sheet",
            "Craft analysis on every manuscript",
            "Bundled specimen prose"
        ]
    },
    press: {
        id: "press",
        name: "The Press",
        price: 19,
        cadence: "per month",
        perDay: "5 / day",
        limit: 5,
        windowDays: 1,
        wordCap: 150000,
        blurb: "Five novels a day, five different shelves and all five age ranges — every serial advancing one part a night.",
        lines: [
            "5 imprints every day · one per shelf",
            "Five rotating shelves AND all five age ranges (8–12, 13–17, 18–25, 26–54, 55+)",
            "30-part serial engine · 30-day reads",
            "Gemini / Mistral / NVIDIA routing",
            "Model-generated cover + 3 interior plates",
            "Poster, marketing kit, KDP sheet per book",
            "Day bundle: all four books, one download"
        ],
        featured: true
    },
    foundry: {
        id: "foundry",
        name: "Foundry",
        price: 49,
        cadence: "per month",
        perDay: "12 / day",
        limit: 12,
        windowDays: 1,
        wordCap: 400000,
        blurb: "For studios running a shelf, not a slot.",
        lines: [
            "12 imprints every day · up to 3 per shelf",
            "Bring your own API keys",
            "Serial auto-advance: all live books move nightly",
            "Genre presets & series continuity memory",
            "Batch export: interior, cover, poster, kit, CSV",
            "Priority queue · 120,000-word manuscripts"
        ]
    }
};
const PLAN_ORDER = [
    "proof",
    "press",
    "foundry"
];
const FREE_PLAN = {
    id: "press",
    name: "Free Mode",
    price: 0,
    cadence: "no payment",
    perDay: "5 / day",
    limit: 5,
    windowDays: 1,
    wordCap: 150000,
    blurb: "FREE_MODE is on: every slot open, nothing charged, for ever.",
    lines: [
        "5 imprints every day",
        "all eight rotating shelves + all five age ranges",
        "30-part serial engine",
        "poster, kit, bundle, publish agent",
        "no card, no checkout, no limits"
    ]
};
function planOf(plan) {
    return PLANS[plan ?? "proof"] ?? PLANS.proof;
}
function quotaOf(plan, used) {
    const windowHours = plan.windowDays * 24;
    const now = new Date();
    const renewsInHrs = plan.windowDays === 1 ? 24 - now.getHours() - now.getMinutes() / 60 : windowHours - now.getTime() % 86400000 / 3600000;
    return {
        plan,
        used,
        allowed: plan.limit,
        remaining: Math.max(0, plan.limit - used),
        renewsInHrs: Math.max(1, Math.round(renewsInHrs))
    };
}
}),
"[project]/src/lib/series.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "alsoBy",
    ()=>alsoBy,
    "deriveSeries",
    ()=>deriveSeries
]);
/**
 * Series naming — the strongest read-through lever on Kindle. Book two only
 * sells if book one announces that a series exists, so the name is derived
 * from the title's own most distinctive word rather than invented.
 */ const SUFFIX = {
    romantasy: "Cycle",
    darkrom: "Chronicles",
    thriller: "Files",
    cozy: "Cases",
    litrpg: "Chronicles",
    paranormal: "Chronicles",
    revenge: "Sequence",
    scifi: "Cycle"
};
const STOP = new Set([
    "the",
    "and",
    "with",
    "that",
    "this",
    "from",
    "into",
    "when",
    "before",
    "after",
    "of",
    "for",
    "his",
    "her",
    "their",
    "were",
    "was",
    "not",
    "one",
    "all",
    "her",
    "you",
    "your",
    "who",
    "what",
    "why",
    "how",
    "last",
    "only",
    "still",
    "never",
    "just"
]);
function deriveSeries(novel, cat) {
    if (novel.meta?.series?.trim()) return {
        name: novel.meta.series.trim(),
        book: 1
    };
    const tokens = novel.title.replace(/[^\w\s]/g, " ").split(/\s+/).filter((t)=>t.length > 3 && !STOP.has(t.toLowerCase()));
    const key = [
        ...tokens
    ].sort((a, b)=>b.length - a.length)[0] ?? (cat.name.split(" ")[0] || "Imprint");
    const suffix = SUFFIX[cat.id] ?? "Cycle";
    return {
        name: `The ${key} ${suffix}`,
        book: 1
    };
}
function alsoBy(novel, siblings) {
    const mine = novel.title.toLowerCase();
    return siblings.filter((s)=>s.title.toLowerCase() !== mine && s.title.trim()).slice(0, 4);
}
}),
"[project]/src/lib/specimen.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SPECIMEN_CHAPTERS",
    ()=>SPECIMEN_CHAPTERS
]);
const SPECIMEN_CHAPTERS = [
    {
        n: 1,
        title: "The Estate of Small Hours",
        paragraphs: [
            "The road into Aldeburgh Reach ended where the tarmac gave out to shingle. Ismar Vell stopped the van and sat with the engine ticking, reading the tide table somebody had chalked on a fence post.",
            "He was twenty-six and had been sent to draw a line.",
            "\"You're the survey man,\" said the woman at the gate. She did not make it a question. \"They said you'd come on a Tuesday.\"",
            "\"It's Wednesday,\" Ismar said.",
            "\"Exactly.\" She turned and walked back up the path. \"The tide was wrong yesterday. You'd have drawn the line in the wrong place.\"",
            "He wanted to ask how the tide could be wrong. Instead he followed her through a garden that smelled of salt and rosemary, past a shed with no door, and into a kitchen where the kettle was already boiling.",
            "\"Three winters took forty metres of the Reach,\" she said, pouring without looking at the cup. \"Every map in the county still shows the old grass. You're here to fix that.\"",
            "\"I'm here to survey the new shoreline,\" he said carefully.",
            "She set the cup in front of him. \"That's what I said.\"",
            "Below them the town was putting its lights on one at a time. Within nine years the Reach would be water. The only question left was who would be told first.",
            "He took his notebook out, wrote the date, and under the date a single word he would not be able to explain to anyone later: received.",
            "Then she said something that changed everything, but he did not hear it properly because the wind took it, and by the time he asked her to repeat it she had already left the room."
        ]
    },
    {
        n: 2,
        title: "What the Tide Returns",
        paragraphs: [
            "The tide gave back a bicycle, then a chair, then in February a crate of crates stencilled with the name of a shop that had closed before Ismar was born.",
            "\"Answering,\" said the old man on the beach. His name was Coombe, and he read the water the way another man reads a ledger. \"The sea answers. You just have to be there to receive it.\"",
            "\"You're here every morning?\" Ismar asked.",
            "\"Before you. After you. During you.\" Coombe turned a shell over in his hand. \"You'll want the parish side of the shoreline, not the Ordnance side.\"",
            "\"What's the difference?\"",
            "\"The Ordnance side tells you where the water is. The parish side tells you where it's going.\"",
            "Ismar spent the rest of the morning pretending he had not been told anything he did not already know. He walked the strand with a levelling staff. Each morning the beach was a different arrangement of the same losses.",
            "That evening he found the van's nearside tyre flat. No stone near enough to have done it.",
            "He did not mention this to anyone. In a small place, being told something early is a kind of admission, and he had not decided yet what he was willing to admit.",
            "But when he knelt to change the wheel, he found a note tucked under the rim. It said, in handwriting he recognised from the fence post: Look in the post office."
        ]
    },
    {
        n: 3,
        title: "A Room Kept for Letters",
        paragraphs: [
            "The sub-post office had been closed eleven months. The key was kept at the Seamen's Mission, and the Mission still kept the woman who kept the key. Her name was Aisling Roche.",
            "\"You're the survey man,\" she said. It was the second time someone had called him that.",
            "\"Ismar Vell.\"",
            "\"I know who you are. I know what you're here for.\" She unlocked the door. The hinges screamed. \"Four sacks of mail in the back room. Not undelivered — unclaimable. Addresses that don't exist any more.\"",
            "He stood in the doorway. The room smelled of damp paper and old ink. Four canvas sacks sat against the far wall, each tagged with a year.",
            "\"Somebody signs for them every Friday,\" Aisling said. \"It's on the form.\"",
            "\"Who signs?\"",
            "She looked at him the way you look at someone who has asked the right question too early. \"You do. Starting now.\"",
            "He wanted to say that signing for unclaimable mail was not part of a shoreline survey. He wanted to say that he had a schedule, that the Ordnance expected the new line by the fifteenth.",
            "Instead he picked up the pen she was already holding out, because the alternative was to walk away from a room full of letters that nobody else was willing to open.",
            "He signed. And the moment the ink dried, he heard something move in the sack marked 1965."
        ]
    },
    {
        n: 4,
        title: "The Surveyor's Objection",
        paragraphs: [
            "He wrote the objection at eleven at night in a boarding house that smelled of paraffin and boiled wool.",
            "\"The line,\" he wrote, \"is not where you have drawn it. The line is where the town believes it is, and you will not get the difference into a spreadsheet.\"",
            "The reply came in four days, on paper with a watermark. It was kind. Kindness was what they had instead of an argument.",
            "\"The shoreline is a legal fact,\" the letter said. \"The perception of residents, however understandable, cannot be surveyed.\"",
            "He read it twice. Then a third time, to hear how it sounded coming from somebody else's mouth.",
            "\"They're wrong,\" Aisling said. She was standing in his doorway. He had not heard her knock. \"The shoreline isn't a fact. It's a negotiation. The town has been negotiating with the sea for three hundred years. You're just the first person to write it down.\"",
            "\"How did you get in?\"",
            "\"Your door was open.\"",
            "\"It wasn't.\"",
            "\"It is now.\" She put a cup of tea on the desk. \"In the morning, don't go to the van. Go to the sacks.\"",
            "He wanted to ask why. But she was already halfway down the stairs, and the question that mattered was not why she wanted him to open the sacks, but why he already wanted to open them himself."
        ]
    },
    {
        n: 5,
        title: "Salt in the Ledger",
        paragraphs: [
            "Open, they were worse than he expected and better than he had imagined.",
            "Bills. Announcements. A postcard from a hotel in Palermo in a hand that pressed hard on the downstrokes. And underneath, in a box dated the year of the flood, forty-one letters with no address at all — only a name.",
            "\"They're not yours to open,\" Aisling said. She was watching him from the counter.",
            "\"I know.\"",
            "\"But you're going to.\"",
            "\"Yes.\"",
            "Neither of them moved for a while. Then she said, \"The name on those letters is the same name that's on the fence post outside your van. Did you notice that?\"",
            "He had not noticed. He went outside and looked. She was right.",
            "What he found in the letters was not a secret. Secrets are for towns with somewhere to go. It was an inventory of ordinary want: a father asking after a son, a woman withdrawing a kindness, a boy describing a bicycle in a detail that can only ever mean I am leaving.",
            "\"Who wrote these?\" he asked when he came back inside.",
            "\"Someone who left,\" Aisling said. \"Someone who left and kept writing, and the town kept not answering. For thirty years.\"",
            "The paraffin lamp in the yard burnt out. The room went dark. Somewhere in the distance the mission bell went for no reason he could later defend, and the silence that followed was the first silence in eleven months that seemed to belong to the room."
        ]
    },
    {
        n: 6,
        title: "The Woman Who Kept the Lights",
        paragraphs: [
            "There was a house on the north side with a lamp in the upstairs window that no one could account for. It burned from four in the afternoon until the tide turned, every day of that winter.",
            "\"Who lives there?\" Ismar asked at the pub.",
            "The bartender wiped the counter. \"Nobody.\"",
            "\"Someone's paying the electricity.\"",
            "\"Nobody's paying the electricity. Nobody's lived there since sixty-one.\" The bartender looked at him. \"But the light's been on since sixty-two. You want another pint or you want to go ask the lamp who turns it on?\"",
            "Aisling told him the rest on the harbour wall, speaking to the water rather than to him.",
            "\"The Coombe girl went out on the tide the year the letters stopped,\" she said. \"The lamp was her mother's. Her mother died eight years ago. And still the window is warm. Nobody knows how. Nobody wants to be the one to find out.\"",
            "\"That's not possible,\" he said.",
            "\"The tide is not possible either. But it comes in and it goes out, and you draw your line and the sea draws its own, and the two of you have never once agreed.\"",
            "He wanted to say that a lamp left burning for thirty years is a machine for not finishing something. Instead he said nothing, and they watched the window until it went grey with the morning — which is a thing two people do only when they have run out of easier things to do together."
        ]
    },
    {
        n: 7,
        title: "Charts of an Inland Sea",
        paragraphs: [
            "He spent six days drawing the wrong chart. Not wrong in method — wrong in subject.",
            "He surveyed the town instead of the water: the pitch of roofs, the depth of doorsteps, the height at which a house had learned to expect the sea.",
            "\"This isn't what they sent you to do,\" Coombe said, looking at the chart spread across the table.",
            "\"No.\"",
            "\"It's better.\" The old man traced the coastline with a finger that had known salt water for eighty years. \"You've drawn the town the way the town sees itself. Nobody's ever done that.\"",
            "\"The Ordnance won't accept it.\"",
            "\"The Ordnance doesn't live here.\" Coombe looked at him. \"You could, though. If you wanted.\"",
            "The chart was beautiful and it was of nothing. It would not be published. It would not update a single map. But it was the first honest survey he had ever made — a record of a place that refused to be measured the way the measuring office wanted.",
            "\"Send it anyway,\" Aisling said when she saw it. \"Let them decide what to do with something they can't put in a file.\"",
            "He addressed the envelope. He walked it to the post box. And then, because the post box had been decommissioned along with the sub-post office, he put it in the sack with the other unclaimable letters, where it belonged."
        ]
    },
    {
        n: 8,
        title: "Low Water",
        paragraphs: [
            "They came for the chart in March, and in April the first eleven houses came down — quietly, out of season, with a machine that sounded like an animal being polite.",
            "\"Sign here,\" Aisling said, holding out the Friday form for the last time.",
            "\"What am I signing for?\"",
            "\"Everything that's left.\"",
            "He signed. The pen was the one he had left behind on purpose three months ago. She had kept it.",
            "The lamp went out in the spring of that year. No one saw it happen. Everybody knows the date.",
            "In the years after, when people in the Reach told the story of the surveyor, they always reached the same line and stopped: he came to measure the water, and he measured us instead.",
            "\"Will you stay?\" Aisling asked on the last day, standing in the doorway of the empty post office.",
            "He looked at the room. The sacks were gone. The counter was bare. The key was in her hand.",
            "\"Someone has to sign on Fridays,\" he said.",
            "She handed him the key.",
            "At low water you can still walk out to where the street was. The tide answers. You must be there to receive it. And some evenings, if you are the kind of person who is, the sand holds a little of the day's heat and the whole lost street is legible under your feet, running out from the shore in the direction the houses used to keep."
        ]
    }
];
}),
"[project]/src/lib/strategy.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PHASES",
    ()=>PHASES,
    "ROMAN",
    ()=>ROMAN
]);
const PHASES = [
    {
        n: 1,
        roman: "I",
        name: "Premise Engine",
        role: "Logline, hook, cast, setting",
        provider: "gemini-2.0-flash",
        budget: "1 pass · ~900 tok",
        artifact: "premise.json",
        strategy: "The premise is scored before a word of prose exists. A viral novel survives the 12-word thumbnail: one obvious want, one antagonist with a calendar, one setting that photographs. If the logline needs a subordinate clause, it is discarded and re-fired."
    },
    {
        n: 2,
        roman: "II",
        name: "Structural Draft",
        role: "8-chapter spine, scene beats",
        provider: "mistral-small-latest",
        budget: "1 pass · ~6,000 tok",
        artifact: "spine.json",
        strategy: "Chapter one ends on an open question in its final line — the widow's hook. Kindle Unlimited read-through collapses at 6% and 41% of the book; both positions are engineered as turns, never as resolutions."
    },
    {
        n: 3,
        roman: "III",
        name: "Line & Voice",
        role: "Full manuscript, tightened",
        provider: "nemotron-70b-instruct",
        budget: "8 passes · ~48,000 tok",
        artifact: "manuscript.json",
        strategy: "Filter words (felt, saw, seemed, wondered) are cut by a third — interiority is carried by clause rhythm instead. Sentences under five words are rationed: they are the whip-crack that makes a page screenshot-able."
    },
    {
        n: 4,
        roman: "IV",
        name: "Plate Commission",
        role: "Cover + 3 interior plates",
        provider: "flux-1-schnell",
        budget: "4 images · 1024²",
        artifact: "plates/*.jpg",
        strategy: "Plates are seated at 14%, 47% and 86% of the text block so the Look Inside sample always opens and closes on an image. The cover is built for a 100px thumbnail: one light source, one silhouette, no type below 9pt equivalent."
    },
    {
        n: 5,
        roman: "V",
        name: "Ornament & Border",
        role: "Headpieces, drop caps, frames",
        provider: "vector · deterministic",
        budget: "0 tok",
        artifact: "ornaments.svg",
        strategy: "Ornament is the cheapest possible signal of a real book. Border pages appear on the title, the epigraph and both plates — the pages a reader photographs. Nothing decorative is allowed inside the reading measure."
    },
    {
        n: 6,
        roman: "VI",
        name: "Set & Proof",
        role: "6×9in interior, widowed",
        provider: "react-pdf · 6×9in",
        budget: "0 tok",
        artifact: "interior.pdf",
        strategy: "Formatting complaints are the single largest source of one-star reviews on KDP. Orphans and widows are controlled, leading runs 1.45×, and the gutter margin is set for a 100+ page cased binding."
    },
    {
        n: 7,
        roman: "VII",
        name: "Imprint Sheet",
        role: "Keywords, categories, blurb",
        provider: "gemini-2.0-flash",
        budget: "1 pass · ~700 tok",
        artifact: "kdp-sheet.txt",
        strategy: "Seven keyword phrases of fifty characters each, stacked so the book competes where the bestseller it resembles is already selling. Three categories, ranked by median BSR. The description is under 400 words and its first line is written to be the only line most people read."
    }
];
const ROMAN = [
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII"
];
}),
"[project]/src/lib/trends.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Virality instruments — curated shelf signals (hand-maintained, never fake
 * telemetry) plus objective scorers for the two things that actually decide
 * a click: the title at 100 pixels and the first line of the description.
 */ __turbopack_context__.s([
    "TRENDING",
    ()=>TRENDING,
    "localHooks",
    ()=>localHooks,
    "localTitles",
    ()=>localTitles,
    "postingSlot",
    ()=>postingSlot,
    "scoreHook",
    ()=>scoreHook,
    "scoreTitle",
    ()=>scoreTitle,
    "shelfTrends",
    ()=>shelfTrends
]);
const TRENDING = [
    {
        id: "morally-grey",
        name: "Morally grey love interest",
        why: "The single most screenshot-quoted archetype on BookTok — one line of dialogue sells the whole book.",
        platform: "BookTok",
        strength: 5,
        shelves: [
            "romantasy",
            "darkrom",
            "paranormal"
        ]
    },
    {
        id: "he-falls-first",
        name: "He falls first",
        why: "Short-form video hook that needs no context; the imbalance writes its own ad copy.",
        platform: "BookTok",
        strength: 5,
        shelves: [
            "romantasy",
            "darkrom",
            "revenge"
        ]
    },
    {
        id: "only-one-bed",
        name: "Forced proximity",
        why: "Trope-first searching is how romance readers shop — the phrase belongs in the keywords, not just the prose.",
        platform: "Kindle charts",
        strength: 4,
        shelves: [
            "romantasy",
            "darkrom",
            "paranormal"
        ]
    },
    {
        id: "unreliable",
        name: "Unreliable narrator",
        why: "Domestic thrillers convert on the question, not the plot: 'what is she not telling us'.",
        platform: "Kindle charts",
        strength: 4,
        shelves: [
            "thriller",
            "revenge"
        ]
    },
    {
        id: "quiet-cozy",
        name: "Cosy comfort, low stakes",
        why: "Readers buy these monthly as a habit rather than once as an event — series loyalty is highest here.",
        platform: "Readers' shelves",
        strength: 4,
        shelves: [
            "cozy"
        ]
    },
    {
        id: "numbers-up",
        name: "Progression & stat blocks",
        why: "LitRPG readers read 100 pages a day and want the next volume inside a fortnight; cadence beats everything.",
        platform: "Kindle charts",
        strength: 5,
        shelves: [
            "litrpg"
        ]
    },
    {
        id: "chosen-again",
        name: "Second chance / rebuild",
        why: "The revenge arc performs across two shelves at once — women's fiction and drama readers overlap.",
        platform: "Bookstagram",
        strength: 4,
        shelves: [
            "revenge"
        ]
    },
    {
        id: "big-idea",
        name: "One enormous idea",
        why: "Science fiction travels on a premise people repeat out loud; the logline is the marketing.",
        platform: "BookTok",
        strength: 3,
        shelves: [
            "scifi"
        ]
    },
    {
        id: "series-readthrough",
        name: "Series with a free first book",
        why: "The strongest structural lever on the platform: book one cheap, everything after it paid.",
        platform: "Kindle charts",
        strength: 5,
        shelves: [
            "romantasy",
            "darkrom",
            "cozy",
            "litrpg",
            "paranormal",
            "thriller",
            "revenge",
            "scifi"
        ]
    },
    {
        id: "cliffhanger-part",
        name: "Part-ending turn",
        why: "Serial readers convert at part boundaries; every part should end unresolved.",
        platform: "Readers' shelves",
        strength: 4,
        shelves: [
            "romantasy",
            "litrpg",
            "paranormal",
            "scifi"
        ]
    },
    {
        id: "comfort-reread",
        name: "Reread comfort",
        why: "Books that get reread get recommended; quotable lines are what get screenshotted.",
        platform: "Bookstagram",
        strength: 3,
        shelves: [
            "cozy",
            "romantasy",
            "revenge"
        ]
    },
    {
        id: "short-chapters",
        name: "Short, hard-cut chapters",
        why: "Phone reading favours chapters that end in under four minutes with the bottom line left hanging.",
        platform: "Readers' shelves",
        strength: 4,
        shelves: [
            "thriller",
            "darkrom",
            "revenge",
            "litrpg",
            "cozy",
            "scifi"
        ]
    }
];
function shelfTrends(cat) {
    return TRENDING.filter((t)=>t.shelves.includes(cat.id)).sort((a, b)=>b.strength - a.strength);
}
function words(s) {
    return s.split(/\s+/).filter(Boolean);
}
const CLICHE = [
    "at the end of the day",
    "a story of",
    "journey of self",
    "nothing is what it seems",
    "everything changes",
    "little did she know",
    "will change everything",
    "one last chance"
];
const STAKES = /\b(dies?|death|never|forever|secret|must|before|until|unless|except|burn|blood|lose|lost|stolen|forbidden|last)\b/i;
const CURIOSITY = /\b(but|until|unless|except|before|except|nobody|no one|not once|refused|until)\b/i;
function scoreHook(text, cat) {
    const t = text.trim();
    const signals = [];
    signals.push({
        label: "Length",
        ok: t.length >= 40 && t.length <= 150,
        note: t.length > 150 ? `${t.length} chars — too long for an ad unit or a search snippet.` : `${t.length} chars — fits the snippet and the ad.`
    });
    const tropeHits = cat.tropes.filter((x)=>t.toLowerCase().includes(x.split(" ")[0].toLowerCase())).length;
    signals.push({
        label: "Trope match",
        ok: tropeHits >= 1,
        note: tropeHits ? `Names a trope the shelf searches for.` : `Names none of this shelf's tropes (${cat.tropes.slice(0, 3).join(", ")}).`
    });
    signals.push({
        label: "Stakes",
        ok: STAKES.test(t),
        note: STAKES.test(t) ? "Carries a visible cost." : "No cost stated — a reader cannot feel the risk."
    });
    signals.push({
        label: "Curiosity gap",
        ok: CURIOSITY.test(t) || t.includes("?"),
        note: CURIOSITY.test(t) || t.includes("?") ? "Leaves something open, which is what makes the click happen." : "Fully closed — nothing to discover by opening the book."
    });
    const cine = /\d|—|—/.test(t) || /\b[A-Z][a-z]{3,}\b/.test(t);
    signals.push({
        label: "Specificity",
        ok: cine,
        note: cine ? "Concrete detail: a number, a name, a place." : "Abstract — 'a woman, a town, a secret' reads as every other book."
    });
    signals.push({
        label: "Stock phrases",
        ok: !CLICHE.some((c)=>t.toLowerCase().includes(c)),
        note: CLICHE.some((c)=>t.toLowerCase().includes(c)) ? "Contains a phrase readers skip on sight." : "No stock phrasing."
    });
    const score = signals.filter((s)=>s.ok).length;
    const max = signals.length;
    const band = score === max ? "viral" : score >= max - 2 ? "good" : "weak";
    return {
        score,
        max,
        band,
        signals
    };
}
function scoreTitle(title) {
    const t = title.trim();
    const signals = [];
    const w = words(t).length;
    signals.push({
        label: "Thumbnail length",
        ok: t.length <= 34,
        note: t.length > 34 ? `${t.length} chars — Amazon truncates the jacket title around this point.` : `${t.length} chars — sets whole at 100 px.`
    });
    signals.push({
        label: "Word count",
        ok: w >= 2 && w <= 6,
        note: `${w} words — three to five reads as a novel, one reads as a word.`
    });
    signals.push({
        label: "Type rhythm",
        ok: /[A-Z]/.test(t) && !/^[A-Z\s]+$/.test(t),
        note: /^[A-Z\s]+$/.test(t) ? "All-caps runs together when scaled down." : "Mixed case holds its shape when small."
    });
    signals.push({
        label: "Stock phrasing",
        ok: !CLICHE.some((c)=>t.toLowerCase().includes(c)) && !/^(the (story|book|diary|secret) of)/i.test(t),
        note: CLICHE.some((c)=>t.toLowerCase().includes(c)) || /^(the (story|book|diary|secret) of)/i.test(t) ? "Starts the way generic books start." : "Distinctive opening."
    });
    const score = signals.filter((s)=>s.ok).length;
    const max = signals.length;
    return {
        score,
        max,
        band: score === max ? "viral" : score >= max - 1 ? "good" : "weak",
        signals
    };
}
function localTitles(novel) {
    const base = novel.title.trim();
    const short = base.replace(/^(The|A|An)\s+/i, "").trim();
    const variants = [
        base,
        base.length > 34 ? short : base,
        `${short}${novel.subtitle ? ` — ${novel.subtitle}` : ""}`.trim()
    ];
    const seen = new Set();
    return variants.filter((v)=>v && !seen.has(v) && seen.add(v)).map((text)=>({
            text,
            score: scoreTitle(text).score
        })).sort((a, b)=>b.score - a.score);
}
function localHooks(novel, cat) {
    const first = novel.logline.split(/(?<=[.!?])\s/)[0]?.trim() || novel.logline;
    const variants = [
        first.endsWith(".") ? `${first.slice(0, -1)}.` : first,
        `${first} ${cat.comps[0] ? `For readers of ${cat.comps[0]}.` : ""}`.trim(),
        novel.logline
    ];
    const seen = new Set();
    return variants.filter((v)=>v && !seen.has(v) && seen.add(v)).map((text)=>({
            text,
            score: scoreHook(text, cat).score
        })).sort((a, b)=>b.score - a.score);
}
function postingSlot(base = Date.now()) {
    const day = new Date(base).getDay(); // 0 Sun
    const pick = (d)=>[
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ][d];
    const best = day <= 1 ? "Thursday" : day <= 3 ? "Thursday" : "Sunday";
    const why = best === "Thursday" ? "Thursday evening ET: weekend reading starts on the Kindle screen by Friday, which is when new-release lists move." : "Sunday evening ET: the strongest single download day for serial readers starting a new book.";
    return {
        best,
        today: pick(day),
        why
    };
}
}),
];

//# sourceMappingURL=src_0os08pyrwsu64._.js.map