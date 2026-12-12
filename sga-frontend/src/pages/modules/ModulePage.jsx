import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { MODULES } from '../../config/modules.js';
import { crudService } from '../../services/crudService.js';
import { validateForm } from '../../utils/validators.js';
import FormField from '../../components/common/FormField.jsx';
import ConfirmModal from '../../components/common/ConfirmModal.jsx';

// Pantalla CRUD genérica con eliminación lógica (el registro pasa a "Inactivo" y se puede restaurar)
export default function ModulePage() {
  const { key } = useParams();
  const mod = MODULES[key];
  if (!mod) return <Navigate to="/" replace />;
  return <Crud key={key} mod={mod} name={key} />;
}

function Crud({ mod, name }) {
  const svc = useMemo(() => crudService(name), [name]);
  const [data, setData] = useState([]);
  const [tick, setTick] = useState(0);
  const [apiError, setApiError] = useState('');
  const [search, setSearch] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  const [editing, setEditing] = useState(null); // null | {} (nuevo) | registro
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    svc.list(showInactive).then((r) => { setData(r); setApiError(''); }).catch((e) => setApiError(e.message));
  }, [svc, showInactive, tick]);

  const rows = data.filter((r) => JSON.stringify(Object.values(r)).toLowerCase().includes(search.toLowerCase()));
  const cols = mod.fields.slice(0, 5);
  const reload = () => setTick((n) => n + 1);
  const run = async (fn) => { try { await fn(); reload(); } catch (e) { setApiError(e.message); } };

  const open = (row) => { setEditing(row); setValues(row.id ? row : {}); setErrors({}); setApiError(''); };
  const save = async (e) => {
    e.preventDefault();
    const err = validateForm(mod.fields, values);
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      editing.id ? await svc.update(editing.id, values) : await svc.create(values);
      setEditing(null); reload();
    } catch (ex) { setErrors(ex.data?.errors || {}); setApiError(ex.message); }
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h3 className="fw-bold text-primary mb-0"><i className={`bi bi-${mod.icon}`} /> {mod.title}</h3>
        <button className="btn btn-primary" onClick={() => open({})}><i className="bi bi-plus-lg" /> Nuevo</button>
      </div>
      {apiError && !editing && <div className="alert alert-danger py-2">{apiError}</div>}
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="row g-2 mb-3">
            <div className="col-md-6"><input className="form-control" placeholder="Buscar..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            <div className="col-md-6 d-flex align-items-center">
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="inact" checked={showInactive} onChange={(e) => setShowInactive(e.target.checked)} />
                <label className="form-check-label" htmlFor="inact">Mostrar eliminados</label>
              </div>
            </div>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead><tr><th>#</th>{cols.map((c) => <th key={c.name}>{c.label}</th>)}<th>Estado</th><th className="text-end">Acciones</th></tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.id} className={r.activo ? '' : 'table-secondary text-muted'}>
                    <td>{i + 1}</td>
                    {cols.map((c) => <td key={c.name}>{r[c.name]}</td>)}
                    <td><span className={`badge ${r.activo ? 'bg-primary' : 'bg-secondary'}`}>{r.activo ? 'Activo' : 'Inactivo'}</span></td>
                    <td className="text-end text-nowrap">
                      {r.activo ? (
                        <>
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={() => open(r)} aria-label="Editar"><i className="bi bi-pencil" /></button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => setToDelete(r)} aria-label="Eliminar"><i className="bi bi-trash" /></button>
                        </>
                      ) : (
                        <button className="btn btn-sm btn-outline-success" onClick={() => run(() => svc.restore(r.id))}><i className="bi bi-arrow-counterclockwise" /> Restaurar</button>
                      )}
                    </td>
                  </tr>
                ))}
                {!rows.length && <tr><td colSpan={cols.length + 3} className="text-center text-muted py-4">No hay registros. Usa “Nuevo” para agregar el primero.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {editing && (
        <div className="modal-backdrop-custom d-flex align-items-start justify-content-center p-3">
          <form className="card shadow w-100 mt-4" style={{ maxWidth: 520 }} onSubmit={save} noValidate>
            <div className="card-header bg-navy text-white fw-semibold">{editing.id ? 'Editar' : 'Nuevo'} registro</div>
            <div className="card-body">
              {apiError && <div className="alert alert-danger py-2">{apiError}</div>}
              {mod.fields.map((f) => <FormField key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(n, v) => setValues({ ...values, [n]: v })} />)}
            </div>
            <div className="card-footer d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-light" onClick={() => setEditing(null)}>Cancelar</button>
              <button className="btn btn-primary">Guardar</button>
            </div>
          </form>
        </div>
      )}
      <ConfirmModal show={!!toDelete} title="Eliminar registro" message="El registro pasará a estado Inactivo. Podrás restaurarlo cuando quieras."
        onCancel={() => setToDelete(null)} onConfirm={() => { const id = toDelete.id; setToDelete(null); run(() => svc.remove(id)); }} />
    </>
  );
}
