export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError("n must be an integer greater than or equal to 1");
    }

    if (total < 0) {
        throw new RangeError("total must be non-negative");
    }

    // Distribuir los céntimos de manera equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    const result = new Array(n).fill(0);

    // Asignar los céntimos
    for (let i = 0; i < n; i++) {
        result[i] = base + (i < remainder ? 1 : 0);
    }

    return result;
}
