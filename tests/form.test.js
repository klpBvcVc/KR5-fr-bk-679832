import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blank, validate } from '../src/utils/validation.js';
const valid = {
  ...blank,
  name: 'Иван',
  phone: '+7 (900) 000-00-00',
  email: 'ivan@example.org',
  agree: true,
};
test('Проверка полей заявки и согласия', () => {
  assert.deepEqual(validate(valid), {});
  assert.deepEqual(Object.keys(validate(blank)), ['name', 'phone', 'email', 'agree']);
  for (const [field, value] of Object.entries({
    name: ' Я ',
    email: 'mail@',
    phone: '123',
    comment: '?',
  })) {
    assert.ok(validate({ ...valid, [field]: value })[field]);
  }
});
test('В быстром заказе достаточно имени, телефона и согласия', () => {
  assert.deepEqual(validate({ ...valid, email: '' }, true), {});
  assert.ok(validate({ ...valid, phone: 'bad' }, true).phone);
});
