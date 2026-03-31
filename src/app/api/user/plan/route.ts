import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requireApiRole } from "@/lib/apiAuth";
import { getPlanById, getStore } from "@/lib/mockStore";

export async function PATCH(request: Request) {
  const auth = await requireApiRole("user");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const body = (await request.json().catch(() => null)) as { planId?: string } | null;
  const planId = body?.planId ?? "";
  if (!planId) return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  if (!getPlanById(planId)) return NextResponse.json({ error: "Unknown plan." }, { status: 400 });

  const cookieStore = await cookies();
  const userId = cookieStore.get("cpass_user_id")?.value ?? "";
  const store = getStore();
  const user = store.users.find((u) => u.id === userId && u.role === "user");
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  user.planId = planId;
  user.planExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
  return NextResponse.json({ user }, { status: 200 });
}
