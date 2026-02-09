export type PiezaExcelRow = {
  codigo: string;
  nombre: string;
  descripcion: string;
  marca: string;
  categoria?: string | null;
  precio: number | string;
};

export type PiezaExcelError = {
  rowIndex: number;
  errors: string[];
};

/* =========================
   VALIDACIÓN
========================= */

export function validarPiezasExcel(data: PiezaExcelRow[]) {
  const errores: PiezaExcelError[] = [];
  const codigos = new Set<string>();

  data.forEach((row, index) => {
    const rowErrors: string[] = [];

    if (!row.codigo?.trim()) rowErrors.push('Código obligatorio');
    if (!row.nombre?.trim()) rowErrors.push('Nombre obligatorio');
    if (!row.descripcion?.trim()) rowErrors.push('Descripción obligatoria');
    if (!row.marca?.trim()) rowErrors.push('Marca obligatoria');

    const precio = Number(row.precio);
    if (isNaN(precio) || precio <= 0) {
      rowErrors.push('Precio inválido');
    }

    if (row.codigo) {
      if (codigos.has(row.codigo)) {
        rowErrors.push('Código duplicado en el archivo');
      } else {
        codigos.add(row.codigo);
      }
    }

    if (rowErrors.length > 0) {
      errores.push({
        rowIndex: index + 2, // Excel real
        errors: rowErrors,
      });
    }
  });

  return {
    isValid: errores.length === 0,
    errores,
  };
}
