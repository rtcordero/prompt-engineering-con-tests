export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    const plazos = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        // Distribuir los céntimos de manera equitativa
        const cantidad = Math.floor(remaining / n);
        plazos.push(cantidad);

        // Si sobran céntimos, dar un extra al primer plazo
        if (remaining % n !== 0) {
            plazos[i] += 1;
        }

        remaining -= cantidad;
    }

    return plazos;
}
