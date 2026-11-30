import { currentQuota } from "@/lib/quota";
import { createSlate, todaySlateRows } from "@/lib/pipeline";

/**
 * The unattended press — armed by AUTO_PRESS=true, writes the day's five
 * complete novels once after PRESS_HOUR. Novels are written in full in one
 * pass; there is no serial-advance step.
 */

const PRESS_HOUR = Number(process.env.PRESS_HOUR ?? 6);
const TICK_MS = 15 * 60 * 1000;

let timer: ReturnType<typeof setInterval> | undefined;
let slateDay = "";

export const pressEnabled = () => process.env.AUTO_PRESS === "true";

export const pressStatus = () => ({
  enabled: pressEnabled(),
  pressHour: PRESS_HOUR,
  lastSlate: slateDay,
  ticking: Boolean(timer),
});

export async function runOnce(reason: string): Promise<{ created: number }> {
  const now = new Date();
  const day = now.toDateString();
  const say = (m: string) => console.log(`[press:${reason}] ${m}`);
  let created = 0;

  try {
    if (now.getHours() >= PRESS_HOUR && slateDay !== day) {
      const rows = await todaySlateRows();
      if (rows.length >= 5) {
        slateDay = day;
        say("five slots already charged today");
      } else {
        const quota = await currentQuota();
        if (quota.remaining > 0) {
          const res = await createSlate(Math.min(quota.remaining, 5 - rows.length));
          created = res.created;
          slateDay = day;
          say(created ? `charged ${created} novels — ${day}` : "nothing new to charge");
        } else {
          slateDay = day;
          say(`quota spent (${quota.plan.name}) — waiting until tomorrow`);
        }
      }
    }
  } catch (err) {
    say(`error: ${err instanceof Error ? err.message : String(err)}`);
  }

  return { created };
}

export function startPressScheduler() {
  if (timer) return;
  if (!pressEnabled()) {
    console.log("[press] idle — set AUTO_PRESS=true to publish five novels a day unattended");
    return;
  }
  void runOnce("boot");
  timer = setInterval(() => void runOnce("tick"), TICK_MS);
  console.log(`[press] armed — five complete novels after ${PRESS_HOUR}:00 each day`);
}
