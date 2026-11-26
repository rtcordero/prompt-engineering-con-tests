export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Si el total es 0, devolver un array de n ceros
    if (total === 0) {
        return new Array(n).fill(0);
    }

    // Calcular el valor promedio
    const promedio = Math.floor(total / n);

    // Calcular el resto
    const resto = total % n;

    // Crear el array de plazos
    const plazos = new Array(n).fill(0);

    // Añadir el resto a los primeros plazos
    for (let i = 0; i < resto; i++) {
        plazos[i] = promedio + 1;
    }

    // Añadir el resto a los restantes plazos
    for (let i = resto; i < n; i++) {
        plazos[i] = promedio;
    }

    return plazos;
}
