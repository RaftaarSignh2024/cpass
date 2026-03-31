import { NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/mockStore";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { email?: string; password?: string; role?: "admin" | "user" }
    | null;

  const email = (body?.email ?? "").trim().toLowerCase();
  const requestedRole = body?.role;

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  const emailLocalPart = email.split("@")[0] ?? "";
  const nameFromEmail = emailLocalPart
    .trim()
    .replace(/[._-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.slice(0, 1).toUpperCase() + part.slice(1))
    .join(" ");

  const existing = findUserByEmail(email);
  const role = email === "admin@demo.com" ? "admin" : requestedRole === "admin" ? "user" : "user";
  const user = {
    id: existing?.id ?? `u_${crypto.randomUUID().slice(0, 8)}`,
    name: existing?.name ?? (nameFromEmail || "User"),
    email,
    role,
  } as const;

  const response = NextResponse.json({ user }, { status: 200 });
  const token = crypto.randomUUID();

  response.cookies.set("cpass_token", token, { httpOnly: true, sameSite: "lax", path: "/" });
  response.cookies.set("cpass_role", user.role, { httpOnly: true, sameSite: "lax", path: "/" });
  response.cookies.set("cpass_email", user.email, { httpOnly: true, sameSite: "lax", path: "/" });
  response.cookies.set("cpass_name", user.name, { httpOnly: true, sameSite: "lax", path: "/" });
  response.cookies.set("cpass_user_id", user.id, { httpOnly: true, sameSite: "lax", path: "/" });

  return response;
}
