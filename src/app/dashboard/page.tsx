"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { IconMail, IconPhone, IconRcs, IconSms, IconWhatsapp } from "@/components/Icons";
import type { ChannelKey } from "@/lib/budget";

type Usage = Record<ChannelKey, number>;
type Plan = { id: string; name: string; priceRupees: number; limits: Usage };
type User = { name: string; email: string; planExpiresAt: string };

export default function DashboardHomePage() {
  const [data, setData] = useState<{ user: User; plan: Plan; used: Usage; remaining: Usage } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/user/overview", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { user: User; plan: Plan; used: Usage; remaining: Usage } | null) => {
        if (json) setData(json);
        else setError("Failed to load dashboard data.");
      })
      .catch(() => setError("Failed to load dashboard data."));
  }, []);

  const rows = useMemo(() => {
    if (!data) return [];
    return [
      { label: "WhatsApp", icon: IconWhatsapp, remaining: data.remaining.whatsapp, used: data.used.whatsapp },
      { label: "SMS", icon: IconSms, remaining: data.remaining.sms, used: data.used.sms },
      { label: "Email", icon: IconMail, remaining: data.remaining.email, used: data.used.email },
      { label: "RCS", icon: IconRcs, remaining: data.remaining.rcs, used: data.used.rcs },
      { label: "IVR Minutes", icon: IconPhone, remaining: data.remaining.ivr, used: data.used.ivr },
    ];
  }, [data]);

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Dashboard</h1>
        <p className="text-sm text-zinc-600">Remaining balance and usage analytics (mock data).</p>
      </div>

      {error ? <div className="text-sm text-rose-600">{error}</div> : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {rows.map((r) => (
          <Card key={r.label} className="p-6">
            <div className="flex items-center gap-2 text-sm text-zinc-700">
              <r.icon className="text-zinc-700" size={18} />
              {r.label}
            </div>
            <div className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900">
              {r.remaining.toLocaleString("en-IN")}
            </div>
            <div className="mt-1 text-xs text-zinc-500">remaining</div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-200">
              <div className="h-full w-1/2 bg-gradient-to-r from-emerald-500/35 to-emerald-500/0" />
            </div>
            <div className="mt-3 text-xs text-zinc-500">{r.used.toLocaleString("en-IN")} used this cycle</div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-zinc-900">Usage graph</div>
            <div className="text-sm text-zinc-600">Placeholder chart for messages/minutes over time.</div>
          </div>
          {data ? (
            <div className="text-xs text-zinc-500">
              Plan: <span className="text-zinc-900">{data.plan.name}</span> • Expires{" "}
              <span className="text-zinc-900">{new Date(data.user.planExpiresAt).toLocaleDateString("en-IN")}</span>
            </div>
          ) : null}
        </div>
        <div className="mt-6 grid gap-2">
          {[70, 45, 55, 80, 62, 40, 66].map((v, idx) => (
            <div key={idx} className="h-3 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-200">
              <div className="h-full bg-gradient-to-r from-indigo-500/35 to-indigo-500/0" style={{ width: `${v}%` }} />
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
