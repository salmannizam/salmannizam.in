import nodemailer from "nodemailer";

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_NOTIFY_EMAIL
  );
}

export async function sendContactNotification(payload: {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  if (!isSmtpConfigured()) return false;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const lines = [
      `New inquiry received via salmannizam.in`,
      ``,
      `Name: ${payload.fullName}`,
      `Email: ${payload.email}`,
      payload.company ? `Company: ${payload.company}` : null,
      payload.phone ? `Phone: ${payload.phone}` : null,
      `Subject: ${payload.subject}`,
      ``,
      `Message:`,
      payload.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_NOTIFY_EMAIL,
      replyTo: payload.email,
      subject: `[salmannizam.in] ${payload.subject}`,
      text: lines,
    });

    return true;
  } catch (err) {
    console.error("SMTP notification error:", err);
    return false;
  }
}
