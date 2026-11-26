export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError("n must be an integer greater than or equal to 1");
    }

    if (total < 0) {
        throw new RangeError("total must be non-negative");
    }

    // Si el total es 0, devolver un array de n elementos de 0
    if (total === 0) {
        return Array(n).fill(0);
    }

    // Calcular el valor promedio
    const avg = Math.floor(total / n);

    // Diferencia entre el total y el promedio
    const diff = total % n;

    // Crear un array de n elementos
    const plazos = Array(n).fill(0);

    // Distribuir los céntimos
    for (let i = 0; i < diff; i++) {
        plazos[i] = avg + 1;
    }

    // Distribuir los restantes
    for (let i = diff; i < n; i++) {
        plazos[i] = avg;
    }

    return plazos;
}
