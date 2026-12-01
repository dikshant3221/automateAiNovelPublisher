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
"[project]/src/components/landing.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Landing
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/seal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$checkout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/checkout.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$assistant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/assistant.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$strategy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/strategy.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$plans$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/plans.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$manuscript$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/manuscript.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$specimen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/specimen.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
function Reveal({ children, delay = 0, className = "" }) {
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    if (reduce) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/landing.tsx",
        lineNumber: 32,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
        className: className,
        initial: {
            opacity: 0,
            y: 12,
            scale: 0.995
        },
        whileInView: {
            opacity: 1,
            y: 0,
            scale: 1
        },
        viewport: {
            once: true,
            margin: "-60px"
        },
        transition: {
            duration: 0.55,
            delay,
            ease: [
                0.16,
                0.84,
                0.3,
                1
            ]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/landing.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
function Eyebrow({ n, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "label text-verm",
                children: n
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hairline w-10 text-ink"
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "label text-greige-dk",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
function SlateBoard({ novels, quota }) {
    const [slate, setSlate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [msg, setMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const refresh = ()=>fetch("/api/slate", {
            cache: "no-store"
        }).then((r)=>r.ok ? r.json() : null).then((d)=>d && setSlate(d)).catch(()=>{});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    async function post(action) {
        setBusy(action);
        setMsg("");
        try {
            const res = await fetch("/api/slate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action
                })
            });
            const data = await res.json();
            if (!res.ok) {
                setMsg(data?.message ?? "The press refused.");
                return;
            }
            setMsg(action === "advance" ? `${data.advanced?.length ?? 0} serials advanced · ${data.skipped ?? 0} skipped` : `${data.created ?? 0} new imprints charged to today's window`);
            await refresh();
        } finally{
            setBusy("");
        }
    }
    const rows = slate?.rows ?? [];
    const cats = slate?.categories ?? [];
    const running = rows.some((r)=>[
            "queued",
            "drafting",
            "setting",
            "proofing"
        ].includes(r.status));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "slate",
        className: "border-b border-ink/20 bg-paper",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-end justify-between gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                                    n: "I",
                                    children: "Today's slate"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-5 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96]",
                                    children: [
                                        "Five shelves. Five ages. Five novels.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 112,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "italic",
                                            children: "Every single day."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 113,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>post("create"),
                                    disabled: busy !== "",
                                    className: "bg-ink px-6 py-3 label text-paper transition-colors hover:bg-verm disabled:opacity-40",
                                    children: busy === "create" ? "Charging the press…" : "Run the day's slate"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>post("advance"),
                                    disabled: busy !== "",
                                    className: "border border-ink/40 px-6 py-3 label transition-colors hover:border-verm hover:text-verm disabled:opacity-40",
                                    children: busy === "advance" ? "Advancing…" : "Advance every serial"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/api/slate/bundle",
                                    className: "border border-ink/40 px-6 py-3 label transition-colors hover:border-verm hover:text-verm",
                                    children: "↓ Day bundle (.zip)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this),
                                quota.remaining < 4 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$checkout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CheckoutButton"], {
                                    plan: "press",
                                    onDone: ()=>window.location.reload(),
                                    className: "bg-verm px-6 py-3 label text-paper transition-colors hover:bg-ink",
                                    children: "Unlock all five →"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 140,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this),
                msg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-5 border-l-2 border-verm pl-3 font-mono text-[12px] text-verm-dk",
                    children: msg
                }, void 0, false, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 151,
                    columnNumber: 16
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
                    children: cats.length === 0 ? [
                        0,
                        1,
                        2,
                        3,
                        4
                    ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[280px] border border-ink/20 bg-paper-2/50"
                        }, i, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 156,
                            columnNumber: 17
                        }, this)) : cats.map((cat, i)=>{
                        const row = rows.find((r)=>r.slot === i + 1);
                        const state = row?.status ?? "idle";
                        const ready = state === "ready";
                        const isRunning = [
                            "queued",
                            "drafting",
                            "setting",
                            "proofing"
                        ].includes(state);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            delay: i * 0.06,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "group flex h-full flex-col border border-ink/25 bg-paper-2/50 p-5 transition-colors hover:border-verm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-baseline justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[11px] tabular-nums text-verm",
                                                children: [
                                                    "SLOT ",
                                                    String(i + 1).padStart(2, "0")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 167,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `label ${ready ? "text-verm" : isRunning ? "text-ink" : "text-greige-dk"}`,
                                                children: ready ? "ready" : isRunning ? "running" : "idle"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 168,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 166,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "mt-3 font-display text-[26px] leading-[1.02]",
                                        children: cat.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 173,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 flex-1 text-[13px] leading-[1.55] text-greige-dk",
                                        children: cat.why
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 174,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 flex flex-wrap gap-1.5",
                                        children: cat.tropes.slice(0, 3).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "border border-ink/25 px-2 py-0.5 font-mono text-[10px] text-ink/70",
                                                children: t
                                            }, t, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 178,
                                                columnNumber: 27
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 176,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                        className: "mt-4 space-y-1.5 border-t border-ink/20 pt-3 font-mono text-[11px] tabular-nums text-greige-dk",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "target"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 186,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: "text-ink",
                                                        children: [
                                                            cat.targetWords.toLocaleString("en-US"),
                                                            " w"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 185,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "30-night read"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: "text-ink",
                                                        children: [
                                                            Math.round(cat.targetWords / cat.parts).toLocaleString("en-US"),
                                                            " w · ",
                                                            cat.minutesPerDay,
                                                            " min"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 191,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 189,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "price"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 196,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: "text-ink",
                                                        children: cat.price
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 197,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 195,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 184,
                                        columnNumber: 23
                                    }, this),
                                    row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `/studio?id=${row.id}`,
                                        className: "mt-4 block border border-ink/35 py-2.5 text-center label transition-colors hover:border-verm hover:text-verm",
                                        children: [
                                            "Open imprint ",
                                            ready ? "→" : "…"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 202,
                                        columnNumber: 25
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-4 block border border-dashed border-ink/30 py-2.5 text-center label text-greige-dk",
                                        children: "not charged yet"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 209,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 165,
                                columnNumber: 21
                            }, this)
                        }, cat.id, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 164,
                            columnNumber: 19
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 153,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-6 max-w-[86ch] text-[14px] leading-relaxed text-greige-dk",
                    children: [
                        "The slate rotates across eight shelves by day-of-year, so no two days publish the same five — and every day covers all five age ranges, 8–12 through 55+. Each book is planned as a",
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            className: "text-ink",
                            children: "30-part serial"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 222,
                            columnNumber: 11
                        }, this),
                        ": the press sets one part a night, and a book completes cover-to-cover in thirty days — the length a reader actually finishes.",
                        " ",
                        quota.plan.id === "proof" ? `You are on ${quota.plan.name}: ${quota.allowed} imprint every seven days. The Press opens all five slots a day.` : `${quota.plan.name} charges ${quota.plan.perDay} imprints a day.`,
                        " ",
                        running ? "Slots are charging now." : ""
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 219,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/landing.tsx",
            lineNumber: 106,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/landing.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
function Landing({ novels, quota, provider, lastRunAt, dbError }) {
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const latest = novels[0] ?? null;
    const chapter = latest?.chapters?.[0] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$specimen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPECIMEN_CHAPTERS"][0];
    const proofPara = chapter.paragraphs.slice(0, 3);
    const stamp = new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
    const copy = (label, value)=>{
        navigator.clipboard?.writeText(value).then(()=>{
            setCopied(label);
            setTimeout(()=>setCopied(null), 1600);
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-30 border-b border-ink/20 bg-paper/93 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex h-14 max-w-[1260px] items-center gap-7 px-5 md:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/",
                            className: "flex shrink-0 items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                                    className: "h-6 w-6 text-verm"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 260,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-display text-[20px] leading-none tracking-tight",
                                    children: "Imprint"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 261,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 259,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "hidden items-center gap-7 md:flex",
                            children: [
                                [
                                    "#slate",
                                    "Slate"
                                ],
                                [
                                    "#press",
                                    "The press"
                                ],
                                [
                                    "#proof",
                                    "Proof"
                                ],
                                [
                                    "#ledger",
                                    "Ledger"
                                ],
                                [
                                    "#instruments",
                                    "Instruments"
                                ],
                                [
                                    "/setup",
                                    "Setup"
                                ]
                            ].map(([href, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: href,
                                    className: "label text-greige-dk transition-colors hover:text-verm",
                                    children: label
                                }, href, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 272,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 263,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-auto flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden font-mono text-[10px] uppercase tracking-[0.18em] tabular-nums text-greige-dk sm:block",
                                    children: [
                                        quota.used,
                                        "/",
                                        quota.allowed,
                                        " · renews ",
                                        quota.renewsInHrs,
                                        "h"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 278,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/studio",
                                    className: "bg-ink px-4 py-2 label text-paper transition-colors hover:bg-verm",
                                    children: "Open studio"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 281,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 277,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 258,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            dbError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-verm-dk bg-verm text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-[1260px] flex-wrap items-baseline gap-x-5 gap-y-1 px-5 py-3 md:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "label shrink-0",
                            children: "Postgres"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 294,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[12.5px] leading-relaxed",
                            children: dbError
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 295,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 293,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 292,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "grain relative overflow-hidden border-b border-ink/20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto grid max-w-[1260px] grid-cols-1 gap-10 px-5 pb-16 pt-12 md:grid-cols-12 md:gap-8 md:px-8 md:pb-24 md:pt-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-7",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-verm",
                                            children: "Daily imprint"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 305,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-px w-8 bg-ink/40"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 306,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: [
                                                "No. ",
                                                latest ? latest.dayNo : "—",
                                                " · ",
                                                stamp
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 307,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 304,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-7 font-display text-[clamp(3rem,8.6vw,7.2rem)] leading-[0.85] tracking-[-0.025em]",
                                    children: [
                                        "A novel a day,",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 314,
                                            columnNumber: 15
                                        }, this),
                                        "set like a",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "italic font-[600] text-verm-dk",
                                            children: "first edition"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 316,
                                            columnNumber: 15
                                        }, this),
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 312,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 grid max-w-[62ch] gap-5 text-[16.5px] leading-[1.62] text-ink/80 md:grid-cols-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Seven phases run inside twenty-four hours: the premise is fired and scored, a spine is bent, the line is cut, the plates are engraved, the ornament is drawn, the measure is set at 6 × 9 inches, and an imprint sheet comes out with the seven keywords, three categories and the blurb — ready to paste into KDP."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 320,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-ink/65",
                                            children: "Free models do the writing (Gemini, Mistral, NVIDIA NIM — routed server-side, never in the browser). A press-room typesetter does the rest: real pagination, real folios, black-only interior so KDP doesn't bill it as colour."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 325,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 319,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-9 flex flex-wrap items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "/studio",
                                            className: "bg-ink px-7 py-3.5 label text-paper transition-colors hover:bg-verm",
                                            children: "Run today's imprint →"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 332,
                                            columnNumber: 15
                                        }, this),
                                        latest ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: `/api/pdf/${latest.id}?part=full`,
                                            className: "border border-ink/40 px-7 py-3.5 label transition-colors hover:border-verm hover:text-verm",
                                            children: [
                                                "Download last proof · ",
                                                latest.pages,
                                                " pp"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-greige-dk",
                                            children: "no card required"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 343,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 331,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 303,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-5",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border border-ink/35 bg-paper-2/70",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between border-b border-ink/25 px-4 py-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "label",
                                                        children: "Press docket"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 352,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `label ${latest?.status === "ready" ? "text-verm" : "text-greige-dk"}`,
                                                        children: latest?.status ?? "idle"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 353,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 351,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                className: "divide-y divide-ink/12",
                                                children: [
                                                    [
                                                        "Imprint",
                                                        latest ? `No. ${latest.dayNo}` : "—"
                                                    ],
                                                    [
                                                        "Engine",
                                                        provider.configured ? provider.text.model : "bundled specimen"
                                                    ],
                                                    [
                                                        "Words",
                                                        latest ? latest.words.toLocaleString("en-US") : "—"
                                                    ],
                                                    [
                                                        "Pages",
                                                        latest ? `${latest.pages} @ 6×9in` : "—"
                                                    ],
                                                    [
                                                        "Plan",
                                                        `${quota.plan.name} · ${quota.plan.perDay}`
                                                    ],
                                                    [
                                                        "Last set",
                                                        lastRunAt ? new Date(lastRunAt).toLocaleString("en-GB", {
                                                            timeZone: "UTC"
                                                        }) : "—"
                                                    ]
                                                ].map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-baseline justify-between px-4 py-2.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                className: "label text-greige-dk",
                                                                children: k
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 367,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                className: "font-mono text-[12.5px] tabular-nums",
                                                                children: v
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 368,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, k, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 366,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 357,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 350,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -bottom-10 -right-2 hidden w-[152px] rotate-[-2.4deg] shadow-[0_24px_44px_-18px_rgba(18,17,15,0.55)] sm:block md:-right-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative aspect-[2/3] overflow-hidden border border-ink/25 bg-ink",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: "images/cover.jpg",
                                                        alt: "Jacket artwork",
                                                        className: "absolute inset-0 h-full w-full object-cover"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 377,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-black/70 to-transparent"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative px-3 pt-4 text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "label block text-[7px] text-white/70",
                                                                children: "Imprint"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 380,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-2 font-display text-[15px] leading-[1.1] text-white",
                                                                children: latest?.title ?? "The Cartographer of Small Hours"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 381,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mt-2 block h-px w-6 bg-verm"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 382,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-2 label text-[6.5px] text-white/80",
                                                                children: (latest?.author ?? "R. L. Marchetti").toUpperCase()
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 383,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 379,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "absolute inset-x-0 bottom-0 h-1.5 bg-verm"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 385,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 376,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 label text-[7.5px] text-greige-dk",
                                                children: "Jacket · 2:3 · thumbnail-safe"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 387,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 375,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 349,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 348,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 302,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 301,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-ink/20 bg-paper-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-[1260px] flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 md:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "label text-greige-dk",
                            children: "Routing"
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 397,
                            columnNumber: 11
                        }, this),
                        provider.configured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[12px]",
                                    children: [
                                        "text · ",
                                        provider.text.label,
                                        " / ",
                                        provider.text.model
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 400,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[12px] text-greige-dk",
                                    children: [
                                        "image · ",
                                        provider.image ? `${provider.image.label} / ${provider.image.model}` : "bundled engravings"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 401,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-auto label text-verm",
                                    children: "live keys"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 404,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 399,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[12px]",
                                    children: "no key configured — running the bundled specimen manuscript (a full 8-chapter novel, typeset for real)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 408,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-auto font-mono text-[11px] text-greige-dk",
                                    children: provider.envNames.slice(0, 3).join(" · ")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 411,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 407,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 396,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 395,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SlateBoard, {
                novels: novels,
                quota: quota
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 417,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$assistant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Assistant"], {}, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 418,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "press",
                className: "relative overflow-hidden bg-ink text-paper",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "images/press.jpg",
                        alt: "",
                        "aria-hidden": true,
                        className: "absolute inset-0 h-full w-full object-cover opacity-25"
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 422,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-ink via-ink/94 to-ink/72"
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 423,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grain grain-light relative mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label text-verm-lt",
                                                children: "II"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 427,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-px w-10 bg-paper/40"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 428,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label text-paper/50",
                                                children: "The press · seven phases"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 429,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 426,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-6 grid gap-6 md:grid-cols-12",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "font-display text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.95] md:col-span-6",
                                                children: [
                                                    "Every phase carries",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 433,
                                                        columnNumber: 36
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "italic text-verm-lt",
                                                        children: "the reason it exists."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 434,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 432,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[15.5px] leading-[1.65] text-paper/70 md:col-span-6 md:pt-3",
                                                children: "A model call is not a phase — a decision is. Each of the seven stamps a strategy into the ledger: what the hook has to survive, where read-through collapses, why the interior has to be struck black-only. You can read all seven before you spend a credit."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 436,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 431,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 425,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-14",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$strategy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PHASES"].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                            delay: i * 0.045,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                                className: "border-t border-paper/18 py-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "grid grid-cols-[34px_1fr] gap-x-5 gap-y-3 md:grid-cols-[56px_1fr_210px_150px] md:items-baseline",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-display text-[26px] leading-none text-verm-lt",
                                                                children: p.roman
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 448,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "font-sans text-[16px] font-semibold tracking-[-0.01em]",
                                                                        children: p.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing.tsx",
                                                                        lineNumber: 450,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "mt-1 label text-paper/45",
                                                                        children: p.role
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/landing.tsx",
                                                                        lineNumber: 451,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 449,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "col-start-2 md:col-start-3",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "inline-block border border-paper/30 px-2 py-1 font-mono text-[10.5px] tracking-[0.1em] text-paper/80",
                                                                    children: p.provider
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing.tsx",
                                                                    lineNumber: 454,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 453,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "col-start-2 font-mono text-[10.5px] tracking-[0.1em] text-paper/45 md:col-start-4 md:text-right",
                                                                children: p.budget
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 458,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 447,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-4 max-w-[86ch] pl-[34px] font-display text-[15.5px] italic leading-[1.6] text-paper/72 md:pl-[56px]",
                                                        children: p.strategy
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 462,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2.5 pl-[34px] font-mono text-[10.5px] tracking-[0.14em] text-verm-lt/85 md:pl-[56px]",
                                                        children: [
                                                            "↳ ",
                                                            p.artifact
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 465,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 446,
                                                columnNumber: 17
                                            }, this)
                                        }, p.n, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 445,
                                            columnNumber: 15
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-paper/18"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 469,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 443,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 424,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 421,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "proof",
                className: "mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                                n: "III",
                                children: "The proof"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 477,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 grid gap-6 md:grid-cols-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96] md:col-span-6",
                                        children: [
                                            "Two pages, set in",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 481,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "italic",
                                                children: "real type."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 482,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 479,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15.5px] leading-[1.65] text-ink/70 md:col-span-6 md:pt-3",
                                        children: "Not a screenshot of a text file. Chapters are measured by hand — forty-eight characters to the line, 11.5/17.25 leading, thirteen point first-line indent — then paginated so a folio can never land on the wrong page. Below: the three interior plates at 14%, 47% and 86% of the text block, so the Look Inside sample always opens and closes on an image."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 484,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 478,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 476,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        delay: 0.08,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto mt-12 max-w-[920px] shadow-[0_40px_70px_-40px_rgba(18,17,15,0.6)]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative flex aspect-[2/3] w-full items-center justify-center border border-ink/15 bg-white px-8 sm:w-1/2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pointer-events-none absolute inset-4 border border-ink/70"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 497,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pointer-events-none absolute inset-[19px] border border-ink/30"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 498,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-4 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mx-auto block h-px w-7 bg-ink"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 500,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-6 font-display text-[17px] italic leading-[1.7]",
                                                        children: latest?.logline ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$specimen$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SPECIMEN_CHAPTERS"][0].paragraphs[0]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 501,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mx-auto mt-6 block h-px w-7 bg-ink"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 502,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 499,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 496,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative aspect-[2/3] w-full border border-ink/15 border-t-0 bg-white px-9 py-10 sm:w-1/2 sm:border-l-0 sm:border-t",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "label text-[7.5px] text-greige-dk",
                                                        children: "Chapter"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 508,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 font-display text-[26px] leading-none",
                                                        children: [
                                                            "I",
                                                            "II",
                                                            "III",
                                                            "IV",
                                                            "V",
                                                            "VI",
                                                            "VII",
                                                            "VIII"
                                                        ][chapter.n - 1]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 509,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mx-auto mt-4 block h-px w-9 bg-ink"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 510,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-3 font-display text-[15px] font-semibold",
                                                        children: chapter.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 511,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 507,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-6 space-y-3 text-justify font-[Times_New_Roman,serif] text-[11.5px] leading-[1.55] text-ink/90",
                                                children: proofPara.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: i > 0 ? "indent-[13px]" : "",
                                                        children: i === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-display text-[15px] font-semibold",
                                                                    children: p.slice(0, 4).toUpperCase()
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/landing.tsx",
                                                                    lineNumber: 518,
                                                                    columnNumber: 27
                                                                }, this),
                                                                p.slice(4)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 517,
                                                            columnNumber: 25
                                                        }, this) : p
                                                    }, i, false, {
                                                        fileName: "[project]/src/components/landing.tsx",
                                                        lineNumber: 515,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 513,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute inset-x-0 bottom-6 text-center font-mono text-[9px] text-greige-dk",
                                                children: "1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 527,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 506,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 494,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 493,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 492,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-16 grid gap-6 sm:grid-cols-3",
                        children: [
                            [
                                "images/plate-intro.jpg",
                                "Plate I",
                                "Frontispiece · 14% depth"
                            ],
                            [
                                "images/plate-mid.jpg",
                                "Plate II",
                                "The turn · 47% depth"
                            ],
                            [
                                "images/plate-outro.jpg",
                                "Plate III",
                                "Closing · 86% depth"
                            ]
                        ].map(([src, name, note], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 0.07,
                                className: i === 1 ? "sm:-translate-y-6" : "",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                    className: "border border-ink/20 bg-white p-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative aspect-[2/3] overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: src,
                                                    alt: name,
                                                    className: "h-full w-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 543,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "pointer-events-none absolute inset-2 border border-ink/25"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 544,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 542,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                            className: "mt-3 flex items-baseline justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label",
                                                    children: name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 547,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] text-greige-dk",
                                                    children: note
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 548,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 546,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 541,
                                    columnNumber: 15
                                }, this)
                            }, name, false, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 540,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 534,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 475,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "ledger",
                className: "border-y border-ink/20 bg-paper-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-end justify-between gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                                                n: "IV",
                                                children: "Production ledger"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 562,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none",
                                                children: "Every day, one more spine."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 563,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 561,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "max-w-[42ch] text-sm leading-relaxed text-greige-dk",
                                        children: "The house record, straight from Postgres. Rows are one calendar day apart — that cadence is the product, not a marketing number."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 567,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 560,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 559,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-10 overflow-x-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "w-full min-w-[820px] border-collapse text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: "border-b border-ink/40",
                                            children: [
                                                "No.",
                                                "Date",
                                                "Title",
                                                "Author",
                                                "Genre",
                                                "Words",
                                                "Pp.",
                                                "Engine",
                                                ""
                                            ].map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: `label pb-2.5 text-greige-dk ${i >= 5 && i <= 6 ? "text-right" : ""}`,
                                                    children: h
                                                }, h + i, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 579,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 577,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 576,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        children: [
                                            novels.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    colSpan: 9,
                                                    className: "py-14 text-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-display text-2xl text-greige-dk",
                                                            children: "The ledger is empty."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 592,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 text-sm text-greige-dk",
                                                            children: "Run an imprint and this table fills itself."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 593,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 591,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 590,
                                                columnNumber: 19
                                            }, this) : null,
                                            novels.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: "ledger-row border-b border-ink/12 align-baseline",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 font-mono text-[12px] tabular-nums text-verm",
                                                            children: String(n.dayNo).padStart(3, "0")
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 599,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 font-mono text-[11.5px] tabular-nums text-greige-dk",
                                                            children: new Date(n.createdAt).toLocaleDateString("en-GB", {
                                                                day: "2-digit",
                                                                month: "short",
                                                                timeZone: "UTC"
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 600,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pr-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: `/studio?id=${n.id}`,
                                                                className: "font-display text-[17px] leading-tight hover:text-verm",
                                                                children: n.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 604,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 603,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pr-4 text-[13px] text-ink/75",
                                                            children: n.author
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 608,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pr-4 text-[13px] text-greige-dk",
                                                            children: n.genre
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 609,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 text-right font-mono text-[12px] tabular-nums",
                                                            children: n.words.toLocaleString("en-US")
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 610,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 text-right font-mono text-[12px] tabular-nums",
                                                            children: n.pages
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 611,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pl-4 font-mono text-[11px] text-greige-dk",
                                                            children: n.provider
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 612,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pl-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: `/studio?id=${n.id}`,
                                                                className: "label text-verm hover:underline",
                                                                children: "open →"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/landing.tsx",
                                                                lineNumber: 614,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 613,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, n.id, true, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 598,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 588,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 575,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 574,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 558,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 557,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "instruments",
                className: "border-t border-ink/20 bg-ink text-paper",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-24",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-end justify-between gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label text-verm-lt",
                                                    children: "VI"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 632,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "h-px w-10 bg-paper/40"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 633,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "label text-paper/50",
                                                    children: "The instrument room"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 634,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 631,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96]",
                                            children: [
                                                "Thirty instruments,",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 638,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "italic text-verm-lt",
                                                    children: "one manuscript."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 639,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 636,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 630,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "max-w-[44ch] text-[15px] leading-relaxed text-paper/70",
                                    children: "Everything below runs on the book you just made — measured, not asserted. Craft, copy, listing compliance and the publish agent, all in the same room."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 642,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 629,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-12 grid gap-x-10 gap-y-0 md:grid-cols-3",
                            children: [
                                [
                                    "Craft",
                                    [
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
                                        "Content advisory rating for the listing"
                                    ]
                                ],
                                [
                                    "Copy & build",
                                    [
                                        "Stutter-word and copy-edit sweep",
                                        "Spacing and quote-integrity checks",
                                        "Run-on and paragraph-mass limits",
                                        "Craft metrics: swing, adverbs, vocabulary",
                                        "6×9in typesetting, 11.5/17.25, black-only",
                                        "Hand pagination so a folio can never drift",
                                        "Vector ornament: frames, fleurons, headpieces",
                                        "Frontispiece, mid and closing plates",
                                        "Print-ready interior + 2:3 cover PDF",
                                        "Thumbnail test at Amazon's 100px"
                                    ]
                                ],
                                [
                                    "Publish & business",
                                    [
                                        "Automatic KDP publish agent with job queue",
                                        "Day bundle: five books, one zip",
                                        "7-keyword validator (50 chars, no brands)",
                                        "3 browse-category path validator",
                                        "Description HTML sanitiser + word cap",
                                        "Price band against the 70% royalty grid",
                                        "Poster generator (1200×1800 SVG)",
                                        "Marketing kit: hooks, captions, A+, email",
                                        "Shelf intelligence across 8 rotating niches",
                                        "Quota, billing windows and plan gating"
                                    ]
                                ]
                            ].map(([title, items])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-t border-paper/25 pt-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "label text-verm-lt",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 689,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                            className: "mt-4 space-y-2.5",
                                            children: items.map((it, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex gap-3 text-[13.5px] leading-snug text-paper/75",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-mono text-[10px] text-paper/35 tabular-nums",
                                                            children: String(i + 1).padStart(2, "0")
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 693,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: it
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 694,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, it, true, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 692,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 690,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, title, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 688,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 648,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 628,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 627,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "plates",
                className: "mx-auto max-w-[1260px] px-5 py-20 md:px-8 md:py-28",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Eyebrow, {
                                n: "V",
                                children: "Plates & terms"
                            }, void 0, false, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 707,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 grid gap-6 md:grid-cols-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.96] md:col-span-7",
                                        children: [
                                            "Pay for the cadence,",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 711,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "italic",
                                                children: "not for the tokens."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/landing.tsx",
                                                lineNumber: 712,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 709,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15.5px] leading-[1.65] text-ink/70 md:col-span-5 md:pt-3",
                                        children: "Models are free-tier and routed from the server. What you are buying is the press itself: the seven phases, the typesetter, the KDP sheet and one finished book every twenty-four hours."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/landing.tsx",
                                        lineNumber: 714,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 708,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 706,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 grid gap-5 md:grid-cols-3",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$plans$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PLAN_ORDER"].map((id, i)=>{
                            const p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$plans$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PLANS"][id];
                            const active = quota.plan.id === p.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                                delay: i * 0.07,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `relative flex h-full flex-col border p-6 ${p.featured ? "border-ink bg-ink text-paper" : "border-ink/30 bg-paper-2/60"}`,
                                    children: [
                                        p.featured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute -top-3 right-5 rotate-[-4deg] border border-verm bg-verm px-3 py-1 label text-paper",
                                            children: "One a day"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 733,
                                            columnNumber: 21
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `label ${p.featured ? "text-paper/55" : "text-greige-dk"}`,
                                            children: p.cadence
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 738,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: `mt-3 font-display text-[34px] leading-none ${p.featured ? "" : ""}`,
                                            children: p.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 739,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 font-mono text-[38px] leading-none tabular-nums",
                                            children: [
                                                "$",
                                                p.price,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `ml-1 font-sans text-[11px] tracking-widest ${p.featured ? "text-paper/50" : "text-greige-dk"}`,
                                                    children: p.price ? "/ MONTH" : ""
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 742,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 740,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: `mt-4 text-[14px] leading-relaxed ${p.featured ? "text-paper/75" : "text-ink/70"}`,
                                            children: p.blurb
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 746,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: `mt-6 flex-1 space-y-2.5 border-t pt-5 text-[13.5px] ${p.featured ? "border-paper/25" : "border-ink/20"}`,
                                            children: p.lines.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `mt-[7px] h-1 w-1 shrink-0 ${p.featured ? "bg-verm-lt" : "bg-verm"}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 751,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: p.featured ? "text-paper/85" : "text-ink/80",
                                                            children: l
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/landing.tsx",
                                                            lineNumber: 752,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, l, true, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 750,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 748,
                                            columnNumber: 19
                                        }, this),
                                        active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "/studio",
                                            className: `mt-6 block border px-5 py-3 text-center label ${p.featured ? "border-paper/40 text-paper" : "border-ink/40"}`,
                                            children: "Current plan"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 758,
                                            columnNumber: 21
                                        }, this) : p.price === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "/studio",
                                            className: "mt-6 block border border-ink/40 px-5 py-3 text-center label hover:border-verm hover:text-verm",
                                            children: "Start on Proof"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 762,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$checkout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CheckoutButton"], {
                                            plan: p.id,
                                            onDone: ()=>window.location.reload(),
                                            className: `mt-6 block w-full px-5 py-3 text-center label transition-colors ${p.featured ? "bg-verm text-paper hover:bg-paper hover:text-ink" : "bg-ink text-paper hover:bg-verm"}`,
                                            children: [
                                                "Take ",
                                                p.name
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 766,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 727,
                                    columnNumber: 17
                                }, this)
                            }, p.id, false, {
                                fileName: "[project]/src/components/landing.tsx",
                                lineNumber: 726,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 721,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Reveal, {
                        delay: 0.1,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-10 border border-ink/25 bg-paper-2/60 p-6 md:flex md:items-start md:gap-10",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "label shrink-0 text-verm",
                                    children: "Publishing, honestly"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 784,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 grid gap-4 text-[14px] leading-relaxed text-ink/75 md:mt-0 md:grid-cols-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "Amazon exposes ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "no public KDP upload API"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 787,
                                                    columnNumber: 32
                                                }, this),
                                                " — no bot can legally publish on your behalf. So the seventh phase produces a hand-off package instead: interior PDF, 2:3 cover, and a sheet with the blurb, seven keywords and three categories, every field one click from your clipboard."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 786,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: [
                                                "Kindle eBooks take EPUB or DOCX, not PDF; the PDF here is the ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: "print interior"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 792,
                                                    columnNumber: 79
                                                }, this),
                                                " for a 6 × 9 paperback, which is exactly what KDP's file checker wants — black-only, no fills, 0.25 in minimum margins."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 791,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 785,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 783,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/landing.tsx",
                        lineNumber: 782,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 705,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "grain bg-ink text-paper",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-[1260px] px-5 py-16 md:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-10 md:grid-cols-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "md:col-span-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$seal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Seal"], {
                                            className: "h-24 w-24 text-paper/85"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 805,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-5 max-w-[34ch] font-display text-[17px] italic leading-relaxed text-paper/70",
                                            children: "“The line is where the town believes it is.”"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 806,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 804,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "md:col-span-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-verm-lt",
                                            children: "Keys"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 812,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-[14px] leading-relaxed text-paper/65",
                                            children: "Set any one of these server-side and the press stops using the specimen manuscript. Nothing is exposed to the browser."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 813,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-4 flex flex-wrap gap-2",
                                            children: provider.envNames.map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>copy(k, k),
                                                    className: "border border-paper/25 px-2.5 py-1.5 font-mono text-[11px] text-paper/80 transition-colors hover:border-verm hover:text-verm-lt",
                                                    children: copied === k ? "copied ✓" : k
                                                }, k, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 818,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 816,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 811,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "md:col-span-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "label text-verm-lt",
                                            children: "Colophon"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 831,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "mt-4 space-y-2 font-mono text-[12px] text-paper/65",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: "type · Bodoni Moda · Archivo · IBM Plex Mono"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 833,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: "interior · Times 11.5/17.25 on 6 × 9 in"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 834,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: "engine · Next.js · Drizzle · PostgreSQL"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 835,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: "models · Gemini · Mistral · NVIDIA NIM"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 836,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "cadence · ",
                                                        quota.plan.perDay,
                                                        " · ",
                                                        quota.plan.name
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/landing.tsx",
                                                    lineNumber: 837,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/landing.tsx",
                                            lineNumber: 832,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 830,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 803,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-14 flex flex-col gap-3 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-paper/45",
                                    children: [
                                        "© ",
                                        new Date().getFullYear(),
                                        " Imprint — the daily novel press"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 843,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "label text-paper/45",
                                    children: [
                                        "No. ",
                                        latest ? latest.dayNo : "—",
                                        " · set & proofed in seven phases"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/landing.tsx",
                                    lineNumber: 844,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/landing.tsx",
                            lineNumber: 842,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/landing.tsx",
                    lineNumber: 802,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/landing.tsx",
                lineNumber: 801,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landing.tsx",
        lineNumber: 255,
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
];

//# sourceMappingURL=src_1wcwand0trqmg._.js.map