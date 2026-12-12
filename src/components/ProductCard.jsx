import { Card, CardContent, CardActions, Typography, Chip } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { money } from '../utils/format';
import ProductImage from './ProductImage';
import AddButton from './AddButton';
export default function ProductCard({ product }) {
  const { pathname, search, state } = useLocation();
  const catalog = pathname === '/catalog' ? pathname + search : state?.catalog;
  return (
    <Card component="article" className="item">
      <Link to={'/catalog/' + product.id} state={{ catalog }}>
        <ProductImage product={product} />
        {product.badge && (
          <Chip
            className="tag"
            size="small"
            color={product.badge === 'sale' ? 'primary' : 'default'}
            label={product.badge === 'sale' ? 'Распродажа' : 'Новинка'}
          />
        )}
        <CardContent>
          <h3>{product.title}</h3>
          <Typography color="text.secondary" variant="body2">
            {product.summary}
          </Typography>
        </CardContent>
      </Link>
      <CardActions disableSpacing>
        <strong>{money(product.price)}</strong>
        <AddButton product={product} />
      </CardActions>
    </Card>
  );
}
