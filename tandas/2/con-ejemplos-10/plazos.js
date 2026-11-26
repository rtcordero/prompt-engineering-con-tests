export function dividirEnPlazos(total, n) {
    if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Calcular el promedio
    const avg = Math.floor(total / n);
    const remainder = total % n;

    const result = new Array(n).fill(0);

    // Distruir los sobrantes
    for (let i = 0; i < remainder; i++) {
        result[i] = avg + 1;
    }

    // Distruir los restantes
    for (let i = remainder; i < n; i++) {
        result[i] = avg;
    }

    return result;
}
