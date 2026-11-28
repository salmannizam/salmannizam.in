import crypto from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AdminUser, type IAdminUser } from "@/models/AdminUser";
import { AdminSession } from "@/models/AdminSession";
import { ActivityLog } from "@/models/ActivityLog";

export const ADMIN_SESSION_COOKIE = "sn_admin_session";

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be configured with at least 16 characters in production.");
    }
    // Development-only ephemeral fallback warning
    return "dev-only-fallback-secret-set-SESSION_SECRET-in-env";
  }
  return secret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, originalHex] = parts;
  const derivedBuf = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  const originalBuf = Buffer.from(originalHex, "hex");
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

export function hashToken(rawToken: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(rawToken)
    .digest("hex");
}

export function hashIp(ip: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(ip || "unknown")
    .digest("hex")
    .slice(0, 24);
}

export async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return hdrs.get("x-real-ip") || "127.0.0.1";
}

export async function createAdminSession(userId: string): Promise<{
  token: string;
  expiresAt: Date;
}> {
  await connectDB();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const hours = Number(process.env.ADMIN_SESSION_HOURS || 168);
  const expiresAt = new Date(Date.now() + hours * 60 * 60 * 1000);
  const hdrs = await headers();
  const ip = await getClientIp();

  await AdminSession.create({
    userId,
    tokenHash,
    userAgent: (hdrs.get("user-agent") || "").slice(0, 250),
    ipHash: hashIp(ip),
    expiresAt,
  });

  return { token: rawToken, expiresAt };
}

export async function setAdminSessionCookie(token: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (rawToken) {
    try {
      await connectDB();
      await AdminSession.deleteOne({ tokenHash: hashToken(rawToken) });
    } catch {
      // ignore db cleanup failures during logout
    }
  }
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
  role: "admin";
}

export async function getCurrentAdmin(): Promise<AuthenticatedAdmin | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!rawToken || rawToken.length < 32) return null;

  try {
    await connectDB();
    const tokenHash = hashToken(rawToken);
    const session = await AdminSession.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    }).lean();

    if (!session) return null;

    const user = (await AdminUser.findById(session.userId)
      .select("_id email name role")
      .lean()) as Pick<IAdminUser, "_id" | "email" | "name" | "role"> | null;

    if (!user) return null;

    return {
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    };
  } catch {
    return null;
  }
}

export async function requireAdminPage(): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}

export async function verifyCsrfOrigin(request: Request): Promise<boolean> {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) {
    // Allow same-origin requests without Origin header only when Sec-Fetch-Site is same-origin
    const fetchSite = request.headers.get("sec-fetch-site");
    if (!origin && (fetchSite === "same-origin" || fetchSite === "none" || !fetchSite)) {
      return true;
    }
    return false;
  }
  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export async function requireAdminApi(
  request: Request
): Promise<{ admin: AuthenticatedAdmin } | { error: NextResponse }> {
  const csrfOk = await verifyCsrfOrigin(request);
  if (!csrfOk) {
    return {
      error: NextResponse.json({ error: "Invalid request origin." }, { status: 403 }),
    };
  }
  const admin = await getCurrentAdmin();
  if (!admin) {
    return {
      error: NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 }),
    };
  }
  return { admin };
}

export async function logAdminActivity(params: {
  action: string;
  entityType: string;
  entityTitle: string;
  actorEmail: string;
}): Promise<void> {
  try {
    await connectDB();
    await ActivityLog.create(params);
  } catch {
    // non-fatal logging
  }
}
