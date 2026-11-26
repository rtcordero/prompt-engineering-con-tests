function dividirPago(pagoTotal, plazos, tasaInteresAnual = 0, tipoInteres = 'simple') {
    // Verifica si el número de plazos es válido
    if (plazos <= 0) {
        return "Error: Debe ingresar un número de plazos mayor a 0.";
    }

    // Calcula la tasa de interés mensual
    let tasaInteresMes = tasaInteresAnual / 12;

    // Calcula el monto por plazo
    let montoPlazo = pagoTotal / plazos;

    // Calcula el interés acumulado
    let interesAcumulado = 0;
    let montoTotal = 0;

    for (let i = 0; i < plazos; i++) {
        montoTotal += montoPlazo;
        interesAcumulado += montoPlazo * tasaInteresMes * i;
    }

    // Calcula el monto final
    let montoFinal = montoTotal + interesAcumulado;

    // Devuelve el monto por plazo, interés acumulado y monto total
    return {
        montoPorPlazo: montoPlazo,
        interesAcumulado: interesAcumulado,
        montoTotal: montoFinal
    };
}

// Ejemplo de uso
const resultado = dividirPago(100, 3, 5, 'simple');
console.log(resultado);
