import { DataTypes as T } from 'sequelize';
import { sequelize } from '../config/db.js';
import { SCHEMAS } from './schemas.js';

export const User = sequelize.define('usuarios', {
  username: { type: T.STRING(30), allowNull: false, unique: true },
  nombre: { type: T.STRING(120), allowNull: false },
  email: { type: T.STRING(150), allowNull: false, unique: true },
  password: { type: T.STRING(100), allowNull: false }, // hash bcrypt
  rol: { type: T.ENUM('admin', 'operador', 'cliente'), allowNull: false, defaultValue: 'cliente' },
  activo: { type: T.BOOLEAN, defaultValue: true },
  resetHash: { type: T.STRING(100) },
  resetExpira: { type: T.DATE },
}, { tableName: 'usuarios' });

// Intentos fallidos de inicio de sesión por usuario (bloqueo temporal)
export const LoginAttempt = sequelize.define('intentos_login', {
  username: { type: T.STRING(30), primaryKey: true },
  intentos: { type: T.INTEGER, defaultValue: 0 },
  bloqueadoHasta: { type: T.DATE },
}, { tableName: 'intentos_login', timestamps: false });

// Bitácora: usuario, ip, evento, browser, fecha y hora
export const AccessLog = sequelize.define('bitacora_acceso', {
  usuario: { type: T.STRING(50), allowNull: false },
  ip: { type: T.STRING(60) },
  evento: { type: T.STRING(30), allowNull: false },
  browser: { type: T.STRING(40) },
  fecha: { type: T.DATE, defaultValue: T.NOW },
}, { tableName: 'bitacora_acceso', timestamps: false });

// Un modelo por módulo, generado desde su esquema. Todos tienen "activo" (eliminación lógica).
const TYPES = { s: T.STRING(255), email: T.STRING(150), date: T.DATEONLY, time: T.STRING(8), n: T.DOUBLE };
export const M = {};
for (const [name, schema] of Object.entries(SCHEMAS)) {
  const attrs = { activo: { type: T.BOOLEAN, defaultValue: true } };
  for (const [k, f] of Object.entries(schema)) attrs[k] = { type: TYPES[f.t], allowNull: !f.req };
  M[name] = sequelize.define(name, attrs, { tableName: name });
}
