function generateSeries(n) {
  return Array.from({ length: n }, (_, i) => 2 * i + 1);
}

console.log(generateSeries(4));