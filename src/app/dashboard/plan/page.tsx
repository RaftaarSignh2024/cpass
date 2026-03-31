"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { ChannelKey } from "@/lib/budget";

type Usage = Record<ChannelKey, number>;
type Plan = { id: string; name: string; priceRupees: number; description: string; limits: Usage; highlighted?: boolean };
type Overview = { user: { planExpiresAt: string }; plan: Plan };

export default function DashboardPlanPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function load() {
    setError(null);
    const [plansRes, overviewRes] = await Promise.all([
      fetch("/api/public/plans", { cache: "no-store" }).catch(() => null),
      fetch("/api/user/overview", { cache: "no-store" }).catch(() => null),
    ]);
    if (!plansRes?.ok || !overviewRes?.ok) {
      setError("Failed to load plan information.");
      return;
    }
    const plansData = (await plansRes.json()) as { plans: Plan[] };
    const overviewData = (await overviewRes.json()) as Overview;
    setPlans(plansData.plans);
    setOverview(overviewData);
  }

  useEffect(() => {
    Promise.all([
      fetch("/api/public/plans", { cache: "no-store" }).catch(() => null),
      fetch("/api/user/overview", { cache: "no-store" }).catch(() => null),
    ])
      .then(async ([plansRes, overviewRes]) => {
        if (!plansRes?.ok || !overviewRes?.ok) {
          setError("Failed to load plan information.");
          return;
        }
        const plansData = (await plansRes.json()) as { plans: Plan[] };
        const overviewData = (await overviewRes.json()) as Overview;
        setPlans(plansData.plans);
        setOverview(overviewData);
      })
      .catch(() => setError("Failed to load plan information."));
  }, []);

  const sorted = useMemo(() => {
    return [...(plans ?? [])].sort((a, b) => a.priceRupees - b.priceRupees);
  }, [plans]);

  async function upgrade(planId: string) {
    setBusy(planId);
    setError(null);
    const res = await fetch("/api/user/plan", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ planId }),
    }).catch(() => null);

    if (!res?.ok) {
      setError("Failed to update plan.");
      setBusy(null);
      return;
    }
    await load();
    setBusy(null);
  }

  async function renew() {
    if (!overview) return;
    setBusy("renew");
    setError(null);
    const res = await fetch("/api/user/plan", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ planId: overview.plan.id }),
    }).catch(() => null);
    if (!res?.ok) {
      setError("Failed to renew plan.");
      setBusy(null);
      return;
    }
    await load();
    setBusy(null);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Plan Management</h1>
        <p className="text-sm text-zinc-600">Upgrade or renew your plan (mock actions, in-memory state).</p>
      </div>

      {error ? <div className="text-sm text-rose-600">{error}</div> : null}

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-base font-semibold text-zinc-900">Current plan</div>
            <div className="mt-1 text-sm text-zinc-600">
              {overview ? (
                <>
                  <span className="text-zinc-900">{overview.plan.name}</span> • ₹
                  {overview.plan.priceRupees.toLocaleString("en-IN")}/mo • Expires{" "}
                  <span className="text-zinc-900">{new Date(overview.user.planExpiresAt).toLocaleDateString("en-IN")}</span>
                </>
              ) : (
                "Loading…"
              )}
            </div>
          </div>
          <Button type="button" variant="primary" onClick={renew} disabled={busy === "renew" || !overview}>
            {busy === "renew" ? "Renewing…" : "Renew plan"}
          </Button>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        {sorted.map((p) => {
          const isCurrent = overview?.plan.id === p.id;
          return (
            <Card key={p.id} className={cn("p-6", p.highlighted ? "ring-2 ring-indigo-500/25" : "")}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-base font-semibold text-zinc-900">{p.name}</div>
                  <div className="mt-1 text-sm text-zinc-600">{p.description}</div>
                </div>
                <div className="text-lg font-semibold text-zinc-900">₹{p.priceRupees.toLocaleString("en-IN")}</div>
              </div>

              <div className="mt-5 grid gap-2 text-sm text-zinc-700">
                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-zinc-200">
                  <span>WhatsApp</span>
                  <span className="font-semibold text-zinc-900">{p.limits.whatsapp.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-zinc-200">
                  <span>SMS</span>
                  <span className="font-semibold text-zinc-900">{p.limits.sms.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-zinc-200">
                  <span>Email</span>
                  <span className="font-semibold text-zinc-900">{p.limits.email.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-zinc-200">
                  <span>RCS</span>
                  <span className="font-semibold text-zinc-900">{p.limits.rcs.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-zinc-200">
                  <span>IVR minutes</span>
                  <span className="font-semibold text-zinc-900">{p.limits.ivr.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  type="button"
                  variant={isCurrent ? "secondary" : "primary"}
                  onClick={() => void upgrade(p.id)}
                  disabled={busy === p.id || isCurrent}
                >
                  {isCurrent ? "Current plan" : busy === p.id ? "Updating…" : "Upgrade"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
