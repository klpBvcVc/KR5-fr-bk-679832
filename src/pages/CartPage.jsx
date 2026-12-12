import { Link } from 'react-router-dom';
import { useCart } from '../components/CartProvider';
import PromoForm from '../components/PromoForm';
import Totals from '../components/Totals';
import ProductImage from '../components/ProductImage';
import { money } from '../utils/format';
import { maxQuantity } from '../utils/cart';
export default function CartPage() {
  const { lines, change, failed } = useCart();
  return (
    <>
      <h1>Корзина</h1>
      {failed && <p role="alert">Корзина сохранится только до обновления страницы.</p>}
      {!lines.length ? (
        <p>
          В корзине пока пусто. <Link to="/catalog">В каталог</Link>
        </p>
      ) : (
        <div className="columns">
          <div>
            {lines.map(({ product, quantity }) => (
              <div key={product.id} className="line">
                <ProductImage product={product} />
                <strong>{product.title}</strong>
                <button disabled={quantity === 1} onClick={() => change(product.id, quantity - 1)}>
                  Уменьшить
                </button>
                {quantity}
                <button
                  disabled={quantity >= maxQuantity}
                  onClick={() => change(product.id, quantity + 1)}
                >
                  Добавить
                </button>
                <span>{money(quantity * product.price)}</span>
                <button onClick={() => change(product.id, 0)}>Удалить</button>
              </div>
            ))}
          </div>
          <aside>
            <PromoForm />
            <Totals />
            <Link to="/order">Оформить заказ</Link>
          </aside>
        </div>
      )}
    </>
  );
}
