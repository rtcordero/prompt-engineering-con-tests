export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    const resultado = Array(n).fill(0);
    let resto = total;

    for (let i = 0; i < n; i++) {
        resultado[i] = resto + 1;
        resto -= 1;
    }

    return resultado;
}
