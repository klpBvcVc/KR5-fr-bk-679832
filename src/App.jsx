import { ThemeProvider, CssBaseline, Button } from '@mui/material';
import { makeTheme } from './theme/muiTheme';
import useStoredState from './hooks/useStoredState';
import { BrowserRouter, Route, Routes, Link, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import CatalogLoader from './components/CatalogLoader';
import CartProvider from './components/CartProvider';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import { ContactsPage, SizesPage, NotFoundPage } from './pages/InfoPages';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));

function Shop({ products, mode, toggle }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('main').focus({ preventScroll: true });
  }, [pathname]);
  return (
    <CartProvider products={products}>
      <a className="skip" href="#main">
        К содержимому
      </a>
      <Header mode={mode} toggle={toggle} />
      <main id="main" tabIndex={-1} className="wrap">
        <Suspense fallback={<p role="status">Загружаем страницу…</p>}>
          <Routes>
            <Route path="/" element={<HomePage products={products} />} />
            <Route path="/catalog" element={<CatalogPage products={products} />} />
            <Route path="/catalog/:productId" element={<ProductPage products={products} />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/sizes" element={<SizesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap bar">
          <span>© 2026 ShopProject</span>
          <Link to="/sizes">Таблицы размеров</Link>
          <Link to="/contacts">Контакты</Link>
          <Button onClick={() => window.scrollTo(0, 0)}>Наверх</Button>
        </div>
      </footer>
    </CartProvider>
  );
}
export default function App() {
  const [mode, setMode] = useStoredState(
    'theme',
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    (v) => ['light', 'dark'].includes(v),
  );
  return (
    <ThemeProvider theme={makeTheme(mode)}>
      <CssBaseline />
      <div className="shop" data-mode={mode}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <CatalogLoader>
            {(products) => (
              <Shop
                products={products}
                mode={mode}
                toggle={() => setMode(mode === 'dark' ? 'light' : 'dark')}
              />
            )}
          </CatalogLoader>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}
