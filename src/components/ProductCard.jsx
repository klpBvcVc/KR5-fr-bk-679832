import AddButton from './AddButton';
import { money } from '../utils/format';
import ProductImage from './ProductImage';
export default function ProductCard({ product }) {
  return (
    <article>
      <ProductImage product={product} />
      <h3>{product.title}</h3>
      <p>{product.summary}</p>
      <strong>{money(product.price)}</strong>
      <AddButton product={product} />
    </article>
  );
}
