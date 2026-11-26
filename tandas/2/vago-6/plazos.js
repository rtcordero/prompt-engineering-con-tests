function dividirPagoEnPlazos(monto, plazos) {
    if (plazos <= 0) {
        return "Error: número de plazos debe ser positivo.";
    }

    const montoPorPlazo = monto / plazos;
    const plazo = Math.round(montoPorPlazo);

    return {
        montoPorPlazo,
        plazo,
        total: plazo * plazos
    };
}
