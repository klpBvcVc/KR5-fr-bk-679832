import { Link } from 'react-router-dom';
import { featuredIds } from '../data/shop';
import ProductGrid from '../components/ProductGrid';
import QuickOrder from '../components/QuickOrder';
export default function HomePage({ products }) {
  const images = import.meta.env.BASE_URL + 'images/responsive/';
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(min-width: 700px)" srcSet={images + 'hero-wide.webp'} />
          <img src={images + 'hero-mobile.webp'} alt="" fetchPriority="high" />
        </picture>
        <div>
          <h1>Базовый гардероб</h1>
          <p>Капсульная коллекция одежды и обуви на каждый день.</p>
          <Link to="/catalog">Смотреть каталог</Link>
        </div>
      </section>
      <section>
        <h2>Популярное</h2>
        <ProductGrid products={products.filter((p) => featuredIds.includes(p.id))} />
      </section>
      <section>
        <h2>О коллекции</h2>
        <p>
          Прямой крой, натуральные ткани и спокойные оттенки. Соберите комплект из вещей, которые
          легко сочетать.
        </p>
        <QuickOrder />
      </section>
    </>
  );
}
