import { products } from './data/products';
import CatalogPage from './pages/CatalogPage';
import OrderPage from './pages/OrderPage';
import CartPage from './pages/CartPage';
import CartProvider from './components/CartProvider';
export default function App() {
  return (
    <CartProvider products={products}>
      <header className="wrap">
        <strong>ShopProject</strong>
      </header>
      <main className="wrap">
        <CatalogPage products={products} />
        <CartPage />
        <OrderPage />
      </main>
    </CartProvider>
  );
}
