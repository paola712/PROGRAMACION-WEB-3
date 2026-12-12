import { http } from './http.js';

export const getUsers = () => http('/users');
export const updateUser = (id, patch) => http(`/users/${id}`, { method: 'PATCH', body: patch });
export const getDashboard = () => http('/stats/dashboard');
export const portal = {
  paquetes: () => http('/portal/paquetes'),
  reservas: () => http('/portal/reservas'),
  pagos: () => http('/portal/pagos'),
  solicitar: (body) => http('/portal/reservas', { method: 'POST', body }),
};
