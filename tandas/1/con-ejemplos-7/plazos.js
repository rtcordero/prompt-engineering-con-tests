export function dividirEnPlazos(total, n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError('n must be an integer greater than or equal to 1');
  }

  if (total < 0) {
    throw new RangeError('total must be non-negative');
  }

  // Calcular el valor por plazo promedio
  const avg = Math.floor(total / n);

  // Crear un array de n números
  const plazos = new Array(n).fill(0);

  // Distribuir los céntimos
  for (let i = 0; i < n; i++) {
    plazos[i] = avg;
  }

  // Ajustar los últimos plazos si hay sobrantes
  for (let i = 0; i < n; i++) {
    if (total % n !== 0) {
      plazos[i] += 1;
    }
  }

  return plazos;
}
