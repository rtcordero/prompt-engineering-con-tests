function dividirPago(pago, plazos) {
    if (plazos <= 0) {
        return [];
    }

    const pagoPorPlazo = Math.round(pago / plazos);
    const resto = pago % plazos;

    const plazosResult = [];

    for (let i = 0; i < plazos; i++) {
        plazosResult[i] = pagoPorPlazo + (i < resto ? 1 : 0);
    }

    return plazosResult;
}

// Ejemplo de uso:
const pago = 100;
const plazos = 5;
const plazosResult = dividirPago(pago, plazos);

console.log(plazosResult); // Output: [20, 20, 20, 20, 20]
