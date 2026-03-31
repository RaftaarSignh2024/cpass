import { cookies } from "next/headers";
import type { Role } from "@/lib/mockStore";

export async function getRoleFromCookies(): Promise<Role | null> {
  const cookieStore = await cookies();
  const role = cookieStore.get("cpass_role")?.value ?? "";
  if (role === "admin" || role === "user") return role;
  return null;
}

export async function requireApiRole(required: Role) {
  const cookieStore = await cookies();
  const token = cookieStore.get("cpass_token")?.value ?? "";
  const role = await getRoleFromCookies();
  if (!token || !role) return { ok: false as const, status: 401 as const };
  if (role !== required) return { ok: false as const, status: 403 as const };
  return { ok: true as const, role };
}
