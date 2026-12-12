import { useCallback, useEffect, useState } from 'react';
import { portal } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';

// Reservas y pagos del cliente en sesión (el servidor ya filtra por usuario)
export function useClientData() {
  const { user } = useAuth();
  const [reservas, setReservas] = useState([]);
  const [pagos, setPagos] = useState([]);
  const [error, setError] = useState('');
  const reload = useCallback(() => {
    Promise.all([portal.reservas(), portal.pagos()])
      .then(([r, p]) => { setReservas(r); setPagos(p); setError(''); })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(reload, [reload]);
  return { user, reservas, pagos, error, reload };
}
