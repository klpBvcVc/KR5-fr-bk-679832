import { products } from './data/products';
import ProductGrid from './components/ProductGrid';
export default function App() {
  return (
    <>
      <header className="wrap">
        <strong>ShopProject</strong>
      </header>
      <main className="wrap">
        <h1>Каталог</h1>
        <ProductGrid products={products} />
      </main>
    </>
  );
}
