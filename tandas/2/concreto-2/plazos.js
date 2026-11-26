export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be a non-negative number');
    }

    const resultado = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        const plazo = Math.floor(remaining / n) + (remaining % n === 0 ? 0 : 1);
        resultado.push(plazo);
        remaining -= plazo;
    }

    return resultado;
}
