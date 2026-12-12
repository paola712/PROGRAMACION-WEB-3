// Campo de formulario genérico (input / select) con mensaje de validación de Bootstrap
export default function FormField({ field, value, error, onChange }) {
  const cls = `form-${field.type === 'select' ? 'select' : 'control'} ${error ? 'is-invalid' : ''}`;
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">{field.label}{field.required && <span className="text-danger"> *</span>}</label>
      {field.type === 'select' ? (
        <select className={cls} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)}>
          <option value="">Seleccione...</option>
          {field.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input className={cls} type={field.type || 'text'} min={field.min} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)} />
      )}
      <div className="invalid-feedback">{error}</div>
    </div>
  );
}
