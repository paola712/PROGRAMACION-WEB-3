import { useEffect, useState } from 'react';
import { MODULES } from '../../config/modules.js';
import { crudService } from '../../services/crudService.js';
import { countBy } from '../../utils/stats.js';
import { exportPdf } from '../../utils/pdf.js';
import ChartCard from '../../components/common/ChartCard.jsx';

export default function Reports() {
  const [key, setKey] = useState('reservas');
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  const mod = MODULES[key];
  const columns = mod.fields.map((f) => ({ label: f.label, name: f.name }));
  const groupField = mod.fields.find((f) => f.type === 'select')?.name;

  useEffect(() => {
    crudService(key).list().then((r) => { setRows(r); setError(''); }).catch((e) => setError(e.message));
  }, [key]);

  return (
    <>
      <h3 className="fw-bold text-primary mb-3"><i className="bi bi-bar-chart-line" /> Reportes y consultas</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card shadow-sm mb-3"><div className="card-body row g-2 align-items-center">
        <div className="col-md-6">
          <select className="form-select" value={key} onChange={(e) => setKey(e.target.value)}>
            {Object.entries(MODULES).map(([k, m]) => <option key={k} value={k}>{m.menu}</option>)}
          </select>
        </div>
        <div className="col-md-6 text-md-end">
          <button className="btn btn-primary" onClick={() => exportPdf(mod.title, columns, rows, `reporte-${key}.pdf`)}>
            <i className="bi bi-file-earmark-pdf" /> Descargar PDF
          </button>
        </div>
      </div></div>
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="card shadow-sm h-100"><div className="card-body">
            <h6 className="text-primary fw-bold">{mod.title} ({rows.length})</h6>
            <div className="table-responsive"><table className="table table-sm">
              <thead><tr>{columns.map((c) => <th key={c.name}>{c.label}</th>)}</tr></thead>
              <tbody>{rows.map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.name}>{r[c.name]}</td>)}</tr>)}</tbody>
            </table></div>
          </div></div>
        </div>
        <div className="col-lg-5">
          {groupField ? <ChartCard title={`Total por ${mod.fields.find((f) => f.name === groupField).label.toLowerCase()}`} data={countBy(rows, groupField)} />
            : <div className="alert alert-info">Este módulo no tiene un campo para graficar.</div>}
        </div>
      </div>
    </>
  );
}
