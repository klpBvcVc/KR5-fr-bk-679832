import { useRef, useState } from 'react';
import OrderForm from './OrderForm';
export default function QuickOrder() {
  const ref = useRef(null);
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        onClick={() => {
          setDone(false);
          ref.current.showModal();
        }}
      >
        Быстрый заказ
      </button>
      <dialog ref={ref} aria-label="Быстрый заказ">
        <h2>Быстрый заказ</h2>
        {done ? (
          <p role="status">Учебная заявка оформлена.</p>
        ) : (
          <OrderForm quick onSuccess={() => setDone(true)} />
        )}
        <button onClick={() => ref.current.close()}>Закрыть</button>
      </dialog>
    </>
  );
}
