export const boots = ['chelsea-boots', 'lace-boots'];
export const maxQuantity = 99;
export const emptyCart = { quantities: {}, promo: null };
export const normalizeCode = (value) => value.trim().toUpperCase().replaceAll('Ё', 'Е');
export function getLines(products, quantities) {
  return products
    .filter((p) => p.isAvailable && Number.isInteger(quantities?.[p.id]) && quantities[p.id] > 0)
    .map((product) => ({ product, quantity: Math.min(quantities[product.id], maxQuantity) }));
}
export function eligible(lines, code) {
  return code === 'BOOTS15' ? lines.filter((line) => boots.includes(line.product.id)) : lines;
}
export function getSummary(lines, promo) {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const code = promo?.code;
  const selected = eligible(lines, code).find((line) => line.product.id === promo?.id)?.product;
  let discount = 0;
  let error = '';
  if (code && !count) error = 'Сначала добавьте товары в корзину.';
  else if (code) {
    switch (code) {
      case 'SHOP10':
        discount = subtotal * 0.1;
        break;
      case 'ГРАБЕЖ':
        discount = subtotal;
        break;
      case 'MINUS500':
        if (subtotal >= 5000) discount = 500;
        else error = 'Нужны товары на сумму от 5 000 ₽.';
        break;
      case 'DUO20':
        if (count >= 2) discount = Math.min(...lines.map((line) => line.product.price)) * 0.2;
        else error = 'Добавьте ещё одну вещь для скидки.';
        break;
      case '2026':
      case 'BOOTS15':
        if (selected) discount = selected.price * (code === '2026' ? 0.26 : 0.15);
        else
          error =
            code === 'BOOTS15' ? 'Выберите пару ботинок для скидки.' : 'Выберите товар для скидки.';
        break;
      default:
        error = 'Такого промокода нет. Проверьте написание.';
    }
  }
  discount = Math.round(discount);
  return { count, subtotal, discount, total: subtotal - discount, error, selected };
}
