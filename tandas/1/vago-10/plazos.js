function dividirPago(pago, plazos) {
    if (plazos === 0) {
        return [];
    }

    // Verificamos que el número de plazos sea válido
    if (plazos < 1) {
        return [];
    }

    // Calculamos el monto por plazo
    const montoPorPlazo = pago / plazos;

    // Devolvemos un array con los montos de cada plazo
    return Array.from({ length: plazos }, (_, i) => montoPorPlazo);
}

// Ejemplo de uso
const pago = 100;
const plazos = 5;
const plazosResultado = dividirPago(pago, plazos);

console.log(plazosResultado); // [20, 20, 20, 20, 20]
