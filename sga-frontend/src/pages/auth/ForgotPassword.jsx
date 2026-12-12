import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../../components/auth/AuthShell.jsx';
import PasswordInput from '../../components/common/PasswordInput.jsx';
import PasswordStrength from '../../components/common/PasswordStrength.jsx';
import { requestReset, confirmReset } from '../../services/authService.js';
import { getStrength } from '../../utils/passwordStrength.js';

// Flujo: 1) correo -> código de verificación  2) código + nueva contraseña
export default function ForgotPassword() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [pw, setPw] = useState('');
  const [devCode, setDevCode] = useState('');
  const [error, setError] = useState('');

  const send = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Correo no válido');
    try { const r = await requestReset(email.trim()); setError(''); setDevCode(r.devCode || ''); setStep(2); }
    catch (err) { setError(err.message); }
  };
  const confirm = async (e) => {
    e.preventDefault();
    if (getStrength(pw).level === 'weak' || !pw) return setError('La nueva contraseña es débil');
    try { await confirmReset({ email: email.trim(), code: code.trim(), password: pw }); nav('/login'); }
    catch (err) { setError(err.message); }
  };

  return (
    <AuthShell title="Recuperar contraseña" subtitle={step === 1 ? 'Te enviaremos un código de verificación a tu correo' : 'Ingresa el código y define tu nueva contraseña'}>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      {step === 1 ? (
        <form onSubmit={send} noValidate>
          <input className="form-control mb-3" type="email" placeholder="Correo registrado" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn btn-primary w-100">Enviar código</button>
        </form>
      ) : (
        <form onSubmit={confirm} noValidate>
          <div className="alert alert-info py-2 small">
            {devCode ? <>Modo desarrollo (sin correo configurado): tu código es <b>{devCode}</b>.</> : 'Si el correo está registrado, te enviamos un código. Revisa tu bandeja de entrada.'}
          </div>
          <input className="form-control mb-3" placeholder="Código de 6 dígitos" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} />
          <div className="mb-3"><PasswordInput value={pw} onChange={setPw} placeholder="Nueva contraseña" /><PasswordStrength password={pw} /></div>
          <button className="btn btn-primary w-100">Cambiar contraseña</button>
        </form>
      )}
      <div className="text-center mt-3 small"><Link to="/login">Volver al inicio de sesión</Link></div>
    </AuthShell>
  );
}
