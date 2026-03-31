import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  for (const key of ["cpass_token", "cpass_role", "cpass_email", "cpass_name", "cpass_user_id"]) {
    response.cookies.set(key, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  }
  return response;
}

