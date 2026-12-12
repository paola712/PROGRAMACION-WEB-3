// Esquema de cada módulo: sirve para crear la tabla Y para validar lo que llega del frontend.
// t: s=texto, email, date, time, n=número | req: obligatorio | opts: valores permitidos
const L = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.]+$/;
const PH = /^[67]\d{7}$/;

export const SCHEMAS = {
  clientes: {
    nombre: { t: 's', req: 1, min: 3, pattern: L, msg: 'Solo letras' },
    ci: { t: 's', req: 1, pattern: /^\d{5,10}$/, msg: 'Entre 5 y 10 dígitos' },
    telefono: { t: 's', req: 1, pattern: PH, msg: 'Celular de 8 dígitos (inicia con 6 o 7)' },
    email: { t: 'email', req: 1 },
    direccion: { t: 's' },
  },
  eventos: {
    nombre: { t: 's', req: 1, min: 3 },
    tipo: { t: 's', req: 1, opts: ['Boda', 'Quinceañero', 'Corporativo', 'Concierto', 'Cumpleaños', 'Otro'] },
    fecha: { t: 'date', req: 1 }, hora: { t: 'time', req: 1 }, lugar: { t: 's', req: 1 },
  },
  reservas: {
    cliente: { t: 's', req: 1 }, evento: { t: 's', req: 1 }, fecha: { t: 'date', req: 1 },
    estado: { t: 's', req: 1, opts: ['Pendiente', 'Confirmada', 'Cancelada'] },
    monto: { t: 'n', req: 1, min: 1 },
  },
  equipos: {
    nombre: { t: 's', req: 1 },
    tipo: { t: 's', req: 1, opts: ['Parlante', 'Micrófono', 'Consola', 'Luces', 'Otro'] },
    cantidad: { t: 'n', req: 1, min: 1 },
    condicion: { t: 's', req: 1, opts: ['Disponible', 'En uso', 'Mantenimiento'] },
  },
  paquetes: { nombre: { t: 's', req: 1 }, descripcion: { t: 's', req: 1 }, precio: { t: 'n', req: 1, min: 1 } },
  personal: {
    nombre: { t: 's', req: 1, min: 3, pattern: L, msg: 'Solo letras' }, cargo: { t: 's', req: 1 },
    telefono: { t: 's', req: 1, pattern: PH, msg: 'Celular de 8 dígitos (inicia con 6 o 7)' }, evento: { t: 's' },
  },
  pagos: {
    cliente: { t: 's', req: 1 }, tipo: { t: 's', req: 1, opts: ['Anticipo', 'Pago', 'Saldo final'] },
    monto: { t: 'n', req: 1, min: 1 }, saldo: { t: 'n', req: 1, min: 0 }, fecha: { t: 'date', req: 1 },
  },
  mantenimiento: {
    equipo: { t: 's', req: 1 }, descripcion: { t: 's', req: 1 }, fecha: { t: 'date', req: 1 }, costo: { t: 'n', req: 1, min: 0 },
  },
};

export const USER_SCHEMA = {
  nombre: { t: 's', req: 1, min: 3, pattern: L, msg: 'Solo letras' },
  username: { t: 's', req: 1, pattern: /^[a-zA-Z0-9_]{4,20}$/, msg: '4-20 caracteres: letras, números o _' },
  email: { t: 'email', req: 1 },
};
