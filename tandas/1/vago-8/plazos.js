function dividirPago(monto, plazos) {
    if (plazos <= 0) {
        throw new Error("El número de plazos debe ser mayor que cero.");
    }

    // Verificar que el monto sea positivo
    if (monto <= 0) {
        throw new Error("El monto del pago debe ser positivo.");
    }

    // Calcular el monto por plazo
    const montoPorPlazo = monto / plazos;

    // Devolver los plazos con el monto por cada uno
    return {
        montoPorPlazo: montoPorPlazo.toFixed(2), // Redondear a dos decimales
        plazos: plazos
    };
}
