import { getStrength } from '../../utils/passwordStrength.js';

export default function PasswordStrength({ password }) {
  const s = getStrength(password);
  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="progress strength-bar"><div className={`progress-bar bg-${s.color}`} style={{ width: `${s.pct}%` }} /></div>
      <small className={`text-${s.color}`}>Seguridad: {s.label}</small>
      <small className="d-block text-muted">Usa 8+ caracteres, mayúsculas, minúsculas, números y símbolos.</small>
    </div>
  );
}
