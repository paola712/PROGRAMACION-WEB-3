import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { Op } from 'sequelize';
import { env } from '../config/env.js';
import { User, LoginAttempt } from '../models/index.js';
import { USER_SCHEMA } from '../models/schemas.js';
import { validate } from '../utils/validate.js';
import { getStrength } from '../utils/password.js';
import { createCaptcha, verifyCaptcha } from '../utils/captcha.js';
import { sendMail } from '../utils/mailer.js';
import { addLog } from '../utils/accessLog.js';
import { asyncHandler } from '../middleware/auth.js';

const publicUser = (u) => ({ id: u.id, username: u.username, nombre: u.nombre, email: u.email, rol: u.rol });

export const captcha = (req, res) => { const { id, image } = createCaptcha(); res.json({ id, image }); };

export const register = asyncHandler(async (req, res) => {
  const { errors, data } = validate(USER_SCHEMA, req.body);
  const { password = '' } = req.body;
  if (getStrength(password) === 'weak') errors.password = 'La contraseña es débil: usa al menos nivel intermedio';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Datos no válidos', errors });
  const dup = await User.findOne({ where: { [Op.or]: [{ username: data.username }, { email: data.email }] } });
  if (dup) return res.status(409).json({ message: 'El usuario o el correo ya están registrados' });
  await User.create({ ...data, password: await bcrypt.hash(password, 10), rol: 'cliente' });
  res.status(201).json({ message: 'Cuenta creada correctamente' });
});

export const login = asyncHandler(async (req, res) => {
  const { username = '', password = '', captchaId, captcha: captchaText } = req.body;
  const key = String(username).trim().toLowerCase();
  const [att] = await LoginAttempt.findOrCreate({ where: { username: key } });

  // 1) ¿está bloqueado?
  if (att.bloqueadoHasta) {
    const left = Math.ceil((new Date(att.bloqueadoHasta) - Date.now()) / 1000);
    if (left > 0) return res.status(423).json({ message: `Cuenta bloqueada temporalmente. Intenta de nuevo en ${left} segundos.`, retryAfter: left });
    await att.update({ intentos: 0, bloqueadoHasta: null });
  }
  // 2) CAPTCHA
  if (!verifyCaptcha(captchaId, captchaText)) return res.status(400).json({ message: 'CAPTCHA incorrecto o vencido' });
  // 3) credenciales
  const user = key ? await User.findOne({ where: { username: key, activo: true } }) : null;
  if (user && (await bcrypt.compare(password, user.password))) {
    await att.update({ intentos: 0, bloqueadoHasta: null });
    await addLog(req, user.username, 'ingreso');
    const token = jwt.sign({ id: user.id, rol: user.rol }, env.jwtSecret, { expiresIn: env.jwtExpires });
    return res.json({ token, user: publicUser(user) });
  }
  // 4) fallo: contar intentos y bloquear al llegar al máximo
  const intentos = att.intentos + 1;
  if (intentos >= env.maxAttempts) {
    await att.update({ intentos, bloqueadoHasta: new Date(Date.now() + env.lockMinutes * 60000) });
    await addLog(req, key || '(vacío)', 'bloqueo');
    const retryAfter = env.lockMinutes * 60;
    return res.status(423).json({ message: `Superaste los ${env.maxAttempts} intentos. Cuenta bloqueada temporalmente.`, retryAfter });
  }
  await att.update({ intentos });
  await addLog(req, key || '(vacío)', 'intento fallido');
  res.status(401).json({ message: `Usuario o contraseña incorrectos. Te quedan ${env.maxAttempts - intentos} intento(s).` });
});

export const logout = asyncHandler(async (req, res) => {
  await addLog(req, req.user.username, 'salida');
  res.json({ message: 'Sesión cerrada' });
});

// Recuperación: 1) se envía un código de 6 dígitos al correo (vence en 10 min)  2) código + nueva contraseña
export const forgot = asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = await User.findOne({ where: { email, activo: true } });
  let devCode;
  if (user) {
    const code = String(crypto.randomInt(100000, 1000000));
    await user.update({ resetHash: await bcrypt.hash(code, 10), resetExpira: new Date(Date.now() + 10 * 60000) });
    const sent = await sendMail(email, 'Código de recuperación SIGAE', `Tu código es ${code}. Vence en 10 minutos.`);
    if (!sent) { console.log(`[RECUPERACIÓN] código para ${email}: ${code}`); if (env.nodeEnv !== 'production') devCode = code; }
  }
  res.json({ message: 'Si el correo está registrado, enviamos un código de verificación.', devCode });
});

export const reset = asyncHandler(async (req, res) => {
  const { email = '', code = '', password = '' } = req.body;
  const user = await User.findOne({ where: { email: String(email).trim().toLowerCase(), activo: true } });
  const valid = user?.resetHash && user.resetExpira > new Date() && (await bcrypt.compare(String(code), user.resetHash));
  if (!valid) return res.status(400).json({ message: 'Código incorrecto o vencido' });
  if (getStrength(password) === 'weak') return res.status(400).json({ message: 'La nueva contraseña es débil' });
  await user.update({ password: await bcrypt.hash(password, 10), resetHash: null, resetExpira: null });
  await LoginAttempt.destroy({ where: { username: user.username } });
  await addLog(req, user.username, 'cambio de contraseña');
  res.json({ message: 'Contraseña actualizada' });
});
