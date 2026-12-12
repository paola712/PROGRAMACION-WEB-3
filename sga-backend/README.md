# SIGAE – Backend (Node.js + Express + MySQL)

## Requisitos
Node.js 18+ y MySQL (XAMPP: encender "MySQL" en el panel).

## Ejecutar
```bash
npm install
copy .env.example .env      # (Windows)  /  cp .env.example .env
npm run dev
```
- API: http://localhost:4000/api
- Swagger: http://localhost:4000/api-docs
- La base de datos `sigae` y las tablas se crean solas la primera vez, con datos iniciales.

Usuarios iniciales: `admin / Admin123*`, `operador / Operador123*`, `cliente / Cliente123*`.

## Estructura
```
src/
├── config/        env.js, db.js (Sequelize + MySQL)
├── models/        index.js (tablas), schemas.js (campos y validaciones de cada módulo)
├── middleware/    auth.js (JWT, roles, errores)
├── controllers/   auth, crud genérico, admin (usuarios, bitácora, estadísticas), portal del cliente
├── routes/        index.js (todas las rutas)
├── utils/         validate, password, captcha, mailer, accessLog
├── docs/          openapi.js (Swagger)
├── seed.js        datos iniciales
├── app.js         configuración de Express
└── server.js      arranque
```
