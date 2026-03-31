"use client";

import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function AdminSettingsPage() {
  return (
    <main className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-600">Prototype settings for branding and admin credentials.</p>
      </div>

      <Card className="p-6">
        <div className="text-base font-semibold text-zinc-900">Branding</div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Logo</div>
            <input
              type="file"
              className="block w-full text-sm text-zinc-700 file:mr-3 file:rounded-xl file:border-0 file:bg-zinc-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-900 hover:file:bg-zinc-200/70"
            />
            <div className="text-xs text-zinc-500">Prototype only: file is not uploaded.</div>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-700">Company name</div>
            <Input defaultValue="CPASS" />
          </div>
        </div>
        <div className="mt-5">
          <Button type="button" variant="primary">
            Save
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-base font-semibold text-zinc-900">Admin password</div>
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
          <Button type="button" variant="primary">
            Update password
          </Button>
        </div>
      </Card>
    </main>
  );
}
