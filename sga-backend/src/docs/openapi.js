import { SCHEMAS } from '../models/schemas.js';

// Documentación OpenAPI (Swagger). Los 8 módulos CRUD se generan desde sus esquemas.
const TP = { s: 'string', email: 'string', date: 'string', time: 'string', n: 'number' };
const body = (sc) => ({ type: 'object', properties: Object.fromEntries(Object.entries(sc).map(([k, f]) => [k, {
  type: TP[f.t], ...(f.t === 'email' ? { format: 'email' } : {}), ...(f.t === 'date' ? { format: 'date' } : {}), ...(f.opts ? { enum: f.opts } : {}) }])),
  required: Object.entries(sc).filter(([, f]) => f.req).map(([k]) => k) });
const json = (schema) => ({ required: true, content: { 'application/json': { schema } } });
const obj = (props) => ({ type: 'object', properties: Object.fromEntries(props.map((p) => [p, { type: 'string' }])) });
const sec = [{ bearerAuth: [] }];
const id = { name: 'id', in: 'path', required: true, schema: { type: 'integer' } };
const ok = { 200: { description: 'OK' }, 401: { description: 'No autenticado' }, 403: { description: 'Sin permiso' } };

const paths = {
  '/auth/captcha': { get: { tags: ['Autenticación'], summary: 'Genera un CAPTCHA (id + imagen)', responses: { 200: { description: 'OK' } } } },
  '/auth/register': { post: { tags: ['Autenticación'], summary: 'Registrar usuario (valida nivel de contraseña; se guarda cifrada con bcrypt)', requestBody: json(obj(['nombre', 'username', 'email', 'password'])), responses: { 201: { description: 'Creado' }, 400: { description: 'Datos no válidos' }, 409: { description: 'Duplicado' } } } },
  '/auth/login': { post: { tags: ['Autenticación'], summary: 'Iniciar sesión (CAPTCHA + máximo 3 intentos, luego bloqueo temporal)', requestBody: json(obj(['username', 'password', 'captchaId', 'captcha'])), responses: { 200: { description: 'Token JWT' }, 401: { description: 'Credenciales incorrectas' }, 423: { description: 'Bloqueado temporalmente' } } } },
  '/auth/logout': { post: { tags: ['Autenticación'], summary: 'Cerrar sesión (registra salida en la bitácora)', security: sec, responses: ok } },
  '/auth/forgot': { post: { tags: ['Autenticación'], summary: 'Solicitar código de recuperación por correo', requestBody: json(obj(['email'])), responses: { 200: { description: 'OK' } } } },
  '/auth/reset': { post: { tags: ['Autenticación'], summary: 'Cambiar contraseña con el código recibido', requestBody: json(obj(['email', 'code', 'password'])), responses: { 200: { description: 'OK' }, 400: { description: 'Código inválido' } } } },
  '/users': { get: { tags: ['Administración'], summary: 'Listar usuarios (admin)', security: sec, responses: ok } },
  '/users/{id}': { patch: { tags: ['Administración'], summary: 'Cambiar rol o activar/desactivar usuario (admin)', security: sec, parameters: [id], requestBody: json({ type: 'object', properties: { rol: { type: 'string', enum: ['admin', 'operador', 'cliente'] }, activo: { type: 'boolean' } } }), responses: ok } },
  '/logs': { get: { tags: ['Administración'], summary: 'Bitácora de acceso: usuario, ip, evento, browser, fecha y hora (admin)', security: sec, parameters: [{ name: 'q', in: 'query', schema: { type: 'string' } }], responses: ok } },
  '/stats/dashboard': { get: { tags: ['Estadísticas'], summary: 'Totales y datos para gráficos', security: sec, responses: ok } },
  '/portal/paquetes': { get: { tags: ['Portal del cliente'], summary: 'Paquetes disponibles', security: sec, responses: ok } },
  '/portal/reservas': {
    get: { tags: ['Portal del cliente'], summary: 'Mis reservas', security: sec, responses: ok },
    post: { tags: ['Portal del cliente'], summary: 'Solicitar una reserva', security: sec, requestBody: json(obj(['evento', 'fecha', 'paquete'])), responses: { 201: { description: 'Creada' }, 400: { description: 'Datos no válidos' } } },
  },
  '/portal/pagos': { get: { tags: ['Portal del cliente'], summary: 'Mis pagos y saldo', security: sec, responses: ok } },
};
for (const [name, sc] of Object.entries(SCHEMAS)) {
  const tags = [name.charAt(0).toUpperCase() + name.slice(1)];
  paths[`/${name}`] = {
    get: { tags, summary: `Listar ${name}`, security: sec, parameters: [{ name: 'all', in: 'query', schema: { type: 'string', enum: ['1'] }, description: '1 = incluir eliminados (lógicos)' }], responses: ok },
    post: { tags, summary: `Crear en ${name}`, security: sec, requestBody: json(body(sc)), responses: { 201: { description: 'Creado' }, 400: { description: 'Datos no válidos' } } },
  };
  paths[`/${name}/{id}`] = {
    put: { tags, summary: `Editar en ${name}`, security: sec, parameters: [id], requestBody: json(body(sc)), responses: ok },
    delete: { tags, summary: `Eliminación lógica en ${name} (activo = false)`, security: sec, parameters: [id], responses: ok },
  };
  paths[`/${name}/{id}/restore`] = { patch: { tags, summary: `Restaurar registro de ${name}`, security: sec, parameters: [id], responses: ok } };
}

export const openapi = {
  openapi: '3.0.3',
  info: { title: 'API SIGAE', version: '1.0.0', description: 'Sistema Integral de Gestión de Amplificación para Eventos' },
  servers: [{ url: '/api' }],
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths,
};
