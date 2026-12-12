import { M } from '../models/index.js';
import { validate } from '../utils/validate.js';
import { asyncHandler } from '../middleware/auth.js';

// Portal del cliente: solo ve sus propias reservas y pagos
export const paquetes = asyncHandler(async (req, res) => res.json(await M.paquetes.findAll({ where: { activo: true } })));
export const misReservas = asyncHandler(async (req, res) => res.json(await M.reservas.findAll({ where: { cliente: req.user.nombre, activo: true }, order: [['fecha', 'ASC']] })));
export const misPagos = asyncHandler(async (req, res) => res.json(await M.pagos.findAll({ where: { cliente: req.user.nombre, activo: true }, order: [['fecha', 'DESC']] })));

export const solicitarReserva = asyncHandler(async (req, res) => {
  const { errors, data } = validate({ evento: { t: 's', req: 1, min: 3 }, fecha: { t: 'date', req: 1 }, paquete: { t: 's', req: 1 } }, req.body);
  if (data.fecha && data.fecha < new Date().toISOString().slice(0, 10)) errors.fecha = 'La fecha no puede ser pasada';
  const pk = data.paquete && (await M.paquetes.findOne({ where: { nombre: data.paquete, activo: true } }));
  if (data.paquete && !pk) errors.paquete = 'Paquete no disponible';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Datos no válidos', errors });
  res.status(201).json(await M.reservas.create({ cliente: req.user.nombre, evento: data.evento, fecha: data.fecha, estado: 'Pendiente', monto: pk.precio }));
});
