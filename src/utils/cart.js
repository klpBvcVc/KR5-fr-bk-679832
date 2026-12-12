export const boots = ['chelsea-boots', 'lace-boots'];
export const maxQuantity = 99;
export const emptyCart = { quantities: {}, promo: null };
export const itemRates = { 2026: 26, BOOTS15: 15 };
export const normalizeCode = (value) => value.trim().toUpperCase().replaceAll('Ё', 'Е');
export const itemDiscount = (price, code) => Math.round((price * itemRates[code]) / 100);

export function getLines(products, quantities) {
  return products
    .filter((p) => p.isAvailable && Number.isInteger(quantities?.[p.id]) && quantities[p.id] > 0)
    .map((product) => ({ product, quantity: Math.min(quantities[product.id], maxQuantity) }));
}

export function eligible(lines, code) {
  return code === 'BOOTS15' ? lines.filter((line) => boots.includes(line.product.id)) : lines;
}

function calculatePromo(lines, promo, count, subtotal) {
  if (!promo) return {};
  if (!count) return { error: 'Сначала добавьте товары в корзину.' };
  const { code, id } = promo;
  switch (code) {
    case 'SHOP10':
      return { discount: Math.round(subtotal * 0.1) };
    case 'ГРАБЕЖ':
      return { discount: subtotal };
    case 'MINUS500':
      return subtotal >= 5000 ? { discount: 500 } : { error: 'Нужны товары на сумму от 5 000 ₽.' };
    case 'DUO20': {
      const cheapest = Math.min(...lines.map((line) => line.product.price));
      return count >= 2
        ? { discount: Math.round(cheapest * 0.2) }
        : { error: 'Добавьте ещё одну вещь для скидки.' };
    }
    case '2026':
    case 'BOOTS15': {
      const selected = eligible(lines, code).find((line) => line.product.id === id)?.product;
      return selected
        ? { selected, discount: itemDiscount(selected.price, code) }
        : { error: 'Выберите товар для скидки.' };
    }
    default:
      return { error: 'Такого промокода нет. Проверьте написание.' };
  }
}

export function getSummary(lines, promo) {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const { discount = 0, error = '', selected } = calculatePromo(lines, promo, count, subtotal);
  return { count, subtotal, discount, total: subtotal - discount, error, selected };
}
