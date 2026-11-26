function dividirPagoEnPlazos(pagoTotal, numeroDePlazos) {
    if (numeroDePlazos <= 0) {
        return "Error: El número de plazos debe ser mayor que 0.";
    }

    const pagoPorPlazo = pagoTotal / numeroDePlazos;
    const plazo = Math.round(pagoPorPlazos);

    return `Cada plazo será: ${plazo}€`;
}

// Ejemplo de uso:
const pagoTotal = 100;
const numeroDePlazos = 5;
console.log(dividirPagoEnPlazos(pagoTotal, numeroDePlazos)); // Salida: Cada plazo será: 20€
