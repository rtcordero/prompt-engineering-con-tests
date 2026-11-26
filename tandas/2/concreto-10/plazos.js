export function dividirEnPlazos(total, n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    const result = [];
    let remaining = total;

    for (let i = 0; i < n; i++) {
        const amount = remaining % 100 + 1;
        result.push(amount);
        remaining -= amount;
    }

    return result;
}
