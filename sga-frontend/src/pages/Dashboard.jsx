import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MODULES } from '../config/modules.js';
import { getDashboard } from '../services/adminService.js';
import ChartCard from '../components/common/ChartCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [d, setD] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { getDashboard().then(setD).catch((e) => setError(e.message)); }, []);
  const stats = ['clientes', 'eventos', 'reservas', 'equipos'];
  return (
    <>
      <h3 className="fw-bold text-primary">Bienvenido, {user.nombre}</h3>
      <p className="text-muted">Resumen general de la operación.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3 mb-4">
        {stats.map((k) => (
          <div className="col-6 col-xl-3" key={k}>
            <Link to={`/m/${k}`} className="text-decoration-none">
              <div className="card stat-card shadow-sm"><div className="card-body">
                <i className={`bi bi-${MODULES[k].icon} text-primary fs-4`} />
                <div className="fs-2 fw-bold text-dark">{d ? d.counts[k] : '–'}</div>
                <div className="text-muted">{MODULES[k].menu} activos</div>
              </div></div>
            </Link>
          </div>
        ))}
      </div>
      {d && (
        <div className="row g-3">
          <div className="col-lg-7"><ChartCard title="Eventos por tipo" data={d.eventosPorTipo} /></div>
          <div className="col-lg-5"><ChartCard title="Equipos por condición" data={d.equiposPorCondicion} type="doughnut" /></div>
        </div>
      )}
    </>
  );
}
