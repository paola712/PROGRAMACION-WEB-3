import { NavLink } from 'react-router-dom';
import { MODULES } from '../../config/modules.js';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const link = (to, icon, text) => (
    <li className="nav-item" key={to}>
      <NavLink to={to} end={to === '/'} onClick={onClose} className={({ isActive }) => `nav-link d-flex align-items-center gap-2 ${isActive ? 'active' : ''}`}>
        <i className={`bi bi-${icon}`} /> {text}
      </NavLink>
    </li>
  );
  return (
    <aside className={`sidebar p-3 ${open ? 'open' : ''}`}>
      <div className="d-flex align-items-center gap-2 text-white fw-bold fs-5 mb-4 px-2">
        <i className="bi bi-soundwave fs-3" /> SIGAE
      </div>
      <ul className="nav flex-column gap-1">
        {link('/', 'speedometer2', 'Inicio')}
        {user.rol === 'cliente' && (
          <>
            {link('/portal/paquetes', 'box-seam', 'Paquetes')}
            {link('/portal/reservas', 'journal-check', 'Mis reservas')}
            {link('/portal/pagos', 'cash-coin', 'Mis pagos')}
          </>
        )}
        {user.rol !== 'cliente' && Object.entries(MODULES).map(([k, m]) => link(`/m/${k}`, m.icon, m.menu))}
        {user.rol !== 'cliente' && link('/reportes', 'bar-chart-line', 'Reportes y consultas')}
        {user.rol === 'admin' && (
          <>
            <li className="text-uppercase small text-info mt-3 mb-1 px-2">Administración</li>
            {link('/usuarios', 'person-gear', 'Usuarios')}
            {link('/bitacora', 'clock-history', 'Bitácora de acceso')}
          </>
        )}
      </ul>
    </aside>
  );
}
