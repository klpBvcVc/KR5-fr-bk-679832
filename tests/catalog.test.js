import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaults, selectProducts } from '../src/utils/catalog.js';
const items = [
  { title: 'Жёлтый', price: 100, category: 'a', isAvailable: true },
  { title: 'Белый', price: 20, category: 'b', badge: 'sale' },
];
const find = (values) => selectProducts(items, { ...defaults, ...values }).map((p) => p.price);
test('Поиск и пересечение фильтров', () => {
  assert.deepEqual(find({ q: ' жЕЛ ', stock: '1', min: '100' }), [100]);
  assert.deepEqual(find({ category: 'b', badge: 'sale', max: '20' }), [20]);
  assert.deepEqual(find({ min: '101', max: '15' }), []);
});
test('Сортировка сохраняет исходный порядок массива', () => {
  assert.deepEqual(find({ sort: 'asc' }), [20, 100]);
  assert.deepEqual(find({ sort: 'za' }), [100, 20]);
  assert.deepEqual(find({}), [100, 20]);
});
