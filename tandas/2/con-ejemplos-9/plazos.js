export function dividirEnPlazos(total, n) {
    if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be a non-negative number');
    }

    // Si no hay plazos, devolver el total completo
    if (n === 0) {
        return [total];
    }

    // Calcular el valor promedio
    const promedio = Math.floor(total / n);

    // Inicializar el array de plazos
    const plazos = [];

    // Añadir los plazos con valor promedio
    for (let i = 0; i < n; i++) {
        plazos.push(promedio);
    }

    // Distribuir los sobrantes
    let sobrantes = total - (plazos.reduce((sum, val) => sum + val, 0));
    for (let i = 0; i < n; i++) {
        if (sobrantes > 0) {
            plazos[i] += 1;
            sobrantes--;
        }
    }

    return plazos;
}
