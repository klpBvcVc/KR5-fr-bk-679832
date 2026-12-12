import { useState } from 'react';
import { AppBar, Badge, Button, IconButton, Toolbar, Snackbar } from '@mui/material';
import { NavLink, Link, useLocation, useMatch } from 'react-router-dom';
import { X, Copy, Menu, Moon, Sun, ShoppingBag } from 'lucide-react';
import { useCart } from './CartProvider';
import { getProductById } from '../api/productsApi';
import { boots } from '../utils/cart';
import useStoredState from '../hooks/useStoredState';

function Offer({ special, close }) {
  const code = special ? 'BOOTS15' : 'SHOP10';
  const [message, setMessage] = useState('');
  const [hidden, setHidden] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage('Промокод скопирован');
    } catch {
      setMessage('Скопируйте код вручную: ' + code);
    }
  }
  if (hidden) return null;
  return (
    <div className="offer">
      <div className="wrap">
        <span>{special ? 'Скидка 15% на пару ботинок' : 'Скидка 10% на весь заказ'}</span>
        <button onClick={copy} aria-label={'Скопировать ' + code}>
          {code} <Copy size={14} />
        </button>
        <button
          aria-label="Закрыть уведомление"
          onClick={() => (special ? setHidden(true) : close())}
        >
          <X size={17} />
        </button>
      </div>
      <Snackbar
        message={message}
        open={!!message}
        autoHideDuration={1800}
        onClose={() => setMessage('')}
      />
    </div>
  );
}
const links = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/sizes', 'Размеры'],
  ['/contacts', 'Контакты'],
];
export default function Header({ mode, toggle }) {
  const { summary } = useCart();
  const { pathname } = useLocation();
  const match = useMatch('/catalog/:productId');
  const special = boots.includes(getProductById(match?.params.productId)?.id);
  const [closed, setClosed] = useStoredState('offerClosed', false, (v) => typeof v === 'boolean');
  const [open, setOpen] = useState(false);
  const dismiss = () => setOpen(false);
  return (
    <>
      {(special || !closed) && (
        <Offer key={special ? pathname : 'shop'} special={special} close={() => setClosed(true)} />
      )}
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        className="header"
        onKeyDown={(e) => {
          if (e.key === 'Escape') dismiss();
        }}
      >
        <Toolbar disableGutters className="wrap bar">
          <Link to="/" className="brand" onClick={dismiss}>
            ShopProject
          </Link>
          <nav id="menu" aria-label="Основная навигация" className={open ? 'open' : ''}>
            {links.map(([to, name]) => (
              <NavLink key={to} to={to} onClick={dismiss}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="tools">
            <IconButton aria-label="Переключить тему" onClick={toggle} color="inherit">
              {mode === 'dark' ? <Sun /> : <Moon />}
            </IconButton>
            <Button
              component={NavLink}
              to="/cart"
              color="inherit"
              onClick={dismiss}
              aria-label={'Корзина, товаров: ' + summary.count}
            >
              <Badge badgeContent={summary.count} color="primary">
                <ShoppingBag />
              </Badge>
              <span className="cart-name">Корзина</span>
            </Button>
            <IconButton
              className="hamburger"
              aria-controls="menu"
              aria-expanded={open}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>
    </>
  );
}
