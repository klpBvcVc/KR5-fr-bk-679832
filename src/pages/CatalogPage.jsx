import { useSearchParams } from 'react-router-dom';
import { defaults, selectProducts } from '../utils/catalog';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
import { COMPARE_IDS, COMPARE_ROWS } from '../data/shop';
import Table from '../components/Table';
export default function CatalogPage({ products }) {
  const [params, setParams] = useSearchParams();
  const filters = { ...defaults, ...Object.fromEntries(params) };
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const visible = selectProducts(products, filters);
  const coats = products.filter((p) => COMPARE_IDS.includes(p.id));
  return (
    <>
      <h1>Каталог</h1>
      <Filters filters={filters} update={update} reset={() => setParams({}, { replace: true })} />
      <p role="status">Найдено товаров: {visible.length}</p>
      {visible.length ? (
        <ProductGrid products={visible} />
      ) : (
        <p>Ничего не найдено. Измените условия поиска.</p>
      )}
      <details>
        <summary>Сравнить верхнюю одежду</summary>
        <Table
          caption="Верхняя одежда"
          head={['Характеристика', ...coats.map((p) => p.title)]}
          rows={COMPARE_ROWS.map((name) => [
            name,
            ...coats.map((p) => Object.fromEntries(p.specs)[name] || 'Нет данных'),
          ])}
        />
      </details>
    </>
  );
}
