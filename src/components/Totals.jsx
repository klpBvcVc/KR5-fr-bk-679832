import { money } from '../utils/format';
import { useCart } from './CartProvider';
export default function Totals() {
  const { summary, promo } = useCart();
  return (
    <div className="totals">
      <p>
        Товары ({summary.count}) <span>{money(summary.subtotal)}</span>
      </p>
      {summary.discount > 0 && (
        <p>
          Скидка {promo.code} {summary.selected?.title}
          <span>−{money(summary.discount)}</span>
        </p>
      )}
      <p>
        <strong>Итого</strong>
        <strong>{money(summary.total)}</strong>
      </p>
    </div>
  );
}
