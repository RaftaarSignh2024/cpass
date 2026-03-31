import type React from "react";
import { requireRole } from "@/lib/serverAuth";
import { AppSidebar } from "@/components/AppSidebar";
import { AppTopbar } from "@/components/AppTopbar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("user");

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900">
      <AppTopbar user={user} />
      <div className="mx-auto flex w-full max-w-7xl">
        <AppSidebar
          brand={{ title: "CPASS", subtitle: "Dashboard", href: "/dashboard" }}
          items={[
            { href: "/dashboard", label: "Dashboard" },
            { href: "/dashboard/plan", label: "Plan Management" },
            { href: "/dashboard/budget", label: "Budget Tool" },
            { href: "/dashboard/channels", label: "Channel Configuration" },
            { href: "/dashboard/templates", label: "Templates" },
            { href: "/dashboard/messages", label: "Send Messages" },
            { href: "/dashboard/users", label: "Users" },
            { href: "/dashboard/settings", label: "Settings" },
          ]}
        />
        <div className="flex-1">
          <div className="px-4 py-8 sm:px-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
