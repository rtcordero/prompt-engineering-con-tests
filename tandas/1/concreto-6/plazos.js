export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Distribuir los céntimos de forma equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Crear el array de plazos
    const plazos = new Array(n).fill(0);

    // Añadir el resto a los primeros plazos
    for (let i = 0; i < remainder; i++) {
        plazos[i] = base + 1;
    }

    // Añadir el resto a los demás plazos
    for (let i = remainder; i < n; i++) {
        plazos[i] = base;
    }

    return plazos;
}
