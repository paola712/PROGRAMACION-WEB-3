import crypto from 'crypto';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const store = new Map(); // id -> { text, exp }  (un solo uso, vence en 5 min)

export function createCaptcha() {
  for (const [k, v] of store) if (v.exp < Date.now()) store.delete(k);
  const text = Array.from({ length: 5 }, () => CHARS[crypto.randomInt(CHARS.length)]).join('');
  const id = crypto.randomUUID();
  store.set(id, { text, exp: Date.now() + 5 * 60000 });
  const r = (n) => crypto.randomInt(n);
  const lines = Array.from({ length: 6 }, () => `<line x1="${r(160)}" y1="${r(46)}" x2="${r(160)}" y2="${r(46)}" stroke="#1558b0" stroke-opacity="0.4"/>`).join('');
  const letters = [...text].map((c, i) => `<text x="${18 + i * 26}" y="32" transform="rotate(${r(40) - 20} ${18 + i * 26} 32)" font-family="monospace" font-size="26" font-weight="bold" fill="#0a2a5e">${c}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="46"><rect width="160" height="46" fill="#e8f0fb"/>${lines}${letters}</svg>`;
  return { id, text, image: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}` };
}

export function verifyCaptcha(id, text) {
  const c = store.get(id);
  store.delete(id);
  return !!c && c.exp > Date.now() && String(text || '').trim().toUpperCase() === c.text;
}
