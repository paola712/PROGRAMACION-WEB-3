// Clasifica la contraseña en débil, intermedio o fuerte
export function getStrength(pw = '') {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (!pw) return { level: '', label: '', color: 'secondary', pct: 0 };
  if (score <= 2) return { level: 'weak', label: 'Débil', color: 'danger', pct: 33 };
  if (score <= 4) return { level: 'medium', label: 'Intermedia', color: 'warning', pct: 66 };
  return { level: 'strong', label: 'Fuerte', color: 'success', pct: 100 };
}
