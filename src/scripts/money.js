export function budget(balance, reserve, prices, cap, spent) {
  const cart = prices.reduce((a, b) => a + b, 0);
  const after = balance - cart,
    month = cap - spent - cart;
  return {
    cart,
    after,
    month,
    gap: Math.max(0, reserve - after),
    room: Math.max(0, Math.min(balance - reserve, cap - spent)),
  };
}
export function meter(id, total, used, kept) {
  const bar = document.getElementById(id);
  const scale = Math.max(1, total);
  bar.classList.toggle('over', used + kept > total);
  const fraction = Math.min(1, used / scale);
  bar.children[0].style.width = fraction * 100 + '%';
  bar.children[1].style.width = Math.min(1 - fraction, kept / scale) * 100 + '%';
}
