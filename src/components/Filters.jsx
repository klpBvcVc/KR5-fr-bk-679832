import {
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  FormControlLabel,
  Button,
} from '@mui/material';
import { RotateCcw } from 'lucide-react';
import { badges, categories, orders } from '../utils/catalog';
export default function Filters({ filters, update, reset }) {
  function field(name) {
    return { value: filters[name], onChange: (e) => update(name, e.target.value), size: 'small' };
  }
  function list(name, label, options, placeholder) {
    return (
      <FormControl size="small">
        <InputLabel id={name}>{label}</InputLabel>
        <Select
          labelId={name}
          label={label}
          {...field(name)}
          value={Object.hasOwn(options, filters[name]) ? filters[name] : ''}
        >
          <MenuItem value="">{placeholder}</MenuItem>
          {Object.entries(options).map(([id, text]) => (
            <MenuItem key={id} value={id}>
              {text}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }
  return (
    <div className="filters">
      <TextField label="Поиск" type="search" {...field('q')} placeholder="Название товара" />
      {list('category', 'Категория', categories, 'Все категории')}
      {list('badge', 'Подборка', badges, 'Все товары')}
      {list('sort', 'Сортировка', orders, 'По умолчанию')}
      <div className="prices">
        {['min', 'max'].map((key) => (
          <TextField
            key={key}
            type="number"
            label={key === 'min' ? 'От, ₽' : 'До, ₽'}
            slotProps={{ htmlInput: { min: 0 } }}
            {...field(key)}
          />
        ))}
      </div>
      <FormControlLabel
        control={
          <Checkbox
            checked={!!filters.stock}
            onChange={(e) => update('stock', e.target.checked ? '1' : '')}
          />
        }
        label="Только в наличии"
      />
      <Button onClick={reset}>
        <RotateCcw size={16} />
        Сбросить фильтры
      </Button>
    </div>
  );
}
