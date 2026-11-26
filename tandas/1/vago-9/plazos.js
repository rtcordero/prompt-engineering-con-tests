function dividirPago(monto, plazos) {
    if (plazos <= 0) {
        return "Error: Debe haber al menos 1 plazo.";
    }

    const valorPorPlazo = monto / plazos;
    const plazo = Math.round(valorPorPlazo);

    return `Cada plazo será: $${plazo}`;
}

// Ejemplo de uso:
const monto = 100;
const plazos = 5;
console.log(dividirPago(monto, plazos)); // Output: Cada plazo será: $20
