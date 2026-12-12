import { Op, fn, col } from 'sequelize';
import { User, AccessLog, M } from '../models/index.js';
import { asyncHandler } from '../middleware/auth.js';

export const listUsers = asyncHandler(async (req, res) =>
  res.json(await User.findAll({ attributes: ['id', 'username', 'nombre', 'email', 'rol', 'activo'], order: [['id', 'ASC']] })));

export const updateUser = asyncHandler(async (req, res) => {
  const u = await User.findByPk(req.params.id);
  if (!u) return res.status(404).json({ message: 'Usuario no encontrado' });
  if (u.id === req.user.id) return res.status(400).json({ message: 'No puedes modificar tu propio usuario' });
  const patch = {};
  if (['admin', 'operador', 'cliente'].includes(req.body.rol)) patch.rol = req.body.rol;
  if (typeof req.body.activo === 'boolean') patch.activo = req.body.activo; // baja lógica
  await u.update(patch);
  res.json({ id: u.id, rol: u.rol, activo: u.activo });
});

export const listLogs = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').trim();
  const where = q ? { [Op.or]: [{ usuario: { [Op.like]: `%${q}%` } }, { evento: { [Op.like]: `%${q}%` } }] } : {};
  res.json(await AccessLog.findAll({ where, order: [['fecha', 'DESC']], limit: 500 }));
});

const groupBy = async (Model, field) => {
  const rows = await Model.findAll({ attributes: [field, [fn('COUNT', col('id')), 'total']], where: { activo: true }, group: [field], raw: true });
  return Object.fromEntries(rows.map((r) => [r[field], Number(r.total)]));
};

// Datos para las tarjetas y gráficos del panel
export const dashboard = asyncHandler(async (req, res) => {
  const counts = {};
  for (const k of ['clientes', 'eventos', 'reservas', 'equipos']) counts[k] = await M[k].count({ where: { activo: true } });
  res.json({ counts, eventosPorTipo: await groupBy(M.eventos, 'tipo'), equiposPorCondicion: await groupBy(M.equipos, 'condicion') });
});
