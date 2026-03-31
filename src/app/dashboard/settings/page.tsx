"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getLocalStorageJson, setLocalStorageJson } from "@/lib/storage";

type Profile = { name: string; company: string; phone: string };

const STORAGE_KEY = "cpass_profile_v1";

export default function DashboardSettingsPage() {
  const [profile, setProfile] = useState<Profile>(() => {
    return getLocalStorageJson<Profile>(STORAGE_KEY) ?? { name: "", company: "", phone: "" };
  });
  const [saved, setSaved] = useState(false);

  function save() {
    setLocalStorageJson(STORAGE_KEY, profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-600">Update profile and password (prototype only).</p>
      </div>

      <div className="flex items-center gap-3">
        <Button type="button" variant="primary" onClick={save}>
          Save profile
        </Button>
        {saved ? <div className="text-sm text-emerald-600">Saved</div> : null}
      </div>

      <Card className="p-6">
        <div className="text-base font-semibold text-zinc-900">Profile</div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Name</div>
            <Input value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Company</div>
            <Input value={profile.company} onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))} placeholder="Company name" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <div className="text-xs font-medium text-zinc-700">Phone</div>
            <Input value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} placeholder="+91 9xxxx xxxxx" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-base font-semibold text-zinc-900">Change password</div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Current password</div>
            <Input type="password" placeholder="••••••••" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">New password</div>
            <Input type="password" placeholder="••••••••" />
          </div>
        </div>
        <div className="mt-5">
          <Button type="button" variant="secondary">
            Update password
          </Button>
        </div>
      </Card>
    </main>
  );
}
