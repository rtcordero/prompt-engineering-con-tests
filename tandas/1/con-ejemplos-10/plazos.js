export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Distribuir los céntimos de manera equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    const plazos = Array(n).fill(0);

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
