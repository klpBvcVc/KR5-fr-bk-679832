export const defaults = { q: '', category: '', badge: '', stock: '', min: '', max: '', sort: '' };
export const categories = { clothes: 'Одежда', shoes: 'Обувь' };
export const badges = { sale: 'Распродажа', new: 'Новинки' };
export const orders = {
  asc: 'Сначала дешевле',
  desc: 'Сначала дороже',
  az: 'Название от А до Я',
  za: 'Название от Я до А',
};
const normalize = (text) => text.trim().toLowerCase().replaceAll('ё', 'е');
const compare = {
  asc: (a, b) => a.price - b.price,
  desc: (a, b) => b.price - a.price,
  az: (a, b) => a.title.localeCompare(b.title, 'ru'),
  za: (a, b) => b.title.localeCompare(a.title, 'ru'),
};
export function selectProducts(products, filters) {
  const { q, category, badge, stock, min, max, sort } = filters;
  const term = normalize(q);
  const result = products.filter(
    (p) =>
      normalize(p.title).includes(term) &&
      (!category || p.category === category) &&
      (!badge || p.badge === badge) &&
      (!stock || p.isAvailable) &&
      (!min || p.price >= Number(min)) &&
      (!max || p.price <= Number(max)),
  );
  return Object.hasOwn(compare, sort) ? result.sort(compare[sort]) : result;
}
