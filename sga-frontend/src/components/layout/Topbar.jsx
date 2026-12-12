import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="navbar bg-white border-bottom px-3 px-md-4">
      <button className="btn btn-outline-primary d-lg-none" onClick={onMenu} aria-label="Abrir menú"><i className="bi bi-list" /></button>
      <span className="navbar-text fw-semibold text-primary d-none d-md-block">Sistema Integral de Gestión de Amplificación para Eventos</span>
      <div className="d-flex align-items-center gap-3 ms-auto">
        <div className="text-end lh-sm">
          <div className="fw-semibold">{user.nombre}</div>
          <small className="text-muted text-capitalize">{user.rol}</small>
        </div>
        <button className="btn btn-primary btn-sm" onClick={async () => { await logout(); nav('/login'); }}>
          <i className="bi bi-box-arrow-right" /> Salir
        </button>
      </div>
    </nav>
  );
}
