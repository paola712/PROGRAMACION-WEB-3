import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

// Devuelve true si se envió el correo; false si no hay SMTP configurado o falló.
export async function sendMail(to, subject, text) {
  if (!env.smtp.host) return false;
  try {
    const t = nodemailer.createTransport({ host: env.smtp.host, port: env.smtp.port, auth: { user: env.smtp.user, pass: env.smtp.pass } });
    await t.sendMail({ from: env.smtp.from, to, subject, text });
    return true;
  } catch (e) { console.error('Error enviando correo:', e.message); return false; }
}
