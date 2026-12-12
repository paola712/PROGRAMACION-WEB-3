import { createContext, useContext, useState } from 'react';
import * as auth from '../services/authService.js';
import { db } from '../services/storage.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => db.get('session'));

  const login = async (body) => {
    const r = await auth.login(body);
    db.set('token', r.token); db.set('session', r.user); setUser(r.user);
    return r;
  };
  const logout = async () => {
    await auth.logout();
    db.set('token', null); db.set('session', null); setUser(null);
  };

  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}
