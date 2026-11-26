function dividirPago(monto, plazos) {
    if (plazos <= 0) {
        return [];
    }

    const plazo = monto / plazos;
    const plazosArray = [];

    for (let i = 1; i <= plazos; i++) {
        plazosArray.push(plazo);
    }

    return plazosArray;
}

// Ejemplo de uso:
const pago = 100;
const plazos = 5;
const plazosArray = dividirPago(pago, plazos);
console.log(plazosArray); // [20, 20, 20, 20, 20]
