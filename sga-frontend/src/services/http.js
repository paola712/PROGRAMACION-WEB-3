import { db } from './storage.js';

const BASE = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:4000/api`;

// Cliente HTTP único: agrega el token y normaliza los errores
export async function http(path, { method = 'GET', body } = {}) {
  const token = db.get('token');
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw Object.assign(new Error('No se pudo conectar con el servidor'), { data: {} });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) { db.set('token', null); db.set('session', null); window.location.href = '/login'; }
    throw Object.assign(new Error(data.message || 'Error en el servidor'), { status: res.status, data });
  }
  return data;
}
