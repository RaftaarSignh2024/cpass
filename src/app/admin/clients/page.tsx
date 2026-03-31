"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: "user";
  planId: string;
  planExpiresAt: string;
};

type Plan = {
  id: string;
  name: string;
  priceRupees: number;
};

export default function AdminClientsPage() {
  const [users, setUsers] = useState<UserRecord[] | null>(null);
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);

  async function load() {
    setError(null);
    const [usersRes, plansRes] = await Promise.all([
      fetch("/api/admin/users", { cache: "no-store" }).catch(() => null),
      fetch("/api/admin/plans", { cache: "no-store" }).catch(() => null),
    ]);

    if (!usersRes?.ok || !plansRes?.ok) {
      setError("Failed to load client data.");
      return;
    }

    const usersData = (await usersRes.json()) as { users: UserRecord[] };
    const plansData = (await plansRes.json()) as { plans: Plan[] };
    setUsers(usersData.users);
    setPlans(plansData.plans);
  }

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/users", { cache: "no-store" }).catch(() => null),
      fetch("/api/admin/plans", { cache: "no-store" }).catch(() => null),
    ])
      .then(async ([usersRes, plansRes]) => {
        if (!usersRes?.ok || !plansRes?.ok) {
          setError("Failed to load client data.");
          return;
        }
        const usersData = (await usersRes.json()) as { users: UserRecord[] };
        const plansData = (await plansRes.json()) as { plans: Plan[] };
        setUsers(usersData.users);
        setPlans(plansData.plans);
      })
      .catch(() => setError("Failed to load client data."));
  }, []);

  const planIndex = useMemo(() => {
    const map = new Map<string, Plan>();
    for (const p of plans ?? []) map.set(p.id, p);
    return map;
  }, [plans]);

  async function updatePlan(userId: string, planId: string) {
    setSavingUserId(userId);
    setError(null);
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ userId, planId }),
    }).catch(() => null);

    if (!res?.ok) {
      setError("Failed to update plan.");
      setSavingUserId(null);
      return;
    }

    const data = (await res.json()) as { user: UserRecord };
    setUsers((prev) => (prev ? prev.map((u) => (u.id === data.user.id ? data.user : u)) : prev));
    setSavingUserId(null);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Client Management</h1>
        <p className="text-sm text-zinc-600">View users, inspect plans, and upgrade/downgrade subscriptions.</p>
      </div>

      {error ? <div className="text-sm text-rose-600">{error}</div> : null}

      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0">
            <thead>
              <tr className="text-left text-xs text-zinc-500">
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Current plan</th>
                <th className="pb-3 font-medium">Expiry</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {(users ?? []).map((u) => {
                const plan = planIndex.get(u.planId);
                return (
                  <tr key={u.id} className="border-t border-zinc-200">
                    <td className="py-4 pr-4">
                      <div className="text-sm font-semibold text-zinc-900">{u.name}</div>
                      <div className="text-xs text-zinc-500">{u.id}</div>
                    </td>
                    <td className="py-4 pr-4 text-sm text-zinc-700">{u.email}</td>
                    <td className="py-4 pr-4">
                      <div className="text-sm text-zinc-900">{plan?.name ?? u.planId}</div>
                      <div className="text-xs text-zinc-500">
                        {plan ? `₹${plan.priceRupees.toLocaleString("en-IN")}/mo` : ""}
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-sm text-zinc-700">
                      {new Date(u.planExpiresAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <select
                          className="h-10 rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-300"
                          value={u.planId}
                          onChange={(e) => void updatePlan(u.id, e.target.value)}
                          disabled={savingUserId === u.id}
                        >
                          {(plans ?? []).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                        <Button type="button" variant="secondary" size="sm" onClick={load}>
                          Refresh
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}
