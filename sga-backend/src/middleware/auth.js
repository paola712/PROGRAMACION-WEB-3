import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/index.js';

export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Verifica el token JWT y que el usuario siga activo
export const authenticate = asyncHandler(async (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No autenticado' });
  let payload;
  try { payload = jwt.verify(token, env.jwtSecret); } catch { return res.status(401).json({ message: 'Sesión vencida o token inválido' }); }
  const u = await User.findByPk(payload.id);
  if (!u || !u.activo) return res.status(401).json({ message: 'Usuario no disponible' });
  req.user = { id: u.id, username: u.username, nombre: u.nombre, rol: u.rol };
  next();
});

// Permisos por rol
export const authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user.rol) ? next() : res.status(403).json({ message: 'No tienes permiso para esta acción' });

export const errorHandler = (err, req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Error interno del servidor' });
};
