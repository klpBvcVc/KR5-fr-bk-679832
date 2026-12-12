import { Link } from 'react-router-dom';
import { Button, IconButton, Alert } from '@mui/material';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../components/CartProvider';
import PromoForm from '../components/PromoForm';
import Totals from '../components/Totals';
import ProductImage from '../components/ProductImage';
import { money } from '../utils/format';
import { maxQuantity } from '../utils/cart';

function CartLine({ product, quantity }) {
  const { change } = useCart();
  const { id, title, price } = product;
  return (
    <div className="line">
      <ProductImage product={product} />
      <div className="line-name">
        <Link to={'/catalog/' + id}>{title}</Link>
        <p>{money(price)} за шт.</p>
      </div>
      <div className="counter">
        <IconButton
          aria-label={'Уменьшить количество: ' + title}
          disabled={quantity === 1}
          onClick={() => change(id, quantity - 1)}
        >
          <Minus size={17} />
        </IconButton>
        <span>{quantity}</span>
        <IconButton
          aria-label={'Увеличить количество: ' + title}
          disabled={quantity >= maxQuantity}
          onClick={() => change(id, quantity + 1)}
        >
          <Plus size={17} />
        </IconButton>
      </div>
      <strong>{money(quantity * price)}</strong>
      <IconButton aria-label={'Удалить: ' + title} onClick={() => change(id, 0)}>
        <Trash2 size={19} />
      </IconButton>
    </div>
  );
}
export default function CartPage() {
  const { lines, failed } = useCart();
  return (
    <>
      <h1>Корзина</h1>
      {failed && (
        <Alert severity="warning">Корзина сохранится только до обновления страницы.</Alert>
      )}
      {!lines.length ? (
        <>
          <p>В корзине пока пусто.</p>
          <Button variant="contained" component={Link} to="/catalog">
            В каталог
          </Button>
        </>
      ) : (
        <div className="columns">
          <div>
            {lines.map((line) => (
              <CartLine key={line.product.id} {...line} />
            ))}
            <p className="hint">
              <b>DUO20</b> даёт 20% на одну самую дешёвую вещь при покупке от двух штук.{' '}
              <b>MINUS500</b> вычитает 500 ₽ при заказе от 5 000 ₽. Действует один код на выбор.
            </p>
          </div>
          <aside>
            <h2>Ваш заказ</h2>
            <PromoForm />
            <Totals />
            <Button component={Link} to="/order" fullWidth variant="contained">
              Оформить заказ <ArrowRight size={18} />
            </Button>
          </aside>
        </div>
      )}
    </>
  );
}
