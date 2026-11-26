export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    // Si total es 0, todos los plazos son 0
    if (total === 0) {
        return Array(n).fill(0);
    }

    // Si total es negativo, no es válido
    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Calcular el módulo de total con n
    const remainder = total % n;

    // Crear un array de n números enteros
    const plazos = Array(n).fill(0);

    // Distribuir los céntimos con un extra en los primeros plazos
    for (let i = 0; i < n; i++) {
        plazos[i] = (total - remainder + i) / n;
        if (i < remainder) {
            plazos[i] += 1;
        }
    }

    // Redondear a entero
    return plazos.map(Number);
}
