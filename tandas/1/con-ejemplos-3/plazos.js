export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Si el total es 0, devolver un array vacío
    if (total === 0) {
        return [];
    }

    // Calcular el valor de cada plazo
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Crear el array de plazos
    const plazos = new Array(n).fill(0);

    // Distribuir los restantes céntimos
    for (let i = 0; i < remainder; i++) {
        plazos[i] = base + 1;
    }

    // Distribuir los restantes plazos con base
    for (let i = remainder; i < n; i++) {
        plazos[i] = base;
    }

    return plazos;
}
