let catalog = [];
export async function getProducts(signal) {
  const response = await fetch(import.meta.env.BASE_URL + 'products.json', { signal });
  if (!response.ok) throw new Error('Не удалось загрузить каталог. Код ' + response.status + '.');
  const data = await response.json();
  if (!Array.isArray(data) || !data.every(isProduct)) throw new Error('Ошибка в данных каталога.');
  catalog = data;
  return catalog;
}
// Для учебного источника достаточно одного запроса на всю коллекцию.
export function getProductById(productId) {
  return catalog.find((p) => p.id === productId || String(p.number) === productId);
}
function isProduct(p) {
  return (
    typeof p?.id === 'string' &&
    typeof p.title === 'string' &&
    Number.isInteger(p.price) &&
    p.price >= 0 &&
    Number.isFinite(p.rating) &&
    typeof p.image === 'string' &&
    Array.isArray(p.related) &&
    Array.isArray(p.specs) &&
    p.specs.every(Array.isArray) &&
    ['top', 'bottom', 'shoes'].includes(p.sizes)
  );
}
