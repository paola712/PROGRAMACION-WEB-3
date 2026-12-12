import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { portal } from '../../services/adminService.js';

export default function ClientPackages() {
  const [paquetes, setPaquetes] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { portal.paquetes().then(setPaquetes).catch((e) => setError(e.message)); }, []);
  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-box-seam" /> Paquetes de amplificación</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3">
        {paquetes.map((p) => (
          <div className="col-md-6 col-xl-4" key={p.id}>
            <div className="card shadow-sm h-100"><div className="card-body d-flex flex-column">
              <h5 className="fw-bold text-primary">{p.nombre}</h5>
              <p className="text-muted flex-grow-1">{p.descripcion}</p>
              <div className="fs-4 fw-bold mb-3">Bs {p.precio}</div>
              <Link to="/portal/reservas" className="btn btn-outline-primary">Reservar</Link>
            </div></div>
          </div>
        ))}
        {!paquetes.length && !error && <div className="alert alert-info">Aún no hay paquetes disponibles.</div>}
      </div>
    </>
  );
}
