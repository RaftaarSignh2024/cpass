"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { getLocalStorageJson, setLocalStorageJson } from "@/lib/storage";

type CustomerUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  active: boolean;
  createdAt: string;
};

const STORAGE_KEY = "cpass_customer_users_v1";

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export default function DashboardUsersPage() {
  const [users, setUsers] = useState<CustomerUser[]>(() => getLocalStorageJson<CustomerUser[]>(STORAGE_KEY) ?? []);
  const [draft, setDraft] = useState<{ name: string; email: string; phone: string }>({ name: "", email: "", phone: "" });
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const sorted = useMemo(() => {
    return [...users].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [users]);

  function persist(next: CustomerUser[]) {
    setUsers(next);
    setLocalStorageJson(STORAGE_KEY, next);
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  }

  function createUser() {
    const name = draft.name.trim();
    const email = normalizeEmail(draft.email);
    const phone = draft.phone.trim();

    if (!name) {
      setError("Enter a name.");
      return;
    }
    if (!email || !email.includes("@")) {
      setError("Enter a valid email.");
      return;
    }
    if (users.some((u) => u.email === email)) {
      setError("A user with this email already exists.");
      return;
    }

    setError(null);
    const next: CustomerUser = {
      id: `cu_${crypto.randomUUID().slice(0, 8)}`,
      name,
      email,
      phone,
      active: true,
      createdAt: new Date().toISOString(),
    };
    persist([next, ...users]);
    setDraft({ name: "", email: "", phone: "" });
  }

  function toggleActive(id: string, active: boolean) {
    persist(users.map((u) => (u.id === id ? { ...u, active } : u)));
  }

  function remove(id: string) {
    persist(users.filter((u) => u.id !== id));
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Users</h1>
        <p className="text-sm text-zinc-600">Manage your customer users (prototype only, stored locally).</p>
      </div>

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <div className="text-base font-semibold text-zinc-900">Add user</div>
            <div className="text-sm text-zinc-600">Create and control active/inactive status.</div>
          </div>
          <div className="flex items-center gap-3">
            {saved ? <div className="text-sm text-emerald-600">Saved</div> : null}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Name</div>
            <Input value={draft.name} onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} placeholder="Full name" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Email</div>
            <Input value={draft.email} onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))} placeholder="user@company.com" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Phone (optional)</div>
            <Input value={draft.phone} onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))} placeholder="+91 9xxxx xxxxx" />
          </div>
        </div>

        {error ? <div className="mt-4 text-sm text-rose-600">{error}</div> : null}

        <div className="mt-5">
          <Button type="button" variant="primary" onClick={createUser}>
            Create user
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-zinc-900">User list</div>
            <div className="text-sm text-zinc-600">{sorted.length ? `${sorted.length} total` : "No users yet."}</div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-zinc-200/80">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse">
              <thead className="bg-zinc-50">
                <tr className="text-left text-xs font-medium text-zinc-500">
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Active</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {sorted.map((u) => (
                  <tr key={u.id} className="border-t border-zinc-200/80 hover:bg-zinc-50">
                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-zinc-900">{u.name}</div>
                      <div className="text-xs text-zinc-500">{u.id}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-zinc-700">{u.email}</div>
                      <div className="text-xs text-zinc-500">{u.phone || "—"}</div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={
                          u.active
                            ? "inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100"
                            : "inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200"
                        }
                      >
                        {u.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Toggle checked={u.active} onChange={(next) => toggleActive(u.id, next)} />
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Button type="button" variant="ghost" size="sm" onClick={() => remove(u.id)}>
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
                {!sorted.length ? (
                  <tr className="border-t border-zinc-200/80">
                    <td className="px-4 py-6 text-sm text-zinc-600" colSpan={5}>
                      Add your first user to enable sending messages to “All” or custom selections.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </main>
  );
}
