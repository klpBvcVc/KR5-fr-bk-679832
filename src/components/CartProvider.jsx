import { createContext, useContext } from 'react';
import { emptyCart, getLines, getSummary, maxQuantity } from '../utils/cart';
import useStoredState from '../hooks/useStoredState';
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);
const validCart = (value) =>
  typeof value.quantities === 'object' &&
  value.quantities !== null &&
  !Array.isArray(value.quantities);
export default function CartProvider({ products, children }) {
  const [cart, setCart, failed] = useStoredState('cart', emptyCart, validCart);
  const lines = getLines(products, cart.quantities);
  const summary = getSummary(lines, cart.promo);
  function change(id, quantity) {
    const quantities = { ...cart.quantities };
    if (quantity <= 0) delete quantities[id];
    else quantities[id] = Math.min(quantity, maxQuantity);
    const promo = getSummary(getLines(products, quantities), cart.promo).error ? null : cart.promo;
    setCart({ quantities, promo });
  }
  function apply(promo) {
    const { error } = getSummary(lines, promo);
    if (!error) setCart({ ...cart, promo });
    return error;
  }
  const value = {
    lines,
    summary,
    change,
    apply,
    failed,
    promo: summary.error ? null : cart.promo,
    clear: () => setCart(emptyCart),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
