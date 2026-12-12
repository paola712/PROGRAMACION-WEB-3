import { useClientData } from './useClientData.js';

export default function ClientPayments() {
  const { pagos } = useClientData();
  const pagado = pagos.reduce((t, p) => t + Number(p.monto || 0), 0);
  const saldo = pagos.reduce((t, p) => t + Number(p.saldo || 0), 0);
  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-cash-coin" /> Mis pagos</h3>
      <div className="row g-3 mb-3">
        <div className="col-sm-6"><div className="card stat-card shadow-sm"><div className="card-body"><div className="text-muted">Total pagado</div><div className="fs-3 fw-bold">Bs {pagado}</div></div></div></div>
        <div className="col-sm-6"><div className="card stat-card shadow-sm"><div className="card-body"><div className="text-muted">Saldo pendiente</div><div className="fs-3 fw-bold">Bs {saldo}</div></div></div></div>
      </div>
      <div className="card shadow-sm"><div className="card-body table-responsive">
        <table className="table">
          <thead><tr><th>Fecha</th><th>Tipo</th><th>Monto</th><th>Saldo</th></tr></thead>
          <tbody>
            {pagos.map((p) => <tr key={p.id}><td>{p.fecha}</td><td>{p.tipo}</td><td>Bs {p.monto}</td><td>Bs {p.saldo}</td></tr>)}
            {!pagos.length && <tr><td colSpan={4} className="text-center text-muted py-4">No tienes pagos registrados.</td></tr>}
          </tbody>
        </table>
      </div></div>
    </>
  );
}
