import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/apiAuth";
import { getPlanById, getStore } from "@/lib/mockStore";

export async function GET() {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });
  const store = getStore();
  const users = store.users.filter((u) => u.role === "user");
  return NextResponse.json({ users }, { status: 200 });
}

export async function PATCH(request: Request) {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const body = (await request.json().catch(() => null)) as { userId?: string; planId?: string } | null;
  const userId = body?.userId;
  const planId = body?.planId;

  if (!userId || !planId) return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  if (!getPlanById(planId)) return NextResponse.json({ error: "Unknown plan." }, { status: 400 });

  const store = getStore();
  const user = store.users.find((u) => u.id === userId && u.role === "user");
  if (!user) return NextResponse.json({ error: "Not found." }, { status: 404 });

  user.planId = planId;
  user.planExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
  return NextResponse.json({ user }, { status: 200 });
}
