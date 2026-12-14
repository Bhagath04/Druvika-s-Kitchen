import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  computeCatalogStats,
  createEmptyProductDraft,
  createProduct,
  deleteProduct,
  duplicateProduct,
  filterAdminProducts,
  productToDraft,
  toggleProductBestseller,
  toggleProductStock,
  updateProduct,
  validateProductDraft,
} from './adminLogic';

test('validateProductDraft catches missing fields and accepts valid product drafts', () => {
  const emptyDraft = createEmptyProductDraft('pickles');
  const bad = validateProductDraft(emptyDraft);
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.nameTe);
  assert.ok(bad.errors.keyIngredient);
  assert.ok(bad.errors.description);

  const validDraft = {
    ...emptyDraft,
    name: 'Gongura Mutton Special',
    nameTe: 'గోంగూర మటన్ ప్రత్యేక పచ్చడి',
    keyIngredient: 'Boneless Mutton & Red Gongura',
    description: 'Slow-cooked Andhra mutton fused with tangy sun-cured gongura leaves.',
    category: 'non-veg' as const,
    price250g: 469,
    price500g: 899,
    price1kg: 1699,
    isNonVeg: true,
  };
  const good = validateProductDraft(validDraft);
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('createProduct, updateProduct, duplicateProduct, and deleteProduct manage catalog immutably', () => {
  const draft = {
    ...createEmptyProductDraft('non-veg'),
    name: 'Gongura Mutton Special',
    nameTe: 'గోంగూర మటన్ ప్రత్యేక పచ్చడి',
    keyIngredient: 'Boneless Mutton & Red Gongura',
    description: 'Slow-cooked Andhra mutton fused with tangy sun-cured gongura leaves.',
    price250g: 469,
    price500g: 899,
    price1kg: 1699,
    isBestseller: true,
    isNonVeg: true,
  };

  const { catalog: afterCreate, created } = createProduct(PRODUCTS, draft);
  assert.equal(afterCreate.length, PRODUCTS.length + 1);
  assert.equal(afterCreate[0].id, 'gongura-mutton-special');
  assert.equal(created.prices['250g'], 469);
  assert.equal(created.visualKind, 'photo');

  const updatedDraft = {
    ...productToDraft(created),
    price250g: 499,
    inStock: false,
  };
  const afterUpdate = updateProduct(afterCreate, created.id, updatedDraft);
  assert.equal(afterUpdate[0].prices['250g'], 499);
  assert.equal(afterUpdate[0].inStock, false);

  const { catalog: afterDuplicate, duplicated } = duplicateProduct(
    afterUpdate,
    created.id
  );
  assert.ok(duplicated);
  assert.equal(afterDuplicate.length, PRODUCTS.length + 2);
  assert.notEqual(duplicated.id, created.id);
  assert.ok(duplicated.name.includes('(Copy)'));

  const afterDelete = deleteProduct(afterDuplicate, duplicated.id);
  assert.equal(afterDelete.length, PRODUCTS.length + 1);
  assert.equal(
    afterDelete.some((item) => item.id === duplicated.id),
    false
  );
});

test('stock and bestseller toggles and catalog stats work accurately', () => {
  let list = toggleProductStock(PRODUCTS, 'mango-pickle');
  assert.equal(
    list.find((p) => p.id === 'mango-pickle')?.inStock,
    false
  );

  list = toggleProductBestseller(list, 'mango-pickle');
  assert.equal(
    list.find((p) => p.id === 'mango-pickle')?.isBestseller,
    false
  );

  const stats = computeCatalogStats(list);
  assert.equal(stats.total, 47);
  assert.equal(stats.outOfStockCount, 1);
  assert.equal(stats.inStockCount, 46);
  assert.equal(stats.byCategory.pickles, 20);
  assert.equal(stats.byCategory.podis, 11);

  const outOnly = filterAdminProducts(list, {
    category: 'all',
    stockFilter: 'out-of-stock',
    searchQuery: '',
    sortBy: 'default',
  });
  assert.equal(outOnly.length, 1);
  assert.equal(outOnly[0].id, 'mango-pickle');

  const sortedByPriceDesc = filterAdminProducts(list, {
    category: 'non-veg',
    stockFilter: 'all',
    searchQuery: '',
    sortBy: 'price-desc',
  });
  assert.equal(sortedByPriceDesc.length, 5);
  assert.ok(
    sortedByPriceDesc[0].prices['250g'] >= sortedByPriceDesc[4].prices['250g']
  );
});
