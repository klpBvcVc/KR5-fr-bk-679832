import { Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../components/CartProvider';
import OrderForm from '../components/OrderForm';
import Totals from '../components/Totals';
export default function OrderPage() {
  const { lines, clear } = useCart();
  const [done, setDone] = useState(false);
  return (
    <>
      <h1>Оформление заказа</h1>
      {done ? (
        <Alert severity="success">
          Учебная заявка оформлена. <Link to="/catalog">Вернуться в каталог</Link>
        </Alert>
      ) : !lines.length ? (
        <p>
          Добавьте товары <Link to="/catalog">из каталога</Link>.
        </p>
      ) : (
        <div className="columns">
          <OrderForm
            onSuccess={() => {
              clear();
              setDone(true);
            }}
          />
          <aside>
            <h2>Ваш заказ</h2>
            {lines.map(({ product, quantity }) => (
              <p key={product.id}>
                {product.title} × {quantity}
              </p>
            ))}
            <Totals />
          </aside>
        </div>
      )}
    </>
  );
}
