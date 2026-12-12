import { Button } from '@mui/material';
import { ShoppingBag, Plus } from 'lucide-react';
import { useCart } from './CartProvider';
import { maxQuantity } from '../utils/cart';
export default function AddButton({ product }) {
  const { lines, change } = useCart();
  const quantity = lines.find((line) => line.product.id === product.id)?.quantity || 0;
  return (
    <Button
      variant={quantity ? 'outlined' : 'contained'}
      disabled={!product.isAvailable || quantity >= maxQuantity}
      onClick={() => change(product.id, quantity + 1)}
    >
      {product.isAvailable && (quantity ? <Plus size={18} /> : <ShoppingBag size={18} />)}
      {!product.isAvailable ? 'Нет в наличии' : quantity ? 'В корзине: ' + quantity : 'В корзину'}
    </Button>
  );
}
