import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { eligible, itemDiscount, itemRates } from '../utils/cart';
import { money } from '../utils/format';
import ProductImage from './ProductImage';

export default function PromoDialog({ lines, choice, setChoice, save }) {
  const { code, id } = choice;
  const close = () => setChoice(null);
  return (
    <Dialog open onClose={close} fullWidth maxWidth="xs">
      <DialogTitle>Выберите товар для скидки</DialogTitle>
      <DialogContent>
        <p>Скидка {itemRates[code]}% действует на одну единицу.</p>
        {eligible(lines, code).map(({ product }) => {
          const discount = itemDiscount(product.price, code);
          return (
            <button
              className="choice"
              key={product.id}
              aria-pressed={id === product.id}
              onClick={() => setChoice({ code, id: product.id })}
            >
              <ProductImage product={product} />
              <span>
                {product.title}
                <br />
                <s>{money(product.price)}</s> <strong>{money(product.price - discount)}</strong>
                <br />
                Скидка {money(discount)}
              </span>
            </button>
          );
        })}
      </DialogContent>
      <DialogActions>
        <Button onClick={close}>Отмена</Button>
        <Button variant="contained" disabled={!id} onClick={() => save(code, id)}>
          Подтвердить
        </Button>
      </DialogActions>
    </Dialog>
  );
}
