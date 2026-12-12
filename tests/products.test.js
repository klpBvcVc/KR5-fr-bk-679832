import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { boots } from '../src/utils/cart.js';
import { featuredIds, COMPARE_IDS, SIZE_TABLES } from '../src/data/shop.js';
const products = JSON.parse(readFileSync('public/products.json', 'utf8'));
test('Карточки, варианты изображений и ссылки на товары', () => {
  const ids = new Set(products.map((p) => p.id));
  assert.equal(ids.size, products.length);
  for (const id of [...featuredIds, ...COMPARE_IDS, ...boots]) assert.ok(ids.has(id));
  for (const p of products) {
    assert.ok(SIZE_TABLES[p.sizes]);
    assert.ok(p.related.every((id) => id !== p.id && ids.has(id)));
    assert.ok(existsSync('public/' + p.image));
    for (const width of [320, 640])
      assert.ok(existsSync('public/images/responsive/' + p.id + '-' + width + '.webp'));
  }
});
