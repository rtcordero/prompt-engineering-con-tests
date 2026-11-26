export function dividirEnPlazos(total, n) {
    if (typeof n !== 'number' || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be a non-negative number');
    }

    const plazos = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        const plazo = remaining % 100 + 1;
        plazos.push(plazo);
        remaining = Math.floor(remaining / 100);
    }

    return plazos;
}
