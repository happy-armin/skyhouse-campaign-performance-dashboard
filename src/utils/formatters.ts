const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// Clamp broken values to zero so UI copy never shows NaN or Infinity.
export function formatCurrency(value: number): string {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatRoas(value: number): string {
  return `${Number.isFinite(value) ? value.toFixed(2) : "0.00"}x`;
}
