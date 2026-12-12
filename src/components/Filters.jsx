import { badges, categories, orders } from '../utils/catalog';
export default function Filters({ filters, update, reset }) {
  function field(name) {
    return { value: filters[name], onChange: (e) => update(name, e.target.value) };
  }
  function list(name, label, options, placeholder) {
    return (
      <label>
        {label}
        <select {...field(name)}>
          <option value="">{placeholder}</option>
          {Object.entries(options).map(([id, text]) => (
            <option key={id} value={id}>
              {text}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <div className="filters">
      <label>
        Поиск
        <input type="search" {...field('q')} placeholder="Название товара" />
      </label>
      {list('category', 'Категория', categories, 'Все категории')}
      {list('badge', 'Подборка', badges, 'Все товары')}
      {list('sort', 'Сортировка', orders, 'По умолчанию')}
      <label>
        Цена от
        <input type="number" min="0" {...field('min')} />
      </label>
      <label>
        Цена до
        <input type="number" min="0" {...field('max')} />
      </label>
      <label>
        <input
          type="checkbox"
          checked={!!filters.stock}
          onChange={(e) => update('stock', e.target.checked ? '1' : '')}
        />{' '}
        Только в наличии
      </label>
      <button onClick={reset}>Сбросить фильтры</button>
    </div>
  );
}
