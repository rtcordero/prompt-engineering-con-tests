export function dividirEnPlazos(total, n) {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError("n must be an integer greater than or equal to 1");
  }

  // Check if total is divisible by n
  if (total % n !== 0) {
    // Distribute the remainder as 1 extra to the first n-1 plazos
    const remainder = total % n;
    const plazos = Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) {
      plazos[i] = Math.floor((total - remainder) / n) + 1;
    }
    plazos[n - 1] = total - (n - 1) * Math.floor((total - remainder) / n);
  } else {
    const plazos = Array(n).fill(0);
    plazos[0] = total / n;
    for (let i = 1; i < n; i++) {
      plazos[i] = plazos[0];
    }
  }

  return plazos;
}
