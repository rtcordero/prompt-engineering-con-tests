function dividirPago(monto, plazos) {
    if (plazos <= 0) {
        return "Error: número de plazos debe ser positivo.";
    }

    const pagoPorPlazo = Math.round(monto / plazos);
    const resto = monto % plazos;

    if (resto !== 0) {
        return `El pago por plazo es ${pagoPorPlazo}, con un resto de ${resto}.`;
    } else {
        return `Cada plazo tendrá un pago de ${pagoPorPlazo}.`;
    }
}

// Ejemplo de uso
console.log(dividirPago(100, 5)); // Output: "Cada plazo tendrá un pago de 20."
console.log(dividirPago(100, 3)); // Output: "El pago por plazo es 33, con un resto de 1."
