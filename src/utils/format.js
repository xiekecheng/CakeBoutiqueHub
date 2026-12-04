export function formatPrice(n) {
  const v = Number(n) || 0;
  return "¥" + v.toFixed(2);
}

export function formatMoney(n) {
  return formatPrice(n);
}
