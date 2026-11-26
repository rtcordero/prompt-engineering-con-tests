export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    const resultado = Array(n).fill(0);
    let rest = total;

    for (let i = 0; i < n; i++) {
        resultado[i] = rest + 1;
        rest -= 1;
    }

    return resultado;
}
