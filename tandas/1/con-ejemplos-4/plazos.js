export function dividirEnPlazos(total, n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError("n must be an integer greater than or equal to 1");
  }

  if (total < 0) {
    throw new RangeError("total must be non-negative");
  }

  // Check if total is divisible by n
  if (total % n !== 0) {
    // Distribute remaining cents to the first n places
    const remainder = total % n;
    const result = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      result[i] = (total - remainder + i) / n;
    }
    return result;
  } else {
    // All plazos are equal
    const perPlazo = total / n;
    return new Array(n).fill(perPlazo);
  }
}
