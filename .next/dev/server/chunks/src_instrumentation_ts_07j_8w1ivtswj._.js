module.exports = [
"[project]/src/instrumentation.ts [instrumentation] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Runs once, when the Node server boots. This is where the unattended press
 * is armed — nothing starts from a client component, nothing starts twice.
 */ __turbopack_context__.s([
    "register",
    ()=>register
]);
async function register() {
    if ("TURBOPACK compile-time truthy", 1) {
        const { startPressScheduler } = await __turbopack_context__.A("[project]/src/lib/scheduler.ts [instrumentation] (ecmascript, async loader)");
        startPressScheduler();
    }
}
}),
];

//# sourceMappingURL=src_instrumentation_ts_07j_8w1ivtswj._.js.map