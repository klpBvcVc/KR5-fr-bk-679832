import { useState } from 'react';
import { defaults, selectProducts } from '../utils/catalog';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
export default function CatalogPage({ products }) {
  const [filters, setFilters] = useState(defaults);
  const visible = selectProducts(products, filters);
  return (
    <>
      <h1>Каталог</h1>
      <Filters
        filters={filters}
        update={(key, value) => setFilters({ ...filters, [key]: value })}
        reset={() => setFilters(defaults)}
      />
      <p role="status">Найдено товаров: {visible.length}</p>
      {visible.length ? (
        <ProductGrid products={visible} />
      ) : (
        <p>Ничего не найдено. Измените условия поиска.</p>
      )}
    </>
  );
}
