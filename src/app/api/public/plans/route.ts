import { NextResponse } from "next/server";
import { getStore } from "@/lib/mockStore";

export async function GET() {
  return NextResponse.json({ plans: getStore().plans }, { status: 200 });
}

