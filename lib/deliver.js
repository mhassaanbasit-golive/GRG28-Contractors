import { renderLeadEmail } from '@/lib/lead-email';
import { sendSmtpMail } from '@/lib/smtp';

const DEFAULT_SMTP_HOST = 'smtp.gmail.com';
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_SMTP_USER = 'fitnessfreakspak@gmail.com';
const DEFAULT_RECIPIENTS = ['grg28contractors@gmail.com', 'hassaanbasitali@gmail.com'];

export async function deliverLead(kind, lead) {
  const host = process.env.SMTP_HOST || DEFAULT_SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || DEFAULT_SMTP_PORT);
  const user = process.env.SMTP_USER || DEFAULT_SMTP_USER;
  const pass = process.env.SMTP_PASS || '';
  const to = process.env.LEAD_TO_EMAILS
    ? process.env.LEAD_TO_EMAILS.split(',').map((s) => s.trim()).filter(Boolean)
    : DEFAULT_RECIPIENTS;

  const { subject, html, text, replyTo } = renderLeadEmail(kind, lead);

  if (!pass) {
    console.warn('[GRG deliver] SMTP_PASS env var is missing; email delivery skipped.', {
      kind,
      to,
      subject,
    });
    return { delivered: false, reason: 'SMTP_PASS_MISSING', to, subject };
  }

  try {
    const info = await sendSmtpMail({
      host,
      port,
      user,
      pass,
      fromName: 'GRG 28 Contractors',
      to,
      replyTo: replyTo || user,
      subject,
      text,
      html,
    });
    return {
      delivered: true,
      to: info.recipients,
      messageId: info.messageId,
    };
  } catch (err) {
    console.error('[GRG deliver] SMTP delivery error:', err?.message || err);
    return {
      delivered: false,
      reason: err?.message || 'SMTP_ERROR',
      to,
    };
  }
}
