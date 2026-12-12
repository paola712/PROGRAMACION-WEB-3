import { http } from './http.js';

// La bitácora la registra el servidor (con IP real y navegador); aquí solo se consulta.
export const getLogs = (q = '') => http(`/logs${q ? `?q=${encodeURIComponent(q)}` : ''}`);
