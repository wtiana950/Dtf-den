export const sizes = [
  { id: 'small', label: 'Small transfer', width: 4, height: 4, price: 300 },
  { id: 'standard', label: 'Standard transfer', width: 10, height: 10, price: 600 },
  { id: 'large', label: 'Large transfer', width: 12, height: 12, price: 800 },
  { id: 'sheet', label: 'DTF sheet', width: 22, height: 24, price: 2200 },
];
export const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export function validQuantity(value) { return Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 99; }
export function cartTotal(items) {
  return items.reduce((sum, item) => {
    const size = sizes.find(s => s.id === item.size);
    if (!size || !validQuantity(item.quantity)) throw new Error('Invalid cart item');
    return sum + size.price * Number(item.quantity);
  }, 0);
}
export function effectiveDpi(pixels, size) {
  if (!pixels?.width || !pixels?.height) return null;
  return Math.round(Math.max(pixels.width / size.width, pixels.height / size.height));
}
