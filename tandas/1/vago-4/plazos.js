function dividirPago(monto, plazos) {
    if (plazos <= 0) {
        return [];
    }

    const valorPorPlazo = monto / plazos;
    const plazosArray = Array.from({ length: plazos }, (_, i) => valorPorPlazo);

    return plazosArray;
}

// Ejemplo de uso:
const monto = 100;
const plazos = 5;
const plazosArray = dividirPago(monto, plazos);
console.log(plazosArray); // [20, 20, 20, 20, 20]
