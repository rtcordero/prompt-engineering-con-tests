export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Si total es 0, todos los plazos son 0
    if (total === 0) {
        return Array(n).fill(0);
    }

    // Distribuir los céntimos de forma equitativa
    const base = Math.floor(total / n);
    const remainder = total % n;

    // Crear un array de n números
    const plazos = Array(n).fill(base);

    // Añadir 1 a los primeros 'remainder' plazos
    for (let i = 0; i < remainder; i++) {
        plazos[i] = base + 1;
    }

    return plazos;
}
