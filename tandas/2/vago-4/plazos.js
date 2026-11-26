function dividirPagoEnPlazos(monto, numeroDePlazos) {
    if (numeroDePlazos <= 0) {
        return "Error: El número de plazos debe ser positivo.";
    }

    // Verificamos que el monto sea un número positivo
    if (monto <= 0) {
        return "Error: El monto debe ser positivo.";
    }

    // Calculamos el monto por plazo
    const montoPorPlazo = monto / numeroDePlazos;

    // Devolvemos el monto por plazo y el total
    return {
        montoPorPlazo,
        total: monto
    };
}

// Ejemplo de uso:
const pago = 100;
const plazos = 5;
const resultado = dividirPagoEnPlazos(pago, plazos);

console.log(`Monto por plazo: $${resultado.montoPorPlazo.toFixed(2)}`);
console.log(`Total: $${resultado.total}`);
