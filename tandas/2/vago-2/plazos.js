/**
 * Divide un pago en plazos.
 * @param {number} totalPago - Monto total del pago.
 * @param {number} plazos - Número de plazos a dividir el pago.
 * @param {boolean} [conMora=false] - Si el pago tiene mora (por ejemplo, interés).
 * @param {number} [interes=0] - Tasa de interés (en porcentaje) si se aplica mora.
 * @returns {Array} - Arreglo con los montos de cada plazo.
 */
function dividirPagoEnPlazos(totalPago, plazos, conMora = false, interes = 0) {
    const montoPlazo = totalPago / plazos;
    const interesAnual = interes / 100;
    const tasaInteres = interesAnual / 12; // Tasa mensual
    const montoInteres = montoPlazo * tasaInteres * (plazos - 1);
    const montoTotal = montoPlazo + montoInteres;

    const plazosArray = [];

    for (let i = 0; i < plazos; i++) {
        const monto = montoPlazo;
        if (conMora) {
            monto += montoInteres;
        }
        plazosArray.push(monto);
    }

    return plazosArray;
}

// Ejemplo de uso:
const totalPago = 1000;
const plazos = 5;
const conMora = true;
const interes = 5;

const plazosResultado = dividirPagoEnPlazos(totalPago, plazos, conMora, interes);
console.log(plazosResultado);
