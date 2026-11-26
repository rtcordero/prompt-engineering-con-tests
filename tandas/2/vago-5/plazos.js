function dividirPago(monto, plazos, interes = 0.05) {
    const tasaInteres = interes / 100; // Convertir porcentaje a decimal
    const montoTotal = monto * (1 + tasaInteres);
    const montoPlazo = montoTotal / plazos;
    const montoInteres = monto * (tasaInteres * (plazos - 1));
    const montoTotalConInteres = montoPlazo + montoInteres;

    return {
        montoPlazo,
        montoInteres,
        montoTotalConInteres
    };
}

// Ejemplo de uso
const resultado = dividirPago(1000, 5, 5);
console.log(resultado);
