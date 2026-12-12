// Valida un campo según su configuración. Devuelve '' si es válido.
export function validateField(f, value) {
  const v = (value ?? '').toString().trim();
  if (f.required && !v) return 'Este campo es obligatorio';
  if (!v) return '';
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Correo no válido';
  if (f.type === 'number' && (isNaN(v) || Number(v) < (f.min ?? 0))) return `Debe ser un número ≥ ${f.min ?? 0}`;
  if (f.pattern && !f.pattern.test(v)) return f.patternMsg || 'Formato no válido';
  if (f.minLength && v.length < f.minLength) return `Mínimo ${f.minLength} caracteres`;
  if (f.maxLength && v.length > f.maxLength) return `Máximo ${f.maxLength} caracteres`;
  return '';
}

export function validateForm(fields, values) {
  const errors = {};
  fields.forEach((f) => {
    const e = validateField(f, values[f.name]);
    if (e) errors[f.name] = e;
  });
  return errors;
}

export const PATTERNS = {
  phone: /^[67]\d{7}$/, // celular boliviano
  letters: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.]+$/,
  username: /^[a-zA-Z0-9_]{4,20}$/,
};
