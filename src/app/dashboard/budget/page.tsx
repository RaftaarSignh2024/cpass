"use client";

import { useEffect, useState } from "react";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { Card } from "@/components/ui/Card";

type Plan = { id: string; name: string; priceRupees: number };

export default function DashboardBudgetPage() {
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    fetch("/api/user/overview", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { plan?: Plan } | null) => setPlan(data?.plan ?? null))
      .catch(() => null);
  }, []);

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Budget Tool</h1>
        <p className="text-sm text-zinc-600">Same calculator as landing, plus plan suggestions.</p>
      </div>

      <Card className="p-6">
        <div className="text-sm font-semibold text-zinc-900">Current plan</div>
        <div className="mt-2 text-sm text-zinc-600">{plan ? `${plan.name} • ₹${plan.priceRupees.toLocaleString("en-IN")}/mo` : "Loading…"}</div>
      </Card>

      <BudgetCalculator variant="dashboard" initialBudgetRupees={plan?.priceRupees ?? 4999} />
    </main>
  );
}
