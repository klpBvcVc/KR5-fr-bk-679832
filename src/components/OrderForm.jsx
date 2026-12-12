import { useState, useEffect } from 'react';
import { Button, TextField, Stack, FormControlLabel, Checkbox, Alert } from '@mui/material';
import { blank, validate } from '../utils/validation';
import useStoredState from '../hooks/useStoredState';
const fields = [
  ['name', 'Имя', 'text'],
  ['phone', 'Телефон', 'tel'],
  ['email', 'Электронная почта', 'email'],
  ['comment', 'Комментарий', 'text'],
];

export default function OrderForm({ quick = false, onSuccess }) {
  const [draft, setDraft, failed] = useStoredState('draft', null, (v) =>
    Object.keys(blank).every((key) => typeof v[key] === 'string'),
  );
  const [data, setData] = useState((!quick && draft) || blank);
  const [checked, setChecked] = useState(false);
  const [pending, setPending] = useState(false);
  const validation = validate(data, quick);
  const errors = checked ? validation : {};
  function update(name, value) {
    const next = { ...data, [name]: value };
    setData(next);
    if (!quick && draft) setDraft({ ...next, agree: false });
  }
  function submit(e) {
    e.preventDefault();
    setChecked(true);
    const first = Object.keys(validation)[0];
    if (first) {
      e.currentTarget.elements.namedItem(first).focus();
      return;
    }
    setPending(true);
  }
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      if (!quick) setDraft(null);
      onSuccess();
    }, 500);
    return () => clearTimeout(timer);
  }, [pending, quick, onSuccess, setDraft]);
  return (
    <Stack component="form" onSubmit={submit} noValidate spacing={2.25}>
      {(quick ? fields.slice(0, 2) : fields).map(([key, title, type]) => (
        <TextField
          key={key}
          label={title}
          name={key}
          type={type}
          required={key !== 'comment'}
          multiline={key === 'comment'}
          minRows={key === 'comment' ? 2 : undefined}
          value={data[key]}
          disabled={pending}
          onChange={(e) => update(key, e.target.value)}
          error={!!errors[key]}
          helperText={errors[key]}
        />
      ))}
      <FormControlLabel
        control={
          <Checkbox
            disabled={pending}
            name="agree"
            checked={!!data.agree}
            onChange={(e) => update('agree', e.target.checked)}
          />
        }
        label="Согласен на обработку данных"
      />
      {errors.agree && <Alert severity="error">{errors.agree}</Alert>}
      {!quick && (
        <div>
          <FormControlLabel
            control={
              <Checkbox
                disabled={pending}
                checked={!!draft}
                onChange={(e) => setDraft(e.target.checked ? { ...data, agree: false } : null)}
              />
            }
            label="Сохранить черновик на этом устройстве"
          />
          {draft && (
            <Button
              disabled={pending}
              onClick={() => {
                setDraft(null);
                setData(blank);
                setChecked(false);
              }}
            >
              Очистить черновик
            </Button>
          )}
          {failed && <Alert severity="warning">Черновик сохранить не удалось.</Alert>}
        </div>
      )}
      <small>Учебная заявка. Данные не отправляются, оплата не требуется.</small>
      <Button variant="contained" type="submit" disabled={pending}>
        {pending ? 'Отправляем…' : 'Оформить заявку'}
      </Button>
    </Stack>
  );
}
