import { Link, useLocation } from 'react-router-dom';
import { money } from '../utils/format';
import ProductImage from './ProductImage';
import AddButton from './AddButton';
export default function ProductCard({ product }) {
  const { pathname, search, state } = useLocation();
  const catalog = pathname === '/catalog' ? pathname + search : state?.catalog;
  return (
    <article>
      <Link to={'/catalog/' + product.id} state={{ catalog }}>
        <ProductImage product={product} />
        <h3>{product.title}</h3>
      </Link>
      <p>{product.summary}</p>
      <strong>{money(product.price)}</strong>
      <AddButton product={product} />
    </article>
  );
}
