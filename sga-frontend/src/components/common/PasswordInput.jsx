import { useState } from 'react';

// Campo de contraseña con botón mostrar/ocultar
export default function PasswordInput({ value, onChange, invalid, id = 'password', placeholder = 'Contraseña', autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="input-group has-validation">
      <span className="input-group-text"><i className="bi bi-lock" /></span>
      <input id={id} type={show ? 'text' : 'password'} className={`form-control ${invalid ? 'is-invalid' : ''}`} value={value}
        onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} />
      <button type="button" className="btn btn-outline-secondary" onClick={() => setShow(!show)} aria-label="Mostrar u ocultar contraseña">
        <i className={`bi ${show ? 'bi-eye-slash' : 'bi-eye'}`} />
      </button>
    </div>
  );
}
