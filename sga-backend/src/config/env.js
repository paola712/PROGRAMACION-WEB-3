import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    dialect: process.env.DB_DIALECT || 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    pass: process.env.DB_PASS || '',
    name: process.env.DB_NAME || 'sigae',
    ssl: process.env.DB_SSL || '',          // ← línea nueva
    storage: process.env.DB_STORAGE || ':memory:',
  },
  jwtSecret: process.env.JWT_SECRET || 'dev_secret_cambiar',
  jwtExpires: process.env.JWT_EXPIRES || '2h',
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(','),
  maxAttempts: Number(process.env.MAX_ATTEMPTS) || 3,
  lockMinutes: Number(process.env.LOCK_MINUTES) || 1,
  smtp: { host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT) || 587, user: process.env.SMTP_USER, pass: process.env.SMTP_PASS, from: process.env.SMTP_FROM || 'SIGAE <no-reply@sigae.com>' },
};