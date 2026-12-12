// Capa de persistencia local (simula el backend). Reemplazar por llamadas a la API Node.js.
const P = 'sga_';
export const db = {
  get(k, d = null) { try { const v = JSON.parse(localStorage.getItem(P + k)); return v ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(P + k, JSON.stringify(v)); },
};
