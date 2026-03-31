import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requireApiRole } from "@/lib/apiAuth";
import { calculateRemainingForUser, getStore } from "@/lib/mockStore";

export async function GET() {
  const auth = await requireApiRole("user");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const cookieStore = await cookies();
  const userId = cookieStore.get("cpass_user_id")?.value ?? "";
  const store = getStore();
  const user = store.users.find((u) => u.id === userId && u.role === "user");
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const computed = calculateRemainingForUser(user);
  if (!computed) return NextResponse.json({ error: "Plan not found" }, { status: 404 });

  return NextResponse.json(
    {
      user,
      plan: computed.plan,
      used: computed.used,
      remaining: computed.remaining,
    },
    { status: 200 },
  );
}
