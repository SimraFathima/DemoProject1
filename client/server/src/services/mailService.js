import nodemailer from 'nodemailer';

const transporter = process.env.SMTP_HOST ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === 'true',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
}) : null;

export async function notifyContact(message) {
  if (!transporter || !process.env.CONTACT_RECIPIENT) return;
  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
    to: process.env.CONTACT_RECIPIENT,
    replyTo: message.email,
    subject: `[Portfolio] ${message.subject}`,
    text: `${message.name} <${message.email}>\n\n${message.message}`,
  });
}