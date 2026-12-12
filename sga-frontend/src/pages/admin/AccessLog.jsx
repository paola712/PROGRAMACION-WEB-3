import { useEffect, useState } from 'react';
import { getLogs } from '../../services/logService.js';

const BADGE = { ingreso: 'success', salida: 'secondary', 'intento fallido': 'warning', bloqueo: 'danger' };

export default function AccessLog() {
  const [q, setQ] = useState('');
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    const t = setTimeout(() => getLogs(q.trim()).then((r) => { setLogs(r); setError(''); }).catch((e) => setError(e.message)), 250);
    return () => clearTimeout(t);
  }, [q]);
  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-clock-history" /> Bitácora de acceso</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="card shadow-sm"><div className="card-body">
        <input className="form-control mb-3" placeholder="Filtrar por usuario o evento" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="table-responsive"><table className="table table-sm align-middle">
          <thead><tr><th>Usuario</th><th>IP</th><th>Evento</th><th>Navegador</th><th>Fecha y hora</th></tr></thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}><td>{l.usuario}</td><td>{l.ip}</td>
                <td><span className={`badge bg-${BADGE[l.evento] || 'primary'}`}>{l.evento}</span></td>
                <td>{l.browser}</td><td>{new Date(l.fecha).toLocaleString()}</td></tr>
            ))}
            {!logs.length && <tr><td colSpan={5} className="text-center text-muted py-4">Aún no hay accesos registrados.</td></tr>}
          </tbody>
        </table></div>
      </div></div>
    </>
  );
}
