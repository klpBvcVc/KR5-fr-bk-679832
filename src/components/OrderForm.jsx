import { useState } from 'react';
import { blank, validate } from '../utils/validation';
import useStoredState from '../hooks/useStoredState';
const fields = {
  name: 'Имя',
  phone: 'Телефон',
  email: 'Электронная почта',
  comment: 'Комментарий',
};
export default function OrderForm({ quick = false, onSuccess }) {
  const [draft, setDraft, failed] = useStoredState('draft', null, (v) =>
    Object.keys(blank).every((key) => typeof v[key] === 'string'),
  );
  const [data, setData] = useState((!quick && draft) || blank);
  const [checked, setChecked] = useState(false);
  const [pending, setPending] = useState(false);
  const errors = checked ? validate(data, quick) : {};
  function update(name, value) {
    const next = { ...data, [name]: value };
    setData(next);
    if (!quick && draft) setDraft({ ...next, agree: false });
  }
  async function submit(e) {
    e.preventDefault();
    setChecked(true);
    const first = Object.keys(validate(data, quick))[0];
    if (first) {
      e.currentTarget.elements.namedItem(first).focus();
      return;
    }
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (!quick) setDraft(null);
    onSuccess();
  }
  return (
    <form onSubmit={submit} noValidate className="order">
      {Object.entries(fields)
        .filter(([key]) => !quick || ['name', 'phone'].includes(key))
        .map(([key, title]) => (
          <label key={key}>
            {title}
            <input
              name={key}
              value={data[key]}
              disabled={pending}
              onChange={(e) => update(key, e.target.value)}
            />
            {errors[key] && <small role="alert">{errors[key]}</small>}
          </label>
        ))}
      <label>
        <input
          name="agree"
          type="checkbox"
          checked={!!data.agree}
          onChange={(e) => update('agree', e.target.checked)}
        />{' '}
        Согласен на обработку данных
      </label>
      {errors.agree && <small role="alert">{errors.agree}</small>}
      {!quick && (
        <>
          <label>
            <input
              type="checkbox"
              checked={!!draft}
              onChange={(e) => setDraft(e.target.checked ? { ...data, agree: false } : null)}
            />{' '}
            Сохранить черновик на этом устройстве
          </label>
          {draft && (
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setData(blank);
                setChecked(false);
              }}
            >
              Очистить черновик
            </button>
          )}
          {failed && <p>Черновик сохранить не удалось.</p>}
        </>
      )}
      <button disabled={pending}>{pending ? 'Отправляем…' : 'Оформить заявку'}</button>
    </form>
  );
}
