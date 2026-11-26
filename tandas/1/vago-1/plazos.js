function dividirPagoEnPlazos(pagoTotal, numeroDePlazos) {
    if (numeroDePlazos <= 0) {
        throw new Error("Número de plazos debe ser positivo.");
    }

    const pagoPorPlazo = pagoTotal / numeroDePlazos;
    const resto = pagoTotal % numeroDePlazos;

    // Si hay resto, se distribuye de forma desigual
    const pagoInicial = pagoPorPlazo + (resto > 0 ? 1 : 0);
    const pagoResto = pagoPorPlazo - (resto > 0 ? 1 : 0);

    return {
        pagoPorPlazo,
        pagoInicial,
        pagoResto,
        totalPlazos: numeroDePlazos
    };
}

// Ejemplo de uso:
const pagoTotal = 100;
const numeroDePlazos = 3;

const resultado = dividirPagoEnPlazos(pagoTotal, numeroDePlazos);
console.log(resultado);
