import { Link } from 'react-router-dom';
import Table from '../components/Table';
import QuickOrder from '../components/QuickOrder';
import { SIZE_TABLES } from '../data/shop';
export function ContactsPage() {
  return (
    <>
      <h1>Контакты</h1>
      <p>Учебный магазин ShopProject, Москва</p>
      <p>+7 (900) 000-00-00 · info@example.com</p>
      <QuickOrder />
      <h2>Доставка и оплата</h2>
      <details>
        <summary>Сколько стоит доставка?</summary>
        <p>По Москве 350 ₽, при заказе от 5 000 ₽ бесплатно. Доставка в сумму заявки не входит.</p>
      </details>
      <details>
        <summary>Когда приедет заказ?</summary>
        <p>По Москве от 1 до 3 дней, в другие города от 3 до 7 дней.</p>
      </details>
      <details>
        <summary>Как оплатить заказ?</summary>
        <p>При получении картой или наличными. В учебной версии оплата не проводится.</p>
      </details>
      <details>
        <summary>Как подобрать размер?</summary>
        <Link to="/sizes">Открыть таблицы размеров</Link>
      </details>
    </>
  );
}
export function SizesPage() {
  return (
    <>
      <h1>Как выбрать размер</h1>
      <p>
        Снимите мерки без верхней одежды. Для обуви измерьте длину обеих стоп и возьмите большее
        значение.
      </p>
      {Object.values(SIZE_TABLES).map((table) => (
        <Table key={table.caption} {...table} />
      ))}
    </>
  );
}
export function NotFoundPage() {
  return (
    <>
      <h1>404. Страница не найдена</h1>
      <Link to="/">На главную</Link>
    </>
  );
}
