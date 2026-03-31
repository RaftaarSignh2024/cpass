import { Card } from "@/components/ui/Card";
import { IconMail, IconPhone, IconRcs, IconSms, IconWhatsapp } from "@/components/Icons";
import { getStore } from "@/lib/mockStore";
import { formatINR } from "@/lib/format";

export default function AdminOverviewPage() {
  const store = getStore();
  const clients = store.users.filter((u) => u.role === "user");
  const activePlanIds = new Set(clients.map((u) => u.planId));

  const stats = [
    { label: "Total users", value: String(clients.length) },
    { label: "Active plans", value: String(activePlanIds.size) },
    { label: "Revenue", value: formatINR(store.revenueRupees) },
  ];

  const usage = [
    { label: "WhatsApp", value: store.usageToday.whatsapp, icon: IconWhatsapp },
    { label: "SMS", value: store.usageToday.sms, icon: IconSms },
    { label: "Email", value: store.usageToday.email, icon: IconMail },
    { label: "RCS", value: store.usageToday.rcs, icon: IconRcs },
    { label: "IVR Minutes", value: store.usageToday.ivr, icon: IconPhone },
  ];

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Dashboard Overview</h1>
        <p className="text-sm text-zinc-600">High-level metrics and channel usage analytics (mock data).</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="p-6">
            <div className="text-sm text-zinc-600">{s.label}</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-zinc-900">Usage analytics</div>
            <div className="text-sm text-zinc-600">Messages sent and minutes used (today).</div>
          </div>
          <div className="text-xs text-zinc-500">Today</div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-5">
          {usage.map((u) => (
            <div key={u.label} className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200">
              <div className="flex items-center gap-2">
                <u.icon className="text-zinc-700" size={18} />
                <div className="text-sm font-medium text-zinc-900">{u.label}</div>
              </div>
              <div className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900">
                {u.value.toLocaleString("en-IN")}
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-200">
                <div className="h-full w-2/3 bg-gradient-to-r from-indigo-500/35 to-indigo-500/0" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
