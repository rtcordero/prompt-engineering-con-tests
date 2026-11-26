function dividirPago(pago, plazos) {
    const totalPlazos = plazos;
    const montoPorPlazo = pago / totalPlazos;
    const plazosPorcentaje = (100 / totalPlazos);
    const plazo = (montoPorPlazo * plazosPorcentaje).toFixed(2) + "%";
    
    return {
        montoPorPlazo: montoPorPlazo,
        plazo: plazo
    };
}

// Ejemplo de uso:
const pago = 1000;
const plazos = 5;
const resultado = dividirPago(pago, plazos);
console.log(resultado);
