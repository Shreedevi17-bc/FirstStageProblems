function conditionalSeries(n) {
  if (n < 3) {
    return [1];
  } else {
    return Array.from({ length: n }, (_, i) => 2 * i + 1);
  }
}

console.log(conditionalSeries(5)); 