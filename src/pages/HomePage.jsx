import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { ArrowRight } from 'lucide-react';
import { featuredIds } from '../data/shop';
import ProductGrid from '../components/ProductGrid';
import QuickOrder from '../components/QuickOrder';
import Collection from '../components/Collection';
export default function HomePage({ products }) {
  const images = import.meta.env.BASE_URL + 'images/responsive/';
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(min-width: 700px)" srcSet={images + 'hero-wide.webp'} />
          <img src={images + 'hero-mobile.webp'} alt="" fetchPriority="high" />
        </picture>
        <div className="wrap">
          <h1>
            Базовый
            <br />
            гардероб
          </h1>
          <p>Капсульная коллекция одежды и обуви на каждый день.</p>
          <Button component={Link} to="/catalog" variant="contained">
            Смотреть каталог <ArrowRight size={20} />
          </Button>
        </div>
      </section>
      <section>
        <div className="section-title">
          <h2>Популярное</h2>
          <Link to="/catalog">
            Весь каталог <ArrowRight size={18} />
          </Link>
        </div>
        <ProductGrid products={products.filter((p) => featuredIds.includes(p.id))} />
      </section>
      <Collection products={products} />
      <div className="callout">
        <div>
          <h2>Нужна помощь с выбором?</h2>
          <p>Оставьте имя и телефон для быстрого заказа.</p>
        </div>
        <QuickOrder />
      </div>
    </>
  );
}
