import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import * as auth from '../controllers/authController.js';
import * as admin from '../controllers/adminController.js';
import * as portal from '../controllers/portalController.js';
import { crudFor } from '../controllers/crudController.js';
import { SCHEMAS } from '../models/schemas.js';

const r = Router();
const staff = authorize('admin', 'operador');

// Autenticación (públicas)
r.get('/auth/captcha', auth.captcha);
r.post('/auth/register', auth.register);
r.post('/auth/login', auth.login);
r.post('/auth/forgot', auth.forgot);
r.post('/auth/reset', auth.reset);
r.post('/auth/logout', authenticate, auth.logout);

// Administración (solo admin)
r.get('/users', authenticate, authorize('admin'), admin.listUsers);
r.patch('/users/:id', authenticate, authorize('admin'), admin.updateUser);
r.get('/logs', authenticate, authorize('admin'), admin.listLogs);

// Panel del personal
r.get('/stats/dashboard', authenticate, staff, admin.dashboard);

// Portal del cliente
r.get('/portal/paquetes', authenticate, authorize('cliente'), portal.paquetes);
r.get('/portal/reservas', authenticate, authorize('cliente'), portal.misReservas);
r.get('/portal/pagos', authenticate, authorize('cliente'), portal.misPagos);
r.post('/portal/reservas', authenticate, authorize('cliente'), portal.solicitarReserva);

// CRUD de los 8 módulos (admin y operador)
for (const name of Object.keys(SCHEMAS)) {
  const c = crudFor(name);
  r.get(`/${name}`, authenticate, staff, c.list);
  r.post(`/${name}`, authenticate, staff, c.create);
  r.put(`/${name}/:id`, authenticate, staff, c.update);
  r.delete(`/${name}/:id`, authenticate, staff, c.remove);
  r.patch(`/${name}/:id/restore`, authenticate, staff, c.restore);
}
export default r;
