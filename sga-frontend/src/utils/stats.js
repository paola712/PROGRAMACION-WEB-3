// Cuenta registros agrupados por un campo (para gráficos)
export const countBy = (rows, field) =>
  rows.reduce((acc, r) => ({ ...acc, [r[field]]: (acc[r[field]] || 0) + 1 }), {});
