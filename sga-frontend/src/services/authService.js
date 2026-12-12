import { http } from './http.js';

export const getCaptcha = () => http('/auth/captcha');
export const login = (body) => http('/auth/login', { method: 'POST', body });
export const register = (body) => http('/auth/register', { method: 'POST', body });
export const requestReset = (email) => http('/auth/forgot', { method: 'POST', body: { email } });
export const confirmReset = (body) => http('/auth/reset', { method: 'POST', body });
export const logout = () => http('/auth/logout', { method: 'POST' }).catch(() => {});
