import { Link } from 'react-router-dom';
import { useClientData } from './useClientData.js';

export default function ClientHome() {
  const { user, reservas, pagos } = useClientData();
  const saldo = pagos.reduce((t, p) => t + Number(p.saldo || 0), 0);
  const proxima = [...reservas].filter((r) => r.estado !== 'Cancelada').sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
  return (
    <>
      <h3 className="fw-bold text-primary">Hola, {user.nombre}</h3>
      <p className="text-muted">Consulta tus reservas y pagos o solicita un nuevo servicio de amplificación.</p>
      <div className="row g-3 mb-4">
        <div className="col-md-4"><div className="card stat-card shadow-sm"><div className="card-body">
          <div className="text-muted">Reservas activas</div><div className="fs-2 fw-bold">{reservas.filter((r) => r.estado !== 'Cancelada').length}</div></div></div></div>
        <div className="col-md-4"><div className="card stat-card shadow-sm"><div className="card-body">
          <div className="text-muted">Próximo evento</div><div className="fs-5 fw-bold">{proxima ? `${proxima.evento} · ${proxima.fecha}` : 'Sin eventos'}</div></div></div></div>
        <div className="col-md-4"><div className="card stat-card shadow-sm"><div className="card-body">
          <div className="text-muted">Saldo pendiente</div><div className="fs-2 fw-bold">Bs {saldo}</div></div></div></div>
      </div>
      <Link to="/portal/reservas" className="btn btn-primary"><i className="bi bi-plus-lg" /> Solicitar una reserva</Link>
    </>
  );
}
