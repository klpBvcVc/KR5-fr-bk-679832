import { products } from './data/products';
import CatalogPage from './pages/CatalogPage';
export default function App() {
  return (
    <>
      <header className="wrap">
        <strong>ShopProject</strong>
      </header>
      <main className="wrap">
        <CatalogPage products={products} />
      </main>
    </>
  );
}
