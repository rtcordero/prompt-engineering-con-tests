export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Si total es 0, todos los plazos son 0
    if (total === 0) {
        return Array(n).fill(0);
    }

    // Si total es positivo, dividir en n partes iguales
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Los primeros remainder plazos tienen base + 1, los restantes tienen base
    const result = Array(n).fill(0);
    for (let i = 0; i < remainder; i++) {
        result[i] = base + 1;
    }
    for (let i = remainder; i < n; i++) {
        result[i] = base;
    }

    return result;
}
