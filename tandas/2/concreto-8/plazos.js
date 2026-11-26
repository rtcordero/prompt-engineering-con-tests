export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Distribuir los céntimos de manera equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Los primeros 'remainder' plazos reciben una unidad extra
    const plazos = new Array(n).fill(0);
    for (let i = 0; i < remainder; i++) {
        plazos[i] = base + 1;
    }

    // Los restantes plazos reciben la cantidad base
    for (let i = remainder; i < n; i++) {
        plazos[i] = base;
    }

    return plazos;
}
