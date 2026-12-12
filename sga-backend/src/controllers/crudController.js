import { M } from '../models/index.js';
import { SCHEMAS } from '../models/schemas.js';
import { validate } from '../utils/validate.js';
import { asyncHandler } from '../middleware/auth.js';

// CRUD genérico con eliminación lógica (activo = false)
export const crudFor = (name) => {
  const Model = M[name], schema = SCHEMAS[name];
  const find = async (id, res) => { const r = await Model.findByPk(id); if (!r) res.status(404).json({ message: 'Registro no encontrado' }); return r; };
  const check = (req, res) => {
    const { errors, data } = validate(schema, req.body);
    if (Object.keys(errors).length) { res.status(400).json({ message: 'Datos no válidos', errors }); return null; }
    return data;
  };
  return {
    list: asyncHandler(async (req, res) => res.json(await Model.findAll({ where: req.query.all === '1' ? {} : { activo: true }, order: [['id', 'ASC']] }))),
    create: asyncHandler(async (req, res) => { const d = check(req, res); if (d) res.status(201).json(await Model.create(d)); }),
    update: asyncHandler(async (req, res) => { const r = await find(req.params.id, res); if (!r) return; const d = check(req, res); if (d) res.json(await r.update(d)); }),
    remove: asyncHandler(async (req, res) => { const r = await find(req.params.id, res); if (r) { await r.update({ activo: false }); res.json({ message: 'Registro eliminado (lógico)' }); } }),
    restore: asyncHandler(async (req, res) => { const r = await find(req.params.id, res); if (r) { await r.update({ activo: true }); res.json(r); } }),
  };
};
