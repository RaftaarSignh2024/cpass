"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { ChannelKey, Plan } from "@/lib/budget";
import { DEFAULT_RATES, MIN_BUDGET_RUPEES, getBudgetBasedPlans } from "@/lib/budget";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";

function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

const CHANNEL_KEYS = DEFAULT_RATES.map((r) => r.key) as ChannelKey[];

function clampInt(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function normalizeMix(prev: Record<ChannelKey, number>, changedKey: ChannelKey, nextValue: number) {
  const clamped = clampInt(nextValue, 0, 100);
  const otherKeys = CHANNEL_KEYS.filter((k) => k !== changedKey);
  const remainder = 100 - clamped;
  const otherTotal = otherKeys.reduce((sum, k) => sum + (prev[k] ?? 0), 0);

  if (otherKeys.length === 0) return { ...prev, [changedKey]: 100 };

  const targets = otherKeys.map((k) => {
    const base = otherTotal > 0 ? ((prev[k] ?? 0) / otherTotal) * remainder : remainder / otherKeys.length;
    const floor = Math.floor(base);
    return { k, base, floor, frac: base - floor };
  });

  const floorSum = targets.reduce((sum, t) => sum + t.floor, 0);
  let left = remainder - floorSum;
  const sorted = [...targets].sort((a, b) => b.frac - a.frac);
  for (let i = 0; i < sorted.length && left > 0; i += 1) {
    sorted[i].floor += 1;
    left -= 1;
  }

  const next: Record<ChannelKey, number> = { ...prev, [changedKey]: clamped } as Record<ChannelKey, number>;
  for (const t of sorted) next[t.k] = t.floor;
  return next;
}

function allocateBudgetRupees(budgetRupees: number, mix: Record<ChannelKey, number>) {
  const safeBudget = Number.isFinite(budgetRupees) ? Math.max(0, Math.floor(budgetRupees)) : 0;
  const out = Object.fromEntries(CHANNEL_KEYS.map((k) => [k, 0])) as Record<ChannelKey, number>;

  let sum = 0;
  for (let i = 0; i < CHANNEL_KEYS.length; i += 1) {
    const key = CHANNEL_KEYS[i];
    if (i === CHANNEL_KEYS.length - 1) {
      out[key] = Math.max(0, safeBudget - sum);
    } else {
      const rupees = Math.floor((safeBudget * (mix[key] ?? 0)) / 100);
      out[key] = Math.max(0, rupees);
      sum += out[key];
    }
  }

  return out;
}

export function BudgetCalculator({
  initialBudgetRupees = 4999,
  className,
  variant = "marketing",
  plans,
}: {
  initialBudgetRupees?: number;
  className?: string;
  variant?: "marketing" | "dashboard";
  plans?: Plan[];
}) {
  const [budgetInput, setBudgetInput] = useState<string>(String(initialBudgetRupees));
  const [submittedBudget, setSubmittedBudget] = useState<number>(initialBudgetRupees);
  const [error, setError] = useState<string | null>(null);
  const [loadedPlans, setLoadedPlans] = useState<Plan[] | null>(null);
  const [mix, setMix] = useState<Record<ChannelKey, number>>(() => {
    const base = Math.floor(100 / CHANNEL_KEYS.length);
    let left = 100 - base * CHANNEL_KEYS.length;
    const entries = CHANNEL_KEYS.map((k) => [k, base] as const);
    for (let i = 0; i < entries.length && left > 0; i += 1) {
      entries[i] = [entries[i][0], entries[i][1] + 1];
      left -= 1;
    }
    return Object.fromEntries(entries) as Record<ChannelKey, number>;
  });

  const allocatedRupees = useMemo(() => allocateBudgetRupees(submittedBudget, mix), [submittedBudget, mix]);
  const computed = useMemo(() => {
    return DEFAULT_RATES.map((rate) => {
      const allocated = allocatedRupees[rate.key] ?? 0;
      return {
        ...rate,
        allocatedRupees: allocated,
        units: Math.floor(allocated / rate.rupeesPerUnit),
      };
    });
  }, [allocatedRupees]);
  const effectivePlans = plans ?? loadedPlans ?? undefined;
  const suggestedPlans = useMemo(
    () => getBudgetBasedPlans(submittedBudget, effectivePlans),
    [submittedBudget, effectivePlans],
  );

  useEffect(() => {
    if (plans) return;
    if (loadedPlans) return;
    fetch("/api/public/plans", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { plans?: Plan[] } | null) => {
        if (data?.plans && Array.isArray(data.plans)) setLoadedPlans(data.plans);
      })
      .catch(() => null);
  }, [plans, loadedPlans]);

  const styles = {
    shell:
      variant === "marketing"
        ? "bg-white ring-1 ring-zinc-200"
        : "bg-white ring-1 ring-zinc-200",
    title: "text-zinc-900",
    sub: "text-zinc-600",
    label: "text-zinc-700",
  };

  function submit() {
    const raw = budgetInput.replace(/[^\d.]/g, "");
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      setError("Enter a valid amount.");
      return;
    }
    if (parsed < MIN_BUDGET_RUPEES) {
      setError(`Minimum budget is ${formatINR(MIN_BUDGET_RUPEES)}.`);
      return;
    }
    setError(null);
    setSubmittedBudget(Math.floor(parsed));
  }

  return (
    <div className={cn("grid gap-6", className)}>
      <Card className={cn("p-5 sm:p-6", styles.shell)}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className={cn("text-lg font-semibold", styles.title)}>Budget Calculator</div>
            <div className={cn("text-sm", styles.sub)}>
              Estimate how many messages and minutes you can send for a given budget.
            </div>
          </div>

          <div className="grid w-full gap-3 sm:w-[420px] sm:grid-cols-[1fr_auto]">
            <div className="space-y-2">
              <div className={cn("text-xs font-medium", styles.label)}>Enter budget (INR)</div>
              <Input
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                inputMode="numeric"
                placeholder={`e.g. ${formatINR(MIN_BUDGET_RUPEES)}`}
              />
              {error ? <div className="text-xs text-rose-600">{error}</div> : null}
            </div>
            <div className="flex sm:items-end">
              <Button className="w-full" onClick={submit} type="button" variant="primary">
                Calculate
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {computed.map((item) => (
          <Card key={item.key} className="p-5">
            <div className="text-sm text-zinc-600">{item.label}</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">
              {formatCompactNumber(item.units)}
            </div>
            <div className="mt-1 text-xs text-zinc-500">{item.unitLabel}</div>
            <div className="mt-4 h-px bg-zinc-200" />
            <div className="mt-3 text-xs text-zinc-600">
              Assumes {formatINR(item.rupeesPerUnit)} / {item.unitLabel.slice(0, -1)}
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-600">
                <span>Allocation</span>
                <span className="text-zinc-900">{mix[item.key]}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={mix[item.key]}
                onChange={(e) => setMix((prev) => normalizeMix(prev, item.key, Number(e.target.value)))}
                className="w-full accent-indigo-600"
              />
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>Allocated</span>
                <span className="text-zinc-700">{formatINR(item.allocatedRupees)}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="text-base font-semibold text-zinc-900">Suggested plans</div>
            <div className="text-sm text-zinc-600">
              Based on {formatINR(submittedBudget)}. Plans are mock and configurable by admin.
            </div>
          </div>
          <div className="grid w-full gap-3 lg:max-w-3xl lg:grid-cols-3">
            {suggestedPlans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "rounded-2xl border p-4",
                  plan.highlighted
                    ? "border-indigo-600/20 bg-indigo-50/40"
                    : "border-zinc-200 bg-white",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">{plan.name}</div>
                    <div className="text-xs text-zinc-600">{plan.description}</div>
                  </div>
                  <div className="text-sm font-semibold text-zinc-900">{formatINR(plan.priceRupees)}</div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-zinc-700">
                  {DEFAULT_RATES.map((rate) => (
                    <div key={rate.key} className="rounded-xl bg-zinc-100 px-2 py-2 ring-1 ring-zinc-200">
                      <div className="text-zinc-500">{rate.label}</div>
                      <div className="font-semibold text-zinc-900">
                        {formatCompactNumber(plan.limits[rate.key])}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
