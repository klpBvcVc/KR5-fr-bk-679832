import { useState } from 'react';
import { NavLink, Link, useMatch } from 'react-router-dom';
import { useCart } from './CartProvider';
import { boots } from '../utils/cart';
import { X, Copy } from 'lucide-react';
function Offer({ special, onClose }) {
  const code = special ? 'BOOTS15' : 'SHOP10';
  const [message, setMessage] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage('Скопировано');
    } catch {
      setMessage('Выделите код вручную');
    }
  }
  return (
    <div className="offer">
      <div className="wrap">
        <span>{special ? 'Скидка 15% на одну пару ботинок' : 'Скидка 10% на весь заказ'}</span>
        <button onClick={copy} aria-label={'Скопировать ' + code}>
          {code} <Copy size={14} />
        </button>
        <span role="status">{message}</span>
        <button aria-label="Закрыть уведомление" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
export default function Header() {
  const { summary } = useCart();
  const match = useMatch('/catalog/:productId');
  const special = boots.includes(match?.params.productId);
  const [closed, setClosed] = useState(false);
  const [hidden, setHidden] = useState('');
  return (
    <>
      {special
        ? hidden !== match.pathname && (
            <Offer key={match.pathname} special onClose={() => setHidden(match.pathname)} />
          )
        : !closed && <Offer onClose={() => setClosed(true)} />}
      <header className="wrap bar">
        <Link to="/" className="brand">
          ShopProject
        </Link>
        <nav>
          <NavLink to="/">Главная</NavLink> <NavLink to="/catalog">Каталог</NavLink>{' '}
          <NavLink to="/sizes">Размеры</NavLink> <NavLink to="/contacts">Контакты</NavLink>
        </nav>
        <NavLink to="/cart">Корзина ({summary.count})</NavLink>
      </header>
    </>
  );
}
