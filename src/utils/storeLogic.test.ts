import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, MINI_TASTING_UPSELL } from '../data/catalog';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  addCartItem,
  updateCartItemQuantity,
  removeCartItem,
  calculateCartSummary,
  filterProducts,
  calculateTastingBoxPricing,
  validateCheckoutForm,
  validateNewsletterEmail,
  formatINR,
} from './storeLogic';

test('catalog contains all 47 menu items with authentic English and Telugu labels', () => {
  assert.equal(PRODUCTS.length, 47);

  const pickles = PRODUCTS.filter((p) => p.category === 'pickles');
  const podis = PRODUCTS.filter((p) => p.category === 'podis');
  const chutneys = PRODUCTS.filter((p) => p.category === 'chutneys');
  const nonVeg = PRODUCTS.filter((p) => p.category === 'non-veg');
  const snacks = PRODUCTS.filter((p) => p.category === 'snacks');

  assert.equal(pickles.length, 20);
  assert.equal(podis.length, 11);
  assert.equal(chutneys.length, 9);
  assert.equal(nonVeg.length, 5);
  assert.equal(snacks.length, 2);

  for (const product of PRODUCTS) {
    assert.ok(product.name.trim().length > 0, `Missing EN name for ${product.id}`);
    assert.ok(product.nameTe.trim().length > 0, `Missing TE name for ${product.id}`);
    assert.ok(product.descriptionTe.trim().length > 0, `Missing TE desc for ${product.id}`);
    assert.equal(product.visualKind, 'photo', `Expected real photo visualKind for ${product.id}`);
    assert.ok(
      product.image.startsWith('/src/assets/images/'),
      `Expected local studio photo for ${product.id}`
    );
  }
});

test('filterProducts filters by category, pairing, and English or Telugu search query', () => {
  const podis = filterProducts(PRODUCTS, {
    category: 'podis',
    pairing: null,
    searchQuery: '',
  });
  assert.equal(podis.length, 11);
  assert.ok(podis.every((p) => p.category === 'podis'));

  const teluguSearch = filterProducts(PRODUCTS, {
    category: 'all',
    pairing: null,
    searchQuery: 'బూంది',
  });
  assert.ok(teluguSearch.some((p) => p.id === 'kara-boondi'));

  const prawnsSearch = filterProducts(PRODUCTS, {
    category: 'all',
    pairing: null,
    searchQuery: 'రొయ్యల',
  });
  assert.equal(prawnsSearch.length, 1);
  assert.equal(prawnsSearch[0].id, 'prawns-pickle');

  const curdRice = filterProducts(PRODUCTS, {
    category: 'all',
    pairing: 'curd-rice',
    searchQuery: '',
  });
  assert.ok(curdRice.some((p) => p.id === 'lemon-pickle'));
  assert.ok(curdRice.some((p) => p.id === 'amla-pickle'));
});

test('cart item addition, increment, decrement, and removal', () => {
  let cart = addCartItem([], {
    key: 'mango-pickle:250g',
    productId: 'mango-pickle',
    name: 'Mango Pickle (Avakaya)',
    weight: '250g',
    unitPrice: 249,
    image: '/img.jpg',
  });
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addCartItem(cart, {
    key: 'mango-pickle:250g',
    productId: 'mango-pickle',
    name: 'Mango Pickle (Avakaya)',
    weight: '250g',
    unitPrice: 249,
    image: '/img.jpg',
  });
  assert.equal(cart[0].quantity, 2);

  cart = updateCartItemQuantity(cart, 'mango-pickle:250g', -1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartItemQuantity(cart, 'mango-pickle:250g', -1);
  assert.equal(cart.length, 0);

  const withUpsell = addCartItem([], {
    key: `${MINI_TASTING_UPSELL.id}:${MINI_TASTING_UPSELL.weight}`,
    productId: MINI_TASTING_UPSELL.id,
    name: MINI_TASTING_UPSELL.name,
    weight: MINI_TASTING_UPSELL.weight,
    unitPrice: MINI_TASTING_UPSELL.price,
    image: MINI_TASTING_UPSELL.image,
  });
  assert.equal(
    removeCartItem(withUpsell, `${MINI_TASTING_UPSELL.id}:100g`).length,
    0
  );
});

test('calculateCartSummary computes free shipping progress, threshold, and SPICE10 promo', () => {
  const belowThreshold = calculateCartSummary([
    {
      key: 'mango-pickle:250g',
      productId: 'mango-pickle',
      name: 'Mango Pickle (Avakaya)',
      weight: '250g',
      unitPrice: 249,
      quantity: 1,
      image: '/img.jpg',
    },
  ]);

  assert.equal(belowThreshold.subtotal, 249);
  assert.equal(belowThreshold.hasFreeShipping, false);
  assert.equal(belowThreshold.shippingCost, STANDARD_SHIPPING_FEE);
  assert.equal(belowThreshold.amountToFreeShipping, FREE_SHIPPING_THRESHOLD - 249);
  assert.equal(belowThreshold.total, 249 + STANDARD_SHIPPING_FEE);

  const unlocked = calculateCartSummary(
    [
      {
        key: 'mutton-pickle:500g',
        productId: 'mutton-pickle',
        name: 'Mutton Pickle',
        weight: '500g',
        unitPrice: 859,
        quantity: 1,
        image: '/img.jpg',
      },
    ],
    'spice10'
  );

  assert.equal(unlocked.subtotal, 859);
  assert.equal(unlocked.hasFreeShipping, true);
  assert.equal(unlocked.shippingCost, 0);
  assert.equal(unlocked.discountAmount, 86);
  assert.equal(unlocked.total, 773);
  assert.equal(unlocked.freeShippingProgress, 100);
});

test('tasting box pricing applies 15% bundle discount across 3 selected jars', () => {
  const pricing = calculateTastingBoxPricing(
    ['mango-pickle', 'gongura-pickle', 'garlic-pickle'],
    PRODUCTS
  );
  // 249 + 259 + 259 = 767
  assert.equal(pricing.originalTotal, 767);
  assert.equal(pricing.bundlePrice, Math.round(767 * 0.85));
  assert.equal(pricing.savings, 767 - pricing.bundlePrice);
});

test('checkout and newsletter validation catch invalid inputs and accept valid ones', () => {
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('spice.lover@example.com').valid, true);

  const badCheckout = validateCheckoutForm({
    fullName: 'A',
    phone: '12345',
    address: 'Short',
    pincode: '5600',
    paymentMethod: 'upi',
  });
  assert.equal(badCheckout.valid, false);

  const goodCheckout = validateCheckoutForm({
    fullName: 'Priya Nair',
    phone: '8317627821',
    address: '42 Banjara Hills, Hyderabad',
    pincode: '500034',
    paymentMethod: 'cod',
  });
  assert.equal(goodCheckout.valid, true);
  assert.equal(formatINR(1649), '₹1,649');
});
