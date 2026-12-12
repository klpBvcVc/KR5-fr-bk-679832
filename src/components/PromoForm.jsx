import { useState, useRef } from 'react';
import { eligible, normalizeCode } from '../utils/cart';
import { money } from '../utils/format';
import { useCart } from './CartProvider';
export default function PromoForm() {
  const { lines, promo, apply } = useCart();
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const [choice, setChoice] = useState('');
  const dialog = useRef(null);
  function save(code, id) {
    const error = apply({ code, id });
    setMessage(error || 'Промокод применён.');
    if (!error) setInput('');
    dialog.current.close();
  }
  function request(code) {
    if (code === '2026' || code === 'BOOTS15') {
      if (!eligible(lines, code).length) {
        setMessage('Для BOOTS15 добавьте ботинки челси или ботинки на шнуровке.');
        return;
      }
      setChoice(code);
      dialog.current.showModal();
    } else save(code);
  }
  return (
    <>
      <form
        className="promo"
        onSubmit={(e) => {
          e.preventDefault();
          request(normalizeCode(input));
        }}
      >
        <label>
          Промокод
          <input value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
        <button disabled={!input.trim()}>Применить</button>
      </form>
      {promo && (
        <div>
          {promo.code}{' '}
          {promo.id && <button onClick={() => request(promo.code)}>Изменить выбор</button>}{' '}
          <button
            onClick={() => {
              apply(null);
              setMessage('Скидка снята.');
            }}
          >
            Снять
          </button>
        </div>
      )}
      <p role="status">{message}</p>
      <dialog ref={dialog} aria-labelledby="choose">
        <h2 id="choose">Выберите товар для скидки</h2>
        {eligible(lines, choice).map(({ product }) => (
          <button key={product.id} onClick={() => save(choice, product.id)}>
            {product.title} · {money(product.price)}
          </button>
        ))}
        <button onClick={() => dialog.current.close()}>Отмена</button>
      </dialog>
    </>
  );
}
