"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { ChannelKey } from "@/lib/budget";
import { formatINR } from "@/lib/format";

type Plan = {
  id: string;
  name: string;
  priceRupees: number;
  description: string;
  limits: Record<ChannelKey, number>;
  highlighted?: boolean;
};

const LIMIT_KEYS: ChannelKey[] = ["whatsapp", "sms", "email", "rcs", "ivr"];

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [newPlan, setNewPlan] = useState<Plan>({
    id: "",
    name: "",
    description: "",
    priceRupees: 2999,
    limits: { whatsapp: 5000, sms: 7000, email: 120000, rcs: 4000, ivr: 800 },
  });

  async function load() {
    setError(null);
    const res = await fetch("/api/admin/plans", { cache: "no-store" }).catch(() => null);
    if (!res?.ok) {
      setError("Failed to load plans.");
      return;
    }
    const data = (await res.json()) as { plans: Plan[] };
    setPlans(data.plans);
  }

  useEffect(() => {
    fetch("/api/admin/plans", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { plans?: Plan[] } | null) => {
        if (data?.plans) setPlans(data.plans);
      })
      .catch(() => setError("Failed to load plans."));
  }, []);

  const sorted = useMemo(() => {
    return [...(plans ?? [])].sort((a, b) => a.priceRupees - b.priceRupees);
  }, [plans]);

  async function savePlan(id: string, patch: Partial<Plan>) {
    setBusyId(id);
    setError(null);
    const res = await fetch("/api/admin/plans", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, patch }),
    }).catch(() => null);

    if (!res?.ok) {
      setError("Failed to save plan.");
      setBusyId(null);
      return;
    }
    const data = (await res.json()) as { plans: Plan[] };
    setPlans(data.plans);
    setBusyId(null);
  }

  async function createPlan() {
    setBusyId("new");
    setError(null);
    const res = await fetch("/api/admin/plans", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newPlan),
    }).catch(() => null);

    if (!res?.ok) {
      setError("Failed to create plan.");
      setBusyId(null);
      return;
    }
    const data = (await res.json()) as { plans: Plan[] };
    setPlans(data.plans);
    setNewPlan({ id: "", name: "", description: "", priceRupees: 2999, limits: newPlan.limits });
    setBusyId(null);
  }

  async function deletePlan(id: string) {
    setBusyId(id);
    setError(null);
    const res = await fetch(`/api/admin/plans?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) {
      setError("Failed to delete plan.");
      setBusyId(null);
      return;
    }
    const data = (await res.json()) as { plans: Plan[] };
    setPlans(data.plans);
    setBusyId(null);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Subscription Plan Management</h1>
        <p className="text-sm text-zinc-600">Create and edit plans. These plans are linked to the landing calculator.</p>
      </div>

      {error ? <div className="text-sm text-rose-600">{error}</div> : null}

      <Card className="p-6">
        <div className="text-sm font-semibold text-zinc-900">Create plan</div>
        <div className="mt-4 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Name</div>
              <Input value={newPlan.name} onChange={(e) => setNewPlan((p) => ({ ...p, name: e.target.value }))} placeholder="Starter" />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Price (INR)</div>
              <Input
                value={String(newPlan.priceRupees)}
                onChange={(e) => setNewPlan((p) => ({ ...p, priceRupees: Number(e.target.value) }))}
                inputMode="numeric"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Description</div>
            <Input
              value={newPlan.description}
              onChange={(e) => setNewPlan((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LIMIT_KEYS.map((key) => (
              <div key={key} className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">{key.toUpperCase()}</div>
                <Input
                  value={String(newPlan.limits[key])}
                  onChange={(e) =>
                    setNewPlan((p) => ({ ...p, limits: { ...p.limits, [key]: Number(e.target.value) } }))
                  }
                  inputMode="numeric"
                />
              </div>
            ))}
          </div>

          <Button type="button" variant="primary" onClick={createPlan} className="w-fit" disabled={busyId === "new"}>
            {busyId === "new" ? "Creating…" : "Create plan"}
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm font-semibold text-zinc-900">Existing plans</div>
          <Button type="button" variant="secondary" size="sm" onClick={load}>
            Refresh
          </Button>
        </div>

        <div className="mt-5 grid gap-4">
          {sorted.map((p) => (
            <div key={p.id} className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="text-base font-semibold text-zinc-900">{p.name}</div>
                  <div className="text-sm text-zinc-600">{p.description}</div>
                  <div className="text-xs text-zinc-500">{p.id}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={p.highlighted ? "primary" : "secondary"}
                    onClick={() => void savePlan(p.id, { highlighted: true })}
                    disabled={busyId === p.id}
                  >
                    {p.highlighted ? "Highlighted" : "Highlight"}
                  </Button>
                  <Button type="button" size="sm" variant="secondary" onClick={() => void deletePlan(p.id)} disabled={busyId === p.id}>
                    Delete
                  </Button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-zinc-700">Price</div>
                  <Input
                    value={String(p.priceRupees)}
                    onChange={(e) => setPlans((prev) => (prev ? prev.map((x) => (x.id === p.id ? { ...x, priceRupees: Number(e.target.value) } : x)) : prev))}
                    inputMode="numeric"
                  />
                  <div className="text-xs text-zinc-500">{formatINR(p.priceRupees)}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-medium text-zinc-700">Description</div>
                  <Input
                    value={p.description}
                    onChange={(e) => setPlans((prev) => (prev ? prev.map((x) => (x.id === p.id ? { ...x, description: e.target.value } : x)) : prev))}
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {LIMIT_KEYS.map((key) => (
                  <div key={key} className="space-y-2">
                    <div className="text-xs font-medium text-zinc-700">{key.toUpperCase()}</div>
                    <Input
                      value={String(p.limits[key])}
                      onChange={(e) =>
                        setPlans((prev) =>
                          prev
                            ? prev.map((x) =>
                                x.id === p.id
                                  ? { ...x, limits: { ...x.limits, [key]: Number(e.target.value) } }
                                  : x,
                              )
                            : prev,
                        )
                      }
                      inputMode="numeric"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    void savePlan(p.id, {
                      priceRupees: p.priceRupees,
                      description: p.description,
                      limits: p.limits,
                    })
                  }
                  disabled={busyId === p.id}
                >
                  {busyId === p.id ? "Saving…" : "Save changes"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
