import { useState } from 'react';
import { Button, TextField, Alert } from '@mui/material';
import { eligible, normalizeCode, itemRates } from '../utils/cart';
import { useCart } from './CartProvider';
import PromoDialog from './PromoDialog';

export default function PromoForm() {
  const { lines, promo, apply } = useCart();
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [choice, setChoice] = useState(null);
  function save(code, id) {
    const message = apply({ code, id });
    setError(message);
    if (!message) setInput('');
    setChoice(null);
  }
  function request(code) {
    setError('');
    if (Object.hasOwn(itemRates, code)) {
      if (!eligible(lines, code).length) {
        setError('Для BOOTS15 добавьте ботинки челси или ботинки на шнуровке.');
        return;
      }
      setChoice({ code, id: promo?.code === code ? promo.id : null });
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
        <TextField
          label="Промокод"
          size="small"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError('');
          }}
        />
        <Button type="submit" variant="outlined" disabled={!input.trim()}>
          Применить
        </Button>
      </form>
      {error && <Alert severity="error">{error}</Alert>}
      {promo && (
        <div className="applied">
          <span role="status">{promo.code} применён</span>
          {promo.id && (
            <Button size="small" onClick={() => request(promo.code)}>
              Изменить выбор
            </Button>
          )}
          <Button
            size="small"
            onClick={() => {
              apply(null);
              setError('');
            }}
          >
            Снять
          </Button>
        </div>
      )}
      {choice && <PromoDialog lines={lines} choice={choice} setChoice={setChoice} save={save} />}
    </>
  );
}
