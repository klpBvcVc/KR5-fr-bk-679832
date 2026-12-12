import { Star } from 'lucide-react';
import { categories } from '../utils/catalog';
import { getProductById } from '../api/productsApi';
import { Link, useLocation, useParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import ProductImage from '../components/ProductImage';
import AddButton from '../components/AddButton';
import Table from '../components/Table';
import { money } from '../utils/format';
import { SIZE_TABLES } from '../data/shop';
export default function ProductPage({ products }) {
  const { productId } = useParams();
  const { state } = useLocation();
  const product = getProductById(productId);
  if (!product)
    return (
      <>
        <h1>Товар не найден</h1>
        <Link to="/catalog">В каталог</Link>
      </>
    );
  const related = products.filter((p) => product.related.includes(p.id));
  return (
    <>
      <Link className="back" to={state?.catalog || '/catalog'}>
        Вернуться в каталог
      </Link>
      <div className="columns product">
        <ProductImage large product={product} />
        <div>
          <p className="product-meta">
            {categories[product.category]}{' '}
            <span>
              <Star size={16} fill="currentColor" />
              {product.rating.toLocaleString('ru-RU')} из 5
            </span>
          </p>
          <h1>{product.title}</h1>
          <p className="hint">{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
          <p className="price">{money(product.price)}</p>
          <p>{product.description}</p>
          <AddButton product={product} />
          <details>
            <summary>Характеристики</summary>
            <Table rows={product.specs} caption={product.specsCaption} />
          </details>
          <details>
            <summary>Как выбрать размер</summary>
            <Table {...SIZE_TABLES[product.sizes]} />
          </details>
        </div>
      </div>
      {related.length > 0 && (
        <section>
          <h2>Смотрите также</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
