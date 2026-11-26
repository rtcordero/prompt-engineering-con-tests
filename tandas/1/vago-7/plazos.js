function dividirPagoEnPlazos(pagoTotal, cantidadDePlazos) {
    if (cantidadDePlazos === 0) {
        return 0; // Evita divisiones por cero
    }

    // Calcula el monto por plazo
    const montoPorPlazo = pagoTotal / cantidadDePlazos;

    // Devuelve el monto por plazo, redondeado a dos decimales
    return Math.round(montoPorPlazo * 100) / 100;
}

// Ejemplo de uso:
const pagoTotal = 1000;
const cantidadDePlazos = 5;
const montoPorPlazo = dividirPagoEnPlazos(pagoTotal, cantidadDePlazos);

console.log(`El monto por plazo es: $${montoPorPlazo}`);
