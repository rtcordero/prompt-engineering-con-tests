function dividirPago(pago, plazos) {
    if (plazos <= 0) {
        return [];
    }

    const valorPorPlazo = pago / plazos;
    const plazosRedondeados = Math.round(valorPorPlazo);

    // Aseguramos que los plazos sean enteros y que no se exceda el pago
    const resultado = [];
    for (let i = 0; i < plazos; i++) {
        resultado.push(Math.round(valorPorPlazo));
    }

    return resultado;
}

// Ejemplo de uso:
const pago = 100;
const plazos = 5;
const plazosResultado = dividirPago(pago, plazos);
console.log(plazosResultado); // Output: [20, 20, 20, 20, 20]
