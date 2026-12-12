import { useCart } from './CartProvider';
import { maxQuantity } from '../utils/cart';
export default function AddButton({ product }) {
  const { lines, change } = useCart();
  const quantity = lines.find((line) => line.product.id === product.id)?.quantity || 0;
  return (
    <button
      disabled={!product.isAvailable || quantity >= maxQuantity}
      onClick={() => change(product.id, quantity + 1)}
    >
      {!product.isAvailable
        ? 'Нет в наличии'
        : quantity
          ? 'В корзине: ' + quantity + ' · Добавить'
          : 'В корзину'}
    </button>
  );
}
