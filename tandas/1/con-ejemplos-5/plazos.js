export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    // Calculate the average amount per period
    const avg = total / n;

    // Initialize the result array
    const result = [];

    // Distribute the total amount
    for (let i = 0; i < n; i++) {
        // Allocate the average amount
        const amount = Math.floor(avg);
        result[i] = amount;

        // Distribute the remainder
        if (total - amount * n > 0) {
            result[i] += 1;
        }
    }

    return result;
}
