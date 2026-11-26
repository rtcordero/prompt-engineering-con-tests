export function dividirEnPlazos(total, n) {
    if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be a non-negative number');
    }

    // Distribuir los céntimos de manera equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Crear un array de n números
    const plazos = new Array(n).fill(0);

    // Asignar los céntimos
    for (let i = 0; i < n; i++) {
        plazos[i] = base + (i < remainder ? 1 : 0);
    }

    return plazos;
}
