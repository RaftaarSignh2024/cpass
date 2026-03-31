import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/apiAuth";
import { getStore } from "@/lib/mockStore";

export async function GET() {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const store = getStore();
  const clients = store.users.filter((u) => u.role === "user");
  const activePlanIds = new Set(clients.map((u) => u.planId));

  return NextResponse.json(
    {
      totalUsers: clients.length,
      activePlans: activePlanIds.size,
      revenueRupees: store.revenueRupees,
      usageToday: store.usageToday,
    },
    { status: 200 },
  );
}
