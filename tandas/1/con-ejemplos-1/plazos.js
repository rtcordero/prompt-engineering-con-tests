export function dividirEnPlazos(total, n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError('n must be an integer greater than or equal to 1');
  }

  if (total < 0) {
    throw new RangeError('total must be non-negative');
  }

  // Calcular el valor promedio por plazo
  const avg = Math.floor(total / n);

  // Crear un array de n elementos
  const plazos = new Array(n).fill(0);

  // Distribuir los céntimos de forma equitativa
  for (let i = 0; i < n; i++) {
    plazos[i] = avg + (i < total % n ? 1 : 0);
  }

  return plazos;
}
