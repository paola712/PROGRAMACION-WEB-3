import { Sequelize } from 'sequelize';
import mysql from 'mysql2/promise';
import { env } from './env.js';

const { db } = env;
// Bases en la nube (TiDB, Railway, etc.) exigen conexión cifrada
const ssl = db.ssl ? { minVersion: 'TLSv1.2', rejectUnauthorized: db.ssl !== 'insecure' } : undefined;

// Crea la base de datos si no existe (útil con XAMPP). En la nube normalmente ya existe.
export async function ensureDatabase() {
  if (db.dialect !== 'mysql') return;
  try {
    const c = await mysql.createConnection({ host: db.host, port: db.port, user: db.user, password: db.pass, ssl });
    await c.query(`CREATE DATABASE IF NOT EXISTS \`${db.name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await c.end();
  } catch (e) {
    if (!ssl) throw e; // en local se muestra el error
    console.warn('No se pudo crear la base (normal en la nube), se usará la existente:', e.message);
  }
}

export const sequelize = db.dialect === 'sqlite'
  ? new Sequelize({ dialect: 'sqlite', storage: db.storage, logging: false })
  : new Sequelize(db.name, db.user, db.pass, { host: db.host, port: db.port, dialect: 'mysql', logging: false, dialectOptions: ssl ? { ssl } : {} });