# SIGAE – Frontend (React + Bootstrap)

Sistema Integral de Gestión de Amplificación para Eventos.

## Ejecutar
```bash
npm install
npm run dev
```
Primero enciende el backend. Usuarios iniciales: `admin / Admin123*`, `operador / Operador123*` y `cliente / Cliente123*`.

## Vistas por rol
- **admin**: panel completo + Usuarios + Bitácora.
- **operador**: panel con los módulos y reportes.
- **cliente**: portal propio (Inicio, Paquetes, Mis reservas, Mis pagos). Quien se registra desde la pantalla de registro entra como cliente.

## Estructura
```
src/
├── assets/styles/     tema azul sobre Bootstrap
├── components/
│   ├── auth/          Captcha, AuthShell
│   ├── common/        PasswordInput, PasswordStrength, FormField, ConfirmModal, ChartCard
│   └── layout/        MainLayout, Sidebar (menú), Topbar
├── config/modules.js  campos y validaciones de cada módulo
├── context/           AuthContext (sesión)
├── pages/             client/ (portal del cliente), auth/, modules/ (CRUD genérico, reportes), admin/ (usuarios, bitácora), Dashboard
├── routes/            ProtectedRoute (sesión y roles)
├── services/          http, authService, crudService, adminService, logService, storage  <- llamadas a la API
└── utils/             validators, passwordStrength, pdf, stats
```
Los datos vienen de la API (`../sga-backend`). La dirección se configura en `.env` con `VITE_API_URL` (ver `.env.example`).
