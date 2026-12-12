import { useEffect, useState } from 'react';
import { portal } from '../../services/adminService.js';
import { useClientData } from './useClientData.js';
import { validateForm } from '../../utils/validators.js';
import FormField from '../../components/common/FormField.jsx';

const BADGE = { Pendiente: 'warning', Confirmada: 'success', Cancelada: 'secondary' };

export default function ClientReservations() {
  const { reservas, error, reload } = useClientData();
  const [paquetes, setPaquetes] = useState([]);
  const [apiError, setApiError] = useState('');
  useEffect(() => { portal.paquetes().then(setPaquetes).catch((e) => setApiError(e.message)); }, []);
  const [v, setV] = useState({});
  const [errors, setErrors] = useState({});
  const [ok, setOk] = useState(false);

  const FIELDS = [
    { name: 'evento', label: 'Nombre o tipo de evento', required: true, minLength: 3 },
    { name: 'fecha', label: 'Fecha del evento', type: 'date', required: true },
    { name: 'paquete', label: 'Paquete', type: 'select', options: paquetes.map((p) => p.nombre), required: true },
  ];

  const submit = async (e) => {
    e.preventDefault();
    const err = validateForm(FIELDS, v);
    if (v.fecha && v.fecha < new Date().toISOString().slice(0, 10)) err.fecha = 'La fecha no puede ser pasada';
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await portal.solicitar({ evento: v.evento, fecha: v.fecha, paquete: v.paquete });
      setV({}); setOk(true); setApiError(''); reload();
    } catch (ex) { setErrors(ex.data?.errors || {}); setApiError(ex.message); }
  };

  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-journal-check" /> Mis reservas</h3>
      {(error || apiError) && <div className="alert alert-danger py-2">{error || apiError}</div>}
      <div className="row g-3">
        <div className="col-lg-4">
          <form className="card shadow-sm" onSubmit={submit} noValidate>
            <div className="card-header bg-navy text-white fw-semibold">Solicitar reserva</div>
            <div className="card-body">
              {ok && <div className="alert alert-success py-2">Solicitud enviada. Queda pendiente de confirmación.</div>}
              {FIELDS.map((f) => <FormField key={f.name} field={f} value={v[f.name]} error={errors[f.name]} onChange={(n, val) => { setOk(false); setV({ ...v, [n]: val }); }} />)}
              <button className="btn btn-primary w-100">Enviar solicitud</button>
            </div>
          </form>
        </div>
        <div className="col-lg-8">
          <div className="card shadow-sm"><div className="card-body table-responsive">
            <table className="table align-middle">
              <thead><tr><th>Evento</th><th>Fecha</th><th>Monto</th><th>Estado</th></tr></thead>
              <tbody>
                {reservas.map((r) => <tr key={r.id}><td>{r.evento}</td><td>{r.fecha}</td><td>Bs {r.monto}</td><td><span className={`badge bg-${BADGE[r.estado]}`}>{r.estado}</span></td></tr>)}
                {!reservas.length && <tr><td colSpan={4} className="text-center text-muted py-4">Todavía no tienes reservas. Solicita la primera desde el formulario.</td></tr>}
              </tbody>
            </table>
          </div></div>
        </div>
      </div>
    </>
  );
}
