import { useState } from 'react';
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from '@mui/material';
import { eligible, normalizeCode, getSummary } from '../utils/cart';
import { money } from '../utils/format';
import { useCart } from './CartProvider';
import ProductImage from './ProductImage';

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
    if (code === '2026' || code === 'BOOTS15') {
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
      <Dialog open={!!choice} onClose={() => setChoice(null)} fullWidth maxWidth="xs">
        <DialogTitle>Выберите товар для скидки</DialogTitle>
        <DialogContent>
          <p>Скидка {choice?.code === '2026' ? '26' : '15'}% действует на одну единицу.</p>
          {choice &&
            eligible(lines, choice.code).map(({ product }) => {
              const { id, title, price } = product;
              const { discount } = getSummary(lines, { code: choice.code, id });
              return (
                <button
                  className="choice"
                  key={id}
                  aria-pressed={choice.id === id}
                  onClick={() => setChoice({ ...choice, id })}
                >
                  <ProductImage product={product} />
                  <span>
                    {title}
                    <br />
                    <s>{money(price)}</s> <strong>{money(price - discount)}</strong>
                    <br />
                    Скидка {money(discount)}
                  </span>
                </button>
              );
            })}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChoice(null)}>Отмена</Button>
          <Button
            variant="contained"
            disabled={!choice?.id}
            onClick={() => save(choice.code, choice.id)}
          >
            Подтвердить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
