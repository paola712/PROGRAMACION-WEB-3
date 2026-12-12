import { useEffect, useState } from 'react';
import { getCaptcha } from '../../services/authService.js';

// CAPTCHA generado por el servidor. onChange({ id, text }). resetKey pide uno nuevo.
export default function Captcha({ onChange, resetKey }) {
  const [c, setC] = useState({ id: '', image: '' });
  const [text, setText] = useState('');
  const [failed, setFailed] = useState(false);

  const load = async () => {
    try { const n = await getCaptcha(); setC(n); setText(''); setFailed(false); onChange({ id: n.id, text: '' }); }
    catch { setFailed(true); }
  };
  useEffect(() => { load(); }, [resetKey]);

  const handle = (v) => { setText(v); onChange({ id: c.id, text: v }); };

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-2">
        {failed ? <small className="text-danger">No se pudo cargar el CAPTCHA</small>
          : <img src={c.image} alt="CAPTCHA" width={160} height={46} className="captcha-box" />}
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={load} aria-label="Nuevo código"><i className="bi bi-arrow-repeat" /></button>
      </div>
      <input className="form-control" placeholder="Escribe el código de la imagen" value={text} onChange={(e) => handle(e.target.value)} maxLength={5} />
    </div>
  );
}
