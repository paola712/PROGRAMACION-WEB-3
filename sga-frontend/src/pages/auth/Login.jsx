import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import AuthShell from '../../components/auth/AuthShell.jsx';
import Captcha from '../../components/auth/Captcha.jsx';
import PasswordInput from '../../components/common/PasswordInput.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [captcha, setCaptcha] = useState({ id: '', text: '' });
  const [resetKey, setResetKey] = useState(0);
  const [error, setError] = useState('');
  const [until, setUntil] = useState(0);
  const [left, setLeft] = useState(0);

  // Cuenta regresiva del bloqueo
  useEffect(() => {
    if (!until) return;
    const t = setInterval(() => {
      const s = Math.ceil((until - Date.now()) / 1000);
      if (s <= 0) { setUntil(0); setError(''); clearInterval(t); } else setLeft(s);
    }, 500);
    return () => clearInterval(t);
  }, [until]);

  if (user) return <Navigate to="/" replace />;
  const locked = until > Date.now();

  const submit = async (e) => {
    e.preventDefault();
    if (locked) return;
    if (!form.username.trim() || !form.password) return setError('Ingresa usuario y contraseña');
    if (!captcha.text.trim()) return setError('Escribe el código del CAPTCHA');
    try {
      await login({ username: form.username.trim(), password: form.password, captchaId: captcha.id, captcha: captcha.text });
      nav('/');
    } catch (err) {
      setResetKey((k) => k + 1);
      setError(err.message);
      if (err.data?.retryAfter) setUntil(Date.now() + err.data.retryAfter * 1000);
    }
  };

  return (
    <AuthShell title="Iniciar sesión" subtitle="Ingresa tus credenciales para continuar">
      {error && <div className="alert alert-danger py-2">{error}</div>}
      {locked && <div className="alert alert-warning py-2"><i className="bi bi-lock-fill" /> Intenta nuevamente en <b>{left || '...'} s</b></div>}
      <form onSubmit={submit} noValidate>
        <div className="mb-3">
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-person" /></span>
            <input className="form-control" placeholder="Usuario" value={form.username} disabled={locked}
              onChange={(e) => setForm({ ...form, username: e.target.value })} autoComplete="username" />
          </div>
        </div>
        <div className="mb-3"><PasswordInput value={form.password} onChange={(v) => setForm({ ...form, password: v })} autoComplete="current-password" /></div>
        <div className="mb-3"><Captcha onChange={setCaptcha} resetKey={resetKey} /></div>
        <button className="btn btn-primary w-100" disabled={locked}>Ingresar</button>
      </form>
      <div className="d-flex justify-content-between mt-3 small">
        <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
        <Link to="/registro">Crear cuenta</Link>
      </div>
    </AuthShell>
  );
}
