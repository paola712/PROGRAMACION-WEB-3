import { PATTERNS } from '../utils/validators.js';

const req = { required: true };
const phone = { name: 'telefono', label: 'Teléfono', required: true, pattern: PATTERNS.phone, patternMsg: 'Celular de 8 dígitos (inicia con 6 o 7)' };
const person = { required: true, pattern: PATTERNS.letters, patternMsg: 'Solo letras', minLength: 3 };

// Cada módulo del sistema se define por configuración: título, icono y campos del formulario.
export const MODULES = {
  clientes: { title: 'Gestión de clientes', menu: 'Clientes', icon: 'people', fields: [
    { name: 'nombre', label: 'Nombre completo', ...person }, { name: 'ci', label: 'C.I.', required: true, pattern: /^\d{5,10}$/, patternMsg: 'Entre 5 y 10 dígitos' },
    phone, { name: 'email', label: 'Correo', type: 'email', required: true }, { name: 'direccion', label: 'Dirección' } ] },
  eventos: { title: 'Gestión de eventos', menu: 'Eventos', icon: 'calendar-event', fields: [
    { name: 'nombre', label: 'Nombre del evento', ...req, minLength: 3 },
    { name: 'tipo', label: 'Tipo', type: 'select', options: ['Boda', 'Quinceañero', 'Corporativo', 'Concierto', 'Cumpleaños', 'Otro'], ...req },
    { name: 'fecha', label: 'Fecha', type: 'date', ...req }, { name: 'hora', label: 'Hora', type: 'time', ...req }, { name: 'lugar', label: 'Lugar', ...req } ] },
  reservas: { title: 'Reservas y contrataciones', menu: 'Reservas', icon: 'journal-check', fields: [
    { name: 'cliente', label: 'Cliente', ...req }, { name: 'evento', label: 'Evento', ...req }, { name: 'fecha', label: 'Fecha', type: 'date', ...req },
    { name: 'estado', label: 'Estado', type: 'select', options: ['Pendiente', 'Confirmada', 'Cancelada'], ...req }, { name: 'monto', label: 'Monto (Bs)', type: 'number', min: 1, ...req } ] },
  equipos: { title: 'Gestión de equipos', menu: 'Equipos', icon: 'speaker', fields: [
    { name: 'nombre', label: 'Equipo', ...req }, { name: 'tipo', label: 'Tipo', type: 'select', options: ['Parlante', 'Micrófono', 'Consola', 'Luces', 'Otro'], ...req },
    { name: 'cantidad', label: 'Cantidad', type: 'number', min: 1, ...req }, { name: 'condicion', label: 'Condición', type: 'select', options: ['Disponible', 'En uso', 'Mantenimiento'], ...req } ] },
  paquetes: { title: 'Paquetes y servicios', menu: 'Paquetes', icon: 'box-seam', fields: [
    { name: 'nombre', label: 'Paquete', ...req }, { name: 'descripcion', label: 'Servicios incluidos', ...req }, { name: 'precio', label: 'Precio (Bs)', type: 'number', min: 1, ...req } ] },
  personal: { title: 'Personal y asignaciones', menu: 'Personal', icon: 'person-badge', fields: [
    { name: 'nombre', label: 'Nombre completo', ...person }, { name: 'cargo', label: 'Cargo', ...req }, phone, { name: 'evento', label: 'Evento asignado' } ] },
  pagos: { title: 'Pagos y cuentas', menu: 'Pagos', icon: 'cash-coin', fields: [
    { name: 'cliente', label: 'Cliente', ...req }, { name: 'tipo', label: 'Tipo', type: 'select', options: ['Anticipo', 'Pago', 'Saldo final'], ...req },
    { name: 'monto', label: 'Monto (Bs)', type: 'number', min: 1, ...req }, { name: 'saldo', label: 'Saldo pendiente (Bs)', type: 'number', min: 0, ...req }, { name: 'fecha', label: 'Fecha', type: 'date', ...req } ] },
  mantenimiento: { title: 'Mantenimiento de equipos', menu: 'Mantenimiento', icon: 'tools', fields: [
    { name: 'equipo', label: 'Equipo', ...req }, { name: 'descripcion', label: 'Descripción', ...req }, { name: 'fecha', label: 'Fecha', type: 'date', ...req }, { name: 'costo', label: 'Costo (Bs)', type: 'number', min: 0, ...req } ] },
};
