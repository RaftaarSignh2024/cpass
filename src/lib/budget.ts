export type ChannelKey = "whatsapp" | "sms" | "email" | "ivr" | "rcs";

export type ChannelRate = {
  key: ChannelKey;
  label: string;
  unitLabel: string;
  rupeesPerUnit: number;
};

export type Plan = {
  id: string;
  name: string;
  priceRupees: number;
  description: string;
  limits: Record<ChannelKey, number>;
  highlighted?: boolean;
};

export const MIN_BUDGET_RUPEES = 1000;

export const DEFAULT_RATES: ChannelRate[] = [
  { key: "whatsapp", label: "WhatsApp", unitLabel: "messages", rupeesPerUnit: 0.35 },
  { key: "sms", label: "SMS", unitLabel: "messages", rupeesPerUnit: 0.25 },
  { key: "email", label: "Email", unitLabel: "emails", rupeesPerUnit: 0.02 },
  { key: "rcs", label: "RCS", unitLabel: "messages", rupeesPerUnit: 0.45 },
  { key: "ivr", label: "Call / IVR", unitLabel: "minutes", rupeesPerUnit: 0.75 },
];

export function calculateBudgetUnits(budgetRupees: number, rates: ChannelRate[] = DEFAULT_RATES) {
  const safeBudget = Number.isFinite(budgetRupees) ? Math.max(0, budgetRupees) : 0;

  return rates.map((rate) => ({
    ...rate,
    units: Math.floor(safeBudget / rate.rupeesPerUnit),
    estimatedCostRupees: safeBudget,
  }));
}

export const DEFAULT_PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceRupees: 1999,
    description: "Best for trying CPaaS for small teams.",
    limits: { whatsapp: 4500, sms: 6000, email: 100000, rcs: 2500, ivr: 900 },
  },
  {
    id: "growth",
    name: "Growth",
    priceRupees: 4999,
    description: "Balanced channels for growing businesses.",
    limits: { whatsapp: 13000, sms: 16000, email: 300000, rcs: 8000, ivr: 2400 },
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    priceRupees: 9999,
    description: "Higher throughput with priority support.",
    limits: { whatsapp: 30000, sms: 35000, email: 800000, rcs: 20000, ivr: 5200 },
  },
];

export function getBudgetBasedPlans(budgetRupees: number, plans: Plan[] = DEFAULT_PLANS) {
  const sorted = [...plans].sort((a, b) => a.priceRupees - b.priceRupees);
  const budget = Number.isFinite(budgetRupees) ? budgetRupees : 0;

  const nearIndex = sorted.findIndex((p) => budget <= p.priceRupees);
  if (nearIndex === -1) return sorted.slice(-2);

  const start = Math.max(0, nearIndex - 1);
  return sorted.slice(start, start + 3);
}

