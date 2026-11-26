export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError("n must be an integer greater than or equal to 1");
    }

    if (total < 0) {
        throw new RangeError("total must be a non-negative number");
    }

    const resultado = new Array(n).fill(0);
    let remaining = total;

    for (let i = 0; i < n; i++) {
        // Distribuir el resto primero
        if (remaining > 0) {
            resultado[i] = remaining;
            remaining = 0;
        } else {
            resultado[i] = 0;
        }
    }

    return resultado;
}
