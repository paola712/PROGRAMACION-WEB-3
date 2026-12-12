import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../../components/auth/AuthShell.jsx';
import PasswordInput from '../../components/common/PasswordInput.jsx';
import PasswordStrength from '../../components/common/PasswordStrength.jsx';
import FormField from '../../components/common/FormField.jsx';
import { register } from '../../services/authService.js';
import { validateForm, PATTERNS } from '../../utils/validators.js';
import { getStrength } from '../../utils/passwordStrength.js';

const FIELDS = [
  { name: 'nombre', label: 'Nombre completo', required: true, pattern: PATTERNS.letters, patternMsg: 'Solo letras', minLength: 3 },
  { name: 'username', label: 'Usuario', required: true, pattern: PATTERNS.username, patternMsg: '4-20 caracteres: letras, números o _' },
  { name: 'email', label: 'Correo', type: 'email', required: true },
];

export default function Register() {
  const nav = useNavigate();
  const [v, setV] = useState({ nombre: '', username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const err = validateForm(FIELDS, v);
    if (getStrength(v.password).level === 'weak' || !v.password) err.password = 'La contraseña es débil: usa al menos nivel intermedio';
    if (v.password !== v.confirm) err.confirm = 'Las contraseñas no coinciden';
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await register({ nombre: v.nombre, username: v.username, email: v.email, password: v.password });
      nav('/login');
    } catch (e) { setMsg(e.message); if (e.data?.errors) setErrors(e.data.errors); }
  };

  return (
    <AuthShell title="Crear cuenta" subtitle="Registra un nuevo usuario">
      {msg && <div className="alert alert-danger py-2">{msg}</div>}
      <form onSubmit={submit} noValidate>
        {FIELDS.map((f) => <FormField key={f.name} field={f} value={v[f.name]} error={errors[f.name]} onChange={(n, val) => setV({ ...v, [n]: val })} />)}
        <div className="mb-3">
          <label className="form-label fw-semibold">Contraseña <span className="text-danger">*</span></label>
          <PasswordInput value={v.password} onChange={(p) => setV({ ...v, password: p })} invalid={!!errors.password} />
          {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
          <PasswordStrength password={v.password} />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">Confirmar contraseña <span className="text-danger">*</span></label>
          <PasswordInput id="confirm" value={v.confirm} onChange={(p) => setV({ ...v, confirm: p })} invalid={!!errors.confirm} placeholder="Repite la contraseña" />
          {errors.confirm && <div className="text-danger small mt-1">{errors.confirm}</div>}
        </div>
        <button className="btn btn-primary w-100">Registrarme</button>
      </form>
      <div className="text-center mt-3 small">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></div>
    </AuthShell>
  );
}
