import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/apiAuth";
import { getStore } from "@/lib/mockStore";

export async function GET() {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });
  const store = getStore();
  return NextResponse.json({ channels: store.channels }, { status: 200 });
}

export async function PATCH(request: Request) {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const body = (await request.json().catch(() => null)) as { key?: string; enabled?: boolean } | null;
  const key = body?.key;
  const enabled = body?.enabled;

  if (!key || typeof enabled !== "boolean") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const store = getStore();
  const channel = store.channels.find((c) => c.key === key);
  if (!channel) return NextResponse.json({ error: "Not found." }, { status: 404 });

  channel.enabled = enabled;
  return NextResponse.json({ channels: store.channels }, { status: 200 });
}
