import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
export default function CatalogLoader({ children }) {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then(setProducts)
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(
            err.message.startsWith('Не удалось')
              ? err.message
              : 'Не удалось прочитать данные магазина.',
          );
      });
    return () => controller.abort();
  }, [attempt]);
  if (error)
    return (
      <main className="wrap">
        <h1>Каталог недоступен</h1>
        <p role="alert">{error}</p>
        <button
          onClick={() => {
            setError('');
            setAttempt(attempt + 1);
          }}
        >
          Попробовать снова
        </button>
      </main>
    );
  if (!products)
    return (
      <p className="wrap" role="status">
        Загружаем товары…
      </p>
    );
  return children(products);
}
