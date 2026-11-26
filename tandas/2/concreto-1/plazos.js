export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError("n must be an integer greater than or equal to 1");
    }

    // Si total es 0, todos los plazos son 0
    if (total === 0) {
        return Array(n).fill(0);
    }

    // Si no hay plazos, devuelve un array vacío
    if (n === 0) {
        return [];
    }

    // Distribuir los céntimos de forma equitativa
    let plazos = Array(n).fill(0);
    let remainder = total % n;

    // Primero asignamos los plazos con un céntimo más
    for (let i = 0; i < n; i++) {
        plazos[i] = total - remainder + 1;
        remainder--;
    }

    // Ajuste para que los plazos sumen exactamente total
    for (let i = 0; i < n; i++) {
        plazos[i] = plazos[i] - remainder;
        remainder--;
    }

    return plazos;
}
