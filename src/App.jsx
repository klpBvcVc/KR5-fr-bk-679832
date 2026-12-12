import { BrowserRouter, Route, Routes, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import CatalogLoader from './components/CatalogLoader';
import CartProvider from './components/CartProvider';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import { ContactsPage, SizesPage, NotFoundPage } from './pages/InfoPages';
function Shop({ products }) {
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
      <Header />
      <main id="main" tabIndex={-1} className="wrap">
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
      </main>
      <footer>
        <div className="wrap bar">
          <span>© 2026 ShopProject</span>
          <Link to="/sizes">Таблицы размеров</Link>
          <Link to="/contacts">Контакты</Link>
          <button onClick={() => window.scrollTo(0, 0)}>Наверх</button>
        </div>
      </footer>
    </CartProvider>
  );
}
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CatalogLoader>{(products) => <Shop products={products} />}</CatalogLoader>
    </BrowserRouter>
  );
}
