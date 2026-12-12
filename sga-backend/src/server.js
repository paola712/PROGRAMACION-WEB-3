import app from './app.js';
import { env } from './config/env.js';
import { sequelize, ensureDatabase } from './config/db.js';
import './models/index.js';
import { seed } from './seed.js';

try {
  await ensureDatabase();
  await sequelize.sync();
  await seed();
  app.listen(env.port, () => console.log(`API SIGAE en http://localhost:${env.port}  |  Swagger: http://localhost:${env.port}/api-docs`));
} catch (e) {
  console.error('No se pudo iniciar. ¿Está encendido MySQL en XAMPP?\n', e.message);
  process.exit(1);
}
