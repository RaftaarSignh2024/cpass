import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/apiAuth";
import { getStore } from "@/lib/mockStore";
import type { Plan } from "@/lib/budget";

function normalizePlanId(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 24);
}

export async function GET() {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });
  return NextResponse.json({ plans: getStore().plans }, { status: 200 });
}

export async function POST(request: Request) {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const body = (await request.json().catch(() => null)) as Partial<Plan> | null;
  const name = body?.name?.trim() ?? "";
  const description = body?.description?.trim() ?? "";
  const priceRupees = Number(body?.priceRupees ?? NaN);
  const limits = body?.limits;

  if (!name || !description || !Number.isFinite(priceRupees) || !limits) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const store = getStore();
  const id = normalizePlanId(body?.id?.trim() || name);
  if (!id) return NextResponse.json({ error: "Invalid plan id." }, { status: 400 });
  if (store.plans.some((p) => p.id === id)) {
    return NextResponse.json({ error: "Plan already exists." }, { status: 400 });
  }

  const plan: Plan = {
    id,
    name,
    description,
    priceRupees: Math.floor(priceRupees),
    limits: {
      whatsapp: Math.max(0, Math.floor(Number(limits.whatsapp ?? 0))),
      sms: Math.max(0, Math.floor(Number(limits.sms ?? 0))),
      email: Math.max(0, Math.floor(Number(limits.email ?? 0))),
      rcs: Math.max(0, Math.floor(Number(limits.rcs ?? 0))),
      ivr: Math.max(0, Math.floor(Number(limits.ivr ?? 0))),
    },
  };

  store.plans.push(plan);
  return NextResponse.json({ plan, plans: store.plans }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const body = (await request.json().catch(() => null)) as { id?: string; patch?: Partial<Plan> } | null;
  const id = body?.id?.trim() ?? "";
  const patch = body?.patch ?? null;
  if (!id || !patch) return NextResponse.json({ error: "Invalid payload." }, { status: 400 });

  const store = getStore();
  const plan = store.plans.find((p) => p.id === id);
  if (!plan) return NextResponse.json({ error: "Not found." }, { status: 404 });

  if (typeof patch.name === "string") plan.name = patch.name.trim() || plan.name;
  if (typeof patch.description === "string") plan.description = patch.description.trim() || plan.description;
  if (typeof patch.priceRupees === "number" && Number.isFinite(patch.priceRupees)) {
    plan.priceRupees = Math.max(0, Math.floor(patch.priceRupees));
  }
  if (patch.limits) {
    plan.limits = {
      whatsapp: Math.max(0, Math.floor(Number(patch.limits.whatsapp ?? plan.limits.whatsapp))),
      sms: Math.max(0, Math.floor(Number(patch.limits.sms ?? plan.limits.sms))),
      email: Math.max(0, Math.floor(Number(patch.limits.email ?? plan.limits.email))),
      rcs: Math.max(0, Math.floor(Number(patch.limits.rcs ?? plan.limits.rcs))),
      ivr: Math.max(0, Math.floor(Number(patch.limits.ivr ?? plan.limits.ivr))),
    };
  }

  if (typeof patch.highlighted === "boolean") {
    for (const p of store.plans) p.highlighted = false;
    plan.highlighted = patch.highlighted;
  }

  return NextResponse.json({ plan, plans: store.plans }, { status: 200 });
}

export async function DELETE(request: Request) {
  const auth = await requireApiRole("admin");
  if (!auth.ok) return NextResponse.json({ error: "Unauthorized" }, { status: auth.status });

  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim() ?? "";
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  const store = getStore();
  const idx = store.plans.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found." }, { status: 404 });
  store.plans.splice(idx, 1);

  return NextResponse.json({ plans: store.plans }, { status: 200 });
}
