function dividirPagoEnPlazos(total, plazos, interesPorPlazo = 0.01) {
    // Verifica que los parámetros sean válidos
    if (total <= 0 || plazos <= 0) {
        return "Error: Valor total o número de plazos no válido.";
    }

    // Calcula el interés acumulado
    let interesAcumulado = 0;
    let valorPlazo = total / plazos;

    for (let i = 0; i < plazos; i++) {
        interesAcumulado += valorPlazo * interesPorPlazo;
    }

    // Calcula el valor final del pago
    let valorFinal = valorPlazo + interesAcumulado;

    return {
        valorPorPlazo: valorPlazo,
        interesAcumulado: interesAcumulado,
        valorFinal: valorFinal
    };
}

// Ejemplo de uso
const pago = dividirPagoEnPlazos(1000, 5, 0.01);
console.log(pago);
