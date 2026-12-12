import { http } from './http.js';

// CRUD genérico contra la API. remove = eliminación lógica en el servidor.
export const crudService = (name) => ({
  list: (all = false) => http(`/${name}${all ? '?all=1' : ''}`),
  create: (data) => http(`/${name}`, { method: 'POST', body: data }),
  update: (id, data) => http(`/${name}/${id}`, { method: 'PUT', body: data }),
  remove: (id) => http(`/${name}/${id}`, { method: 'DELETE' }),
  restore: (id) => http(`/${name}/${id}/restore`, { method: 'PATCH' }),
});
