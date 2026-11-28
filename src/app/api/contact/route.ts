import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ContactMessage } from "@/models/ContactMessage";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, hashIp, verifyCsrfOrigin } from "@/lib/auth";
import { sendContactNotification } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const csrfOk = await verifyCsrfOrigin(request);
    if (!csrfOk) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const ip = await getClientIp();
    const ipLimit = checkRateLimit(`contact:ip:${ip}`, 5, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please try again in ${Math.ceil(ipLimit.retryAfterSeconds / 60)} minutes.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        { error: "Please check the highlighted fields.", fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent spam trap: honeypot filled or unrealistically fast bot submission (< 1.5s)
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ error: "Unable to process submission." }, { status: 400 });
    }
    if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1200) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 429 }
      );
    }

    const emailLimit = checkRateLimit(
      `contact:email:${data.email.toLowerCase()}`,
      4,
      30 * 60 * 1000
    );
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: "You have recently sent multiple messages. Please wait before sending another." },
        { status: 429 }
      );
    }

    await connectDB();

    const notified = await sendContactNotification({
      fullName: data.fullName,
      email: data.email,
      company: data.company,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    });

    const created = await ContactMessage.create({
      fullName: data.fullName,
      email: data.email,
      company: data.company || "",
      phone: data.phone || "",
      subject: data.subject,
      message: data.message,
      status: "unread",
      ipHash: hashIp(ip),
      userAgent: (request.headers.get("user-agent") || "").slice(0, 250),
      notifiedByEmail: notified,
    });

    return NextResponse.json(
      {
        ok: true,
        id: String(created._id),
        message: "Thank you for reaching out. Your message has been received.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your message right now. Please try again or email salman.nizam@coderlala.com directly.",
      },
      { status: 500 }
    );
  }
}
