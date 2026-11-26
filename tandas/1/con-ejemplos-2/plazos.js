export function dividirEnPlazos(total, n) {
    if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
        throw new RangeError('n must be an integer greater than or equal to 1');
    }

    if (total < 0) {
        throw new RangeError('total must be non-negative');
    }

    if (total % n !== 0) {
        // If total is not divisible by n, distribute the remainder
        // by adding 1 to the first n - (total % n) plazos
        const remainder = total % n;
        const first = remainder > 0 ? remainder : 0;
        const rest = Array(n).fill(0);
        rest[0] += first + 1;
        rest.slice(1).forEach((val, i) => val += 1);
    }

    const result = Array(n).fill(0);
    const remainder = total % n;
    const first = remainder > 0 ? remainder : 0;

    for (let i = 0; i < n; i++) {
        if (i === 0) {
            result[i] = first + 1;
        } else {
            result[i] = (total - first) / (n - 1);
        }
    }

    return result;
}
