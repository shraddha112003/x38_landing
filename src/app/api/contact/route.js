import nodemailer from "nodemailer";

// SMTP settings come from .env.local (see .env.example).
//   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO_EMAIL

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim, cap length, and (for single-line fields) strip line breaks. */
const clean = (v, max, multiline = false) => {
  if (typeof v !== "string") return "";
  const s = v.trim().slice(0, max);
  return multiline ? s : s.replace(/[\r\n]+/g, " ");
};

const esc = (t) =>
  String(t).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

let transporter;
function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !process.env.CONTACT_TO_EMAIL) return null;
  if (!transporter) {
    const port = Number(SMTP_PORT) || 587;
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      // true for port 465 (implicit TLS); false for 587/25 (STARTTLS is negotiated automatically)
      secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
  }
  return transporter;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success, send nothing.
  if (body?.website) return Response.json({ ok: true });

  const name = clean(body?.name, 120);
  const email = clean(body?.email, 200);
  const phone = clean(body?.phone, 40);
  const subject = clean(body?.subject, 160);
  const message = clean(body?.message, 5000, true);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const tx = getTransporter();
  if (!tx) {
    console.error("[contact] SMTP is not configured: set SMTP_HOST and CONTACT_TO_EMAIL in .env.local");
    return Response.json({ error: "Email is not configured." }, { status: 503 });
  }

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Number", phone || "-"],
    ["Subject", subject || "-"],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#222">
      <h2 style="margin:0 0 12px">New website enquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#777;vertical-align:top">${k}</td><td>${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="white-space:pre-wrap;border-top:1px solid #eee;padding-top:12px;margin-top:12px">${esc(message)}</p>
    </div>`;

  try {
    await tx.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: { name, address: email },
      subject: subject ? `${subject} — from ${name}` : `New enquiry from ${name}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return Response.json({ error: "Could not send your message." }, { status: 502 });
  }
}
