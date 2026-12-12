import bcrypt from 'bcryptjs';
import { User, M } from './models/index.js';

// Datos iniciales (solo si la base está vacía)
export async function seed() {
  if (await User.count()) return;
  const mk = async (username, nombre, email, rol, pw) => User.create({ username, nombre, email, rol, password: await bcrypt.hash(pw, 10) });
  await mk('admin', 'Administrador', 'admin@sigae.com', 'admin', 'Admin123*');
  await mk('operador', 'Operador', 'operador@sigae.com', 'operador', 'Operador123*');
  await mk('cliente', 'Carlos Mamani', 'cliente@sigae.com', 'cliente', 'Cliente123*');
  await M.clientes.bulkCreate([
    { nombre: 'Carlos Mamani', ci: '6543210', telefono: '71234567', email: 'carlos@mail.com', direccion: 'Zona Sur, La Paz' },
    { nombre: 'Lucía Quispe', ci: '7894561', telefono: '76543210', email: 'lucia@mail.com', direccion: 'El Alto' },
  ]);
  await M.eventos.bulkCreate([
    { nombre: 'Boda Mamani', tipo: 'Boda', fecha: '2027-01-14', hora: '19:00', lugar: 'Salón Los Pinos' },
    { nombre: 'Aniversario Corp.', tipo: 'Corporativo', fecha: '2027-01-22', hora: '18:00', lugar: 'Hotel Europa' },
    { nombre: 'Cumple 15 Lucía', tipo: 'Quinceañero', fecha: '2027-02-05', hora: '20:00', lugar: 'Salón Real' },
  ]);
  await M.reservas.bulkCreate([
    { cliente: 'Carlos Mamani', evento: 'Boda Mamani', fecha: '2027-01-14', estado: 'Confirmada', monto: 2500 },
    { cliente: 'Lucía Quispe', evento: 'Cumple 15 Lucía', fecha: '2027-02-05', estado: 'Pendiente', monto: 1800 },
  ]);
  await M.equipos.bulkCreate([
    { nombre: 'Parlante JBL 15"', tipo: 'Parlante', cantidad: 8, condicion: 'Disponible' },
    { nombre: 'Consola Yamaha 16 canales', tipo: 'Consola', cantidad: 2, condicion: 'En uso' },
    { nombre: 'Micrófono inalámbrico', tipo: 'Micrófono', cantidad: 6, condicion: 'Mantenimiento' },
  ]);
  await M.paquetes.bulkCreate([
    { nombre: 'Básico', descripcion: '2 parlantes, 1 micrófono, DJ', precio: 800 },
    { nombre: 'Premium', descripcion: '6 parlantes, luces, consola, 2 técnicos', precio: 2500 },
  ]);
  await M.personal.bulkCreate([{ nombre: 'Juan Apaza', cargo: 'Técnico de sonido', telefono: '70011223', evento: 'Boda Mamani' }]);
  await M.pagos.bulkCreate([{ cliente: 'Carlos Mamani', tipo: 'Anticipo', monto: 1000, saldo: 1500, fecha: '2026-12-01' }]);
  await M.mantenimiento.bulkCreate([{ equipo: 'Micrófono inalámbrico', descripcion: 'Cambio de cápsula', fecha: '2026-12-05', costo: 120 }]);
  console.log('Datos iniciales cargados');
}
