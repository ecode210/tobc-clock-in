import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { requestLaptopSync } from "@/lib/sync-status";

export async function POST() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await requestLaptopSync();
  return NextResponse.json({ ok: true });
}
