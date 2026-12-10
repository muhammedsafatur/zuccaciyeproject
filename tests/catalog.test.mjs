import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogOptions, filterProducts } from '../src/app/products/filter.ts';
import { products } from '../src/app/products/products.ts';

test('every product brand, type and color is selectable', () => {
  const options = catalogOptions(products);
  assert.equal(options.brands.length, new Set(products.map(p => p.brand)).size);
  for (const product of products) {
    assert.ok(options.brands.includes(product.brand));
    assert.ok(options.types.includes(product.type));
    assert.ok(options.colors.includes(product.color));
  }
  assert.ok(options.colors.includes('Gümüş'));
  assert.ok(options.brands.includes('BrandZ'));
});

test('Turkish input preserves dotted and dotless i', () => {
  const find = value => filterProducts(products, 'Hepsi', [0, 500], 'Hepsi', 'Hepsi', 'Hepsi', value, '');
  assert.ok(find('   KIRMIZI ').some(p => p.name === 'Kırmızı Tencere'));
  assert.ok(find('ŞİŞE').some(p => p.name === 'Cam Şişe'));
  assert.equal(find('sistemde olmayan ürün').length, 0);
});

test('filters, range boundaries and sort never reorder the original catalog', () => {
  const order = products.map(p => p.id);
  const matches = filterProducts(products, 'Mevcut', [100, 200], 'Hepsi', 'Hepsi', 'Hepsi', '', 'price-desc');
  const prices = matches.map(p => Number(p.price.slice(1)));
  assert.ok(prices.includes(100));
  assert.ok(prices.includes(200));
  assert.ok(matches.every(p => p.stock === 'Mevcut'));
  assert.deepEqual(prices, prices.toSorted((a, b) => b - a));
  assert.deepEqual(products.map(p => p.id), order);
});
