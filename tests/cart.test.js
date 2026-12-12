import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLines, getSummary, normalizeCode } from '../src/utils/cart.js';
const boots = { id: 'lace-boots', price: 8990, isAvailable: true };
const jeans = { id: 'jeans', price: 4990, isAvailable: true };
const lines = getLines([jeans, boots], { jeans: 2, 'lace-boots': 1 });
const summary = (code, id) => getSummary(lines, { code: normalizeCode(code), id });
test('Скидки на весь заказ', () => {
  assert.equal(summary(' shop10 ').discount, 1897);
  assert.equal(summary('MINUS500').discount, 500);
  for (const code of ['грабёж', 'ГРАБЕЖ']) assert.equal(summary(code).total, 0);
});
test('Скидки на одну единицу, даже если в строке две вещи', () => {
  assert.equal(summary('2026', 'jeans').discount, 1297);
  assert.equal(summary('BOOTS15', boots.id).discount, 1349);
  assert.equal(summary('DUO20').discount, 998);
});
test('Проверка условий и удалённого товара', () => {
  for (const code of ['MINUS500', 'DUO20', '2026', 'BOOTS15', 'unknown']) {
    const result = getSummary(
      lines.slice(0, 1).map((item) => ({ ...item, quantity: 1 })),
      { code, id: boots.id },
    );
    assert.ok(result.error);
    assert.equal(result.discount, 0);
  }
  assert.ok(summary('BOOTS15', 'jeans').error);
  assert.equal(getSummary([], { code: 'SHOP10' }).total, 0);
});
test('Повреждённые записи и отсутствие товара', () => {
  assert.deepEqual(
    getLines([jeans, { ...boots, isAvailable: false }], { jeans: -1, 'lace-boots': 1 }),
    [],
  );
  assert.equal(getLines([jeans], { jeans: 500 })[0].quantity, 99);
});
