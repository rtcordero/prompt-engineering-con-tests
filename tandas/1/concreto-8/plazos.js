export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    const plazos = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        const plazo = remaining + 1;
        plazos.push(plazo);
        remaining -= plazo;
    }

    return plazos;
}
