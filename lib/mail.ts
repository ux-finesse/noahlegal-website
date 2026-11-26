import nodemailer from "nodemailer";

/**
 * Sends the website's form emails (contact enquiries, newsletter sign-ups).
 *
 * 1. SMTP (preferred): sends through the firm's own mailbox on the cPanel mail server.
 *    Needs SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO_EMAIL (SMTP_PORT defaults to 465).
 * 2. Resend: used instead when RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL are set.
 * 3. Neither set: the email is only written to the server log, so nothing breaks while testing.
 *
 * replyTo lets the firm press "Reply" and answer the visitor directly.
 */
export async function sendMail(subject: string, text: string, replyTo?: string): Promise<void> {
  const to = process.env.CONTACT_TO_EMAIL;
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;

  if (SMTP_HOST && SMTP_USER && SMTP_PASS && to) {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // 465 = SSL; 587 = STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({ from: `"NOAH LEGAL website" <${SMTP_USER}>`, to, subject, text, replyTo });
    console.info(`[mail] sent via ${SMTP_HOST} to ${to}: ${subject}`);
    return;
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (key && from && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, reply_to: replyTo }),
    });
    if (!res.ok) throw new Error(`Resend error ${res.status}`);
    return;
  }

  console.info(`[mail] (not configured) ${subject}\n${text}`);
}

export const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length < 200;
export const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
