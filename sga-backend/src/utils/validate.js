const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Valida el body contra un esquema. Devuelve { errors, data } (data solo con campos del esquema).
export function validate(schema, body = {}) {
  const errors = {}, data = {};
  for (const [k, f] of Object.entries(schema)) {
    let v = body[k];
    if (typeof v === 'string') v = v.trim();
    if (v === undefined || v === null || v === '') {
      if (f.req) errors[k] = 'Este campo es obligatorio'; else data[k] = null;
      continue;
    }
    if (f.t === 'n') {
      const n = Number(v);
      if (Number.isNaN(n) || n < (f.min ?? 0)) errors[k] = `Debe ser un número ≥ ${f.min ?? 0}`; else data[k] = n;
      continue;
    }
    v = String(v);
    if (v.length > 255) errors[k] = 'Máximo 255 caracteres';
    else if (f.t === 'email' && !EMAIL.test(v)) errors[k] = 'Correo no válido';
    else if (f.t === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errors[k] = 'Fecha no válida';
    else if (f.t === 'time' && !/^\d{2}:\d{2}(:\d{2})?$/.test(v)) errors[k] = 'Hora no válida';
    else if (f.min && v.length < f.min) errors[k] = `Mínimo ${f.min} caracteres`;
    else if (f.pattern && !f.pattern.test(v)) errors[k] = f.msg || 'Formato no válido';
    else if (f.opts && !f.opts.includes(v)) errors[k] = 'Valor no permitido';
    else data[k] = v;
  }
  return { errors, data };
}
