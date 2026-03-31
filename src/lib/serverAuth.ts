import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@/lib/mockStore";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export async function getSessionFromCookies(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("cpass_token")?.value ?? "";
  const role = cookieStore.get("cpass_role")?.value ?? "";
  const email = cookieStore.get("cpass_email")?.value ?? "";
  const name = cookieStore.get("cpass_name")?.value ?? "";
  const id = cookieStore.get("cpass_user_id")?.value ?? "";

  if (!token || !email || !name || !id) return null;
  if (role !== "admin" && role !== "user") return null;

  return { id, name, email, role };
}

export async function requireRole(role: Role) {
  const session = await getSessionFromCookies();
  if (!session) redirect(`${role === "admin" ? "/admin/login" : "/login"}?next=${encodeURIComponent(role === "admin" ? "/admin" : "/dashboard")}`);
  if (session.role !== role) redirect(session.role === "admin" ? "/admin" : "/dashboard");
  return session;
}
