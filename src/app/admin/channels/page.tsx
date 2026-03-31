"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";

type Channel = { key: string; label: string; enabled: boolean };

export default function AdminChannelsPage() {
  const [channels, setChannels] = useState<Channel[] | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/channels", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { channels?: Channel[] } | null) => {
        if (data?.channels) setChannels(data.channels);
        else setError("Failed to load channels.");
      })
      .catch(() => setError("Failed to load channels."));
  }, []);

  async function toggle(key: string, enabled: boolean) {
    setSavingKey(key);
    setError(null);
    const res = await fetch("/api/admin/channels", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key, enabled }),
    }).catch(() => null);

    if (!res || !res.ok) {
      setError("Failed to update channel.");
      setSavingKey(null);
      return;
    }
    const data = (await res.json()) as { channels: Channel[] };
    setChannels(data.channels);
    setSavingKey(null);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Channel Management</h1>
        <p className="text-sm text-zinc-600">Enable or disable services. This is mock state stored in memory.</p>
      </div>

      {error ? <div className="text-sm text-rose-600">{error}</div> : null}

      <Card className="p-6">
        <div className="grid gap-3">
          {(channels ?? []).map((c) => (
            <div
              key={c.key}
              className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3 ring-1 ring-zinc-200"
            >
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-zinc-900">{c.label}</div>
                <div className="text-xs text-zinc-500">{c.enabled ? "Enabled" : "Disabled"}</div>
              </div>
              <Toggle checked={c.enabled} onChange={(next) => void toggle(c.key, next)} disabled={savingKey === c.key} />
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
