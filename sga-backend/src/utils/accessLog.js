import { AccessLog } from '../models/index.js';

const browserOf = (ua = '') =>
  /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Otro';

// Registra evento de acceso con IP real y navegador de la petición
export async function addLog(req, usuario, evento) {
  const ip = (req.ip || '').replace('::ffff:', '').replace('::1', '127.0.0.1');
  await AccessLog.create({ usuario, ip, evento, browser: browserOf(req.headers['user-agent']) });
}
