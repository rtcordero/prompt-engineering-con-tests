export function dividirEnPlazos(total, n) {
    if (!n || !Number.isInteger(n) || n < 1) {
        throw new RangeError("n must be an integer greater than or equal to 1");
    }

    // Check if total is valid for division
    if (total % n !== 0) {
        // Distribute remainder with one extra coin to the first n-1 places
        const remainder = total % n;
        const first = remainder > 0 ? remainder : 0;
        const rest = total - first;

        // Create an array of n numbers
        const plazos = new Array(n).fill(0);
        plazos[0] = rest + first;
        for (let i = 1; i < n; i++) {
            plazos[i] = Math.floor(rest / (n - 1));
        }
    } else {
        const plazos = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            plazos[i] = total / n;
        }
    }

    return plazos;
}
