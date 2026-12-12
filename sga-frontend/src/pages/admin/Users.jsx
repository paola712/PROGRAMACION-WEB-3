import { useEffect, useState } from 'react';
import { getUsers, updateUser } from '../../services/adminService.js';
import { useAuth } from '../../context/AuthContext.jsx';

// Administración de usuarios y permisos (rol). La baja es lógica.
export default function Users() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { getUsers().then(setUsers).catch((e) => setError(e.message)); }, []);
  const update = async (id, patch) => {
    try { await updateUser(id, patch); setUsers(users.map((u) => (u.id === id ? { ...u, ...patch } : u))); setError(''); }
    catch (e) { setError(e.message); }
  };
  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-person-gear" /> Usuarios y permisos</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="card shadow-sm"><div className="card-body table-responsive">
        <table className="table align-middle">
          <thead><tr><th>Usuario</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Activo</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td><td>{u.nombre}</td><td>{u.email}</td>
                <td><select className="form-select form-select-sm" value={u.rol} disabled={u.id === user.id} onChange={(e) => update(u.id, { rol: e.target.value })}>
                  <option value="admin">Administrador</option><option value="operador">Operador</option><option value="cliente">Cliente</option></select></td>
                <td><div className="form-check form-switch"><input className="form-check-input" type="checkbox" checked={u.activo} disabled={u.id === user.id} onChange={(e) => update(u.id, { activo: e.target.checked })} /></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></div>
    </>
  );
}
