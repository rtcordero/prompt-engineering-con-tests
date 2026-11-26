export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Distribuir los céntimos de manera equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Primero, llenar los plazos con la cantidad base
    const plazos = new Array(n).fill(base);

    // Distribuir el resto
    for (let i = 0; i < remainder; i++) {
        plazos[i] += 1;
    }

    return plazos;
}
