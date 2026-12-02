export type PlanId = "proof" | "press" | "foundry";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  cadence: string;
  perDay: string;
  /** how many imprints in one rolling window */
  limit: number;
  windowDays: number;
  wordCap: number;
  blurb: string;
  lines: string[];
  featured?: boolean;
};

export const PLANS: Record<PlanId, Plan> = {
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
      "Bundled specimen prose",
    ],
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
      "50k-word full novel engine · 20 chapters",
      "Gemini / NVIDIA / OpenRouter / Agnes / BazaarLink routing",
      "Model-generated cover + 3 interior plates",
      "Poster, marketing kit, KDP sheet per book",
      "Day bundle: all four books, one download",
    ],
    featured: true,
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
      "Priority queue · 120,000-word manuscripts",
    ],
  },
};

export const PLAN_ORDER: PlanId[] = ["proof", "press", "foundry"];

/**
 * FREE_MODE=true — the whole app unlocked with no payment, for the operator
 * or for every visitor. Same limits as The Press, nothing to buy.
 */
export const FREE_PLAN: Plan = {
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
    "no card, no checkout, no limits",
  ],
};

export function planOf(plan?: string | null): Plan {
  return PLANS[(plan as PlanId) ?? "proof"] ?? PLANS.proof;
}

export type Quota = { plan: Plan; used: number; allowed: number; remaining: number; renewsInHrs: number };

export function quotaOf(plan: Plan, used: number): Quota {
  const windowHours = plan.windowDays * 24;
  const now = new Date();
  const renewsInHrs =
    plan.windowDays === 1
      ? 24 - now.getHours() - now.getMinutes() / 60
      : windowHours - ((now.getTime() % 86400000) / 3600000);
  return {
    plan,
    used,
    allowed: plan.limit,
    remaining: Math.max(0, plan.limit - used),
    renewsInHrs: Math.max(1, Math.round(renewsInHrs)),
  };
}
