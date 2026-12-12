const defaults = { q: '', category: '', badge: '', stock: '', min: '', max: '', sort: '' };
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

export function readFilters(params) {
  const values = { ...defaults, ...Object.fromEntries(params) };
  for (const [key, choices] of Object.entries({
    category: categories,
    badge: badges,
    sort: orders,
  })) {
    if (!Object.hasOwn(choices, values[key])) values[key] = '';
  }
  for (const key of ['min', 'max']) {
    if (!Number.isFinite(Number(values[key])) || Number(values[key]) < 0) values[key] = '';
  }
  values.stock = values.stock === '1' ? '1' : '';
  return values;
}
