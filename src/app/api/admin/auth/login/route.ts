import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { loginSchema } from "@/lib/validation";
import {
  createAdminSession,
  getClientIp,
  logAdminActivity,
  setAdminSessionCookie,
  verifyCsrfOrigin,
  verifyPassword,
} from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const csrfOk = await verifyCsrfOrigin(request);
    if (!csrfOk) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const ip = await getClientIp();
    const ipRate = checkRateLimit(`admin:login:ip:${ip}`, 10, 15 * 60 * 1000);
    if (!ipRate.allowed) {
      return NextResponse.json(
        {
          error: `Too many login attempts. Try again in ${Math.ceil(ipRate.retryAfterSeconds / 60)} minutes.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    const accountRate = checkRateLimit(`admin:login:email:${email}`, 6, 15 * 60 * 1000);
    if (!accountRate.allowed) {
      return NextResponse.json(
        {
          error: `Account temporarily rate-limited. Try again in ${Math.ceil(accountRate.retryAfterSeconds / 60)} minutes.`,
        },
        { status: 429 }
      );
    }

    await connectDB();
    const user = await AdminUser.findOne({ email });
    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    resetRateLimit(`admin:login:email:${email}`);

    const { token, expiresAt } = await createAdminSession(String(user._id));
    await setAdminSessionCookie(token, expiresAt);

    user.lastLoginAt = new Date();
    await user.save();

    await logAdminActivity({
      action: "Signed in",
      entityType: "auth",
      entityTitle: user.email,
      actorEmail: user.email,
    });

    return NextResponse.json({
      ok: true,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication failed due to a server error." },
      { status: 500 }
    );
  }
}
