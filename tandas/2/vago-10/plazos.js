function dividirPagoEnPlazos(monto, plazos) {
    if (plazos <= 0) {
        return "Error: Debe haber al menos 1 plazo.";
    }

    const montoPorPlazo = monto / plazos;
    const total = montoPorPlazo * plazos;

    return `Pago por plazo: ${montoPorPlazo.toFixed(2)}€ | Total a pagar: ${total.toFixed(2)}€`;
}

// Ejemplo de uso
const monto = 100;
const plazos = 5;
console.log(dividirPagoEnPlazos(monto, plazos));
