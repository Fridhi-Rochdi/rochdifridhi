import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return String(value || "").trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const name = clean(payload.name, 120);
    const email = clean(payload.email, 180).toLowerCase();
    const subject = clean(payload.subject, 160);
    const message = clean(payload.message, 3000);

    if (!name || !email || !subject || !message || !emailPattern.test(email)) {
      return NextResponse.json({ message: "Invalid contact payload." }, { status: 400 });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE !== "false";
    const recipient = process.env.CONTACT_TO || smtpUser;

    if (!smtpUser || !smtpPass || !recipient) {
      return NextResponse.json({ message: "Email service is not configured." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"Portfolio Rochdi" <${smtpUser}>`,
      to: recipient,
      replyTo: `"${name.replace(/"/g, "'")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [`Nom: ${name}`, `Email: ${email}`, `Sujet: ${subject}`, "", message].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
          <h2>Nouveau message depuis le portfolio</h2>
          <p><strong>Nom:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Sujet:</strong> ${safeSubject}</p>
          <div style="margin-top:16px;padding:16px;border-left:4px solid #2563eb;background:#f6f8fb">
            ${safeMessage}
          </div>
        </div>
      `
    });

    return NextResponse.json({ message: "Message sent." });
  } catch (error) {
    console.error("Contact email failed", error);
    return NextResponse.json({ message: "Unable to send message." }, { status: 500 });
  }
}
