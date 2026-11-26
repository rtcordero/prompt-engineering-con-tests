export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    const plazos = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        // Distribuir los céntimos
        const plazo = Math.floor(remaining / n);
        remaining -= plazo;

        // Si queda un ciento extra, darlo al primer plazo
        if (remaining < 0) {
            plazo++;
            remaining = 0;
        }

        plazos.push(plazo);
    }

    return plazos;
}
