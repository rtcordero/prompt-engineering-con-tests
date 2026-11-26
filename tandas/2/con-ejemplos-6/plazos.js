export function dividirEnPlazos(total, n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError('n must be an integer greater than or equal to 1');
  }

  if (total % n !== 0) {
    // If total is not divisible by n, distribute the remainder
    // by adding 1 to the first n - (total % n) plazos
    const remainder = total % n;
    const first = remainder > 0 ? remainder : 0;
    const rest = Array(n).fill(0);
    rest[0] = total - first;
    for (let i = 1; i < n; i++) {
      rest[i] = rest[i - 1] - 1;
    }
    return rest;
  } else {
    // All plazos are equal
    return Array(n).fill(total / n);
  }
}
