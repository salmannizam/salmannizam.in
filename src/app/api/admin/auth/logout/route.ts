import { NextResponse } from "next/server";
import { clearAdminSessionCookie, verifyCsrfOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  const csrfOk = await verifyCsrfOrigin(request);
  if (!csrfOk) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  await clearAdminSessionCookie();
  return NextResponse.json({ ok: true });
}
