/**
 * Runs once, when the Node server boots. This is where the unattended press
 * is armed — nothing starts from a client component, nothing starts twice.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startPressScheduler } = await import("@/lib/scheduler");
    startPressScheduler();
  }
}
