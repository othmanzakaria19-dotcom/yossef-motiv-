import test from 'node:test';
import assert from 'node:assert/strict';
import type { Product } from '../types';
import {
  FREE_SHIPPING_THRESHOLD_DH,
  STANDARD_SHIPPING_DH,
  addToCart,
  calculateCartTotals,
  createDraftProduct,
  createOrderConfirmation,
  filterAccessoryProducts,
  filterCasesBySeries,
  filterProductsByCategory,
  filterProductsByQuery,
  formatPriceDh,
  formatWhatsAppUrl,
  isSafeHrefUrl,
  isSafeImageUrl,
  parseCommaList,
  parseLineList,
  removeFromCart,
  updateCartQuantity,
  validateCheckoutForm,
  validateNewsletterEmail,
  validatePinChange,
  verifyAdminPin,
} from './storeLogic';

const sampleProducts: Product[] = [
  {
    id: 'qcy-melobuds-noir',
    name: 'QCY MeloBuds Pro - Noir',
    category: 'audio',
    priceDh: 399,
    art: 'earbuds-noir',
    description: 'Écouteurs sans fil ANC',
    options: ['Noir'],
    inStock: true,
    specs: ['Bluetooth 5.3', 'ANC 46dB'],
  },
  {
    id: 'qcy-crossky-r70',
    name: 'QCY Crossky R70 - Noir',
    category: 'audio',
    priceDh: 499,
    art: 'earbuds-r70',
    description: 'Écouteurs open-ear sport',
    options: ['Noir'],
    isNew: true,
    inStock: true,
    specs: ['Open-Ear', 'IPX5'],
  },
  {
    id: 'case-17-pm',
    name: 'Coque iPhone 17 Pro Max Orange',
    shortLabel: '17 PRO MAX',
    category: 'coques',
    series: '17',
    priceDh: 199,
    art: 'case-orange',
    description: 'Protection antichoc MagSafe',
    options: ['Orange / Noir'],
    isNew: true,
    inStock: true,
    specs: ['MagSafe'],
  },
  {
    id: 'case-16-pro',
    name: 'Coque iPhone 16 Pro Cuir',
    shortLabel: '16 PRO',
    category: 'coques',
    series: '16',
    priceDh: 179,
    art: 'case-brown',
    description: 'Cuir souple',
    options: ['Marron'],
    inStock: true,
    specs: ['Cuir'],
  },
];

test('formatPriceDh formats whole numbers with Dh suffix', () => {
  assert.equal(formatPriceDh(399), '399 Dh');
  assert.equal(formatPriceDh(499.4), '499 Dh');
});

test('filterProductsByQuery matches accent-insensitively across fields', () => {
  assert.equal(filterProductsByQuery(sampleProducts, 'ecouteurs').length, 2);
  assert.equal(filterProductsByQuery(sampleProducts, 'melobuds')[0]?.id, 'qcy-melobuds-noir');
  assert.equal(filterProductsByQuery(sampleProducts, '17 pro max')[0]?.id, 'case-17-pm');
  assert.equal(filterProductsByQuery(sampleProducts, 'inconnu').length, 0);
});

test('filterCasesBySeries and filterProductsByCategory slice catalog accurately', () => {
  assert.deepEqual(
    filterCasesBySeries(sampleProducts, '17').map((p) => p.id),
    ['case-17-pm']
  );
  assert.deepEqual(
    filterCasesBySeries(sampleProducts, '16').map((p) => p.id),
    ['case-16-pro']
  );
  assert.equal(filterProductsByCategory(sampleProducts, 'new').length, 2);
  assert.equal(filterProductsByCategory(sampleProducts, 'audio').length, 2);
  assert.equal(filterProductsByCategory(sampleProducts, 'all').length, 4);
});

test('cart add, quantity update, remove, and free shipping threshold work', () => {
  let cart = addToCart([], sampleProducts[0]);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  let totals = calculateCartTotals(cart);
  assert.equal(totals.subtotalDh, 399);
  assert.equal(totals.shippingDh, STANDARD_SHIPPING_DH);
  assert.equal(totals.freeShippingRemainingDh, FREE_SHIPPING_THRESHOLD_DH - 399);
  assert.equal(totals.qualifiesForFreeShipping, false);

  cart = addToCart(cart, sampleProducts[2], 'Orange / Noir');
  totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotalDh, 598);
  assert.equal(totals.shippingDh, 0);
  assert.equal(totals.qualifiesForFreeShipping, true);

  cart = updateCartQuantity(cart, cart[0].lineId, 1);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartQuantity(cart, cart[1].lineId, -1);
  assert.equal(cart.length, 1);

  cart = removeFromCart(cart, cart[0].lineId);
  assert.equal(cart.length, 0);
  assert.equal(calculateCartTotals(cart).shippingDh, 0);
});

test('validateCheckoutForm rejects invalid inputs and accepts Moroccan phone numbers', () => {
  const invalid = validateCheckoutForm({
    fullName: 'Al',
    phone: '1234',
    city: '',
    address: 'abc',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.city);
  assert.ok(invalid.errors.address);

  const validLocal = validateCheckoutForm({
    fullName: 'Youssef Benali',
    phone: '06 12 34 56 78',
    city: 'Casablanca',
    address: '24 Boulevard Zerktouni, Maârif',
  });
  assert.equal(validLocal.valid, true);

  const validIntl = validateCheckoutForm({
    fullName: 'Salma Amrani',
    phone: '+212700112233',
    city: 'Berkane',
    address: 'Avenue Mohammed V, N°12',
  });
  assert.equal(validIntl.valid, true);
});

test('validateNewsletterEmail validates email addresses cleanly', () => {
  assert.equal(validateNewsletterEmail('client@fone.ma'), true);
  assert.equal(validateNewsletterEmail('invalid-email'), false);
  assert.equal(validateNewsletterEmail(''), false);
});

test('createOrderConfirmation builds a complete order summary with YM prefix', () => {
  const cart = addToCart([], sampleProducts[1]);
  const order = createOrderConfirmation(
    cart,
    {
      fullName: 'Karim El Idrissi',
      phone: '0661001122',
      city: 'Casablanca',
      address: 'Rue d’Alger, Appt 4',
    },
    4242,
    400,
    25
  );
  assert.equal(order.orderNumber, 'YM-4242');
  assert.equal(order.subtotalDh, 499);
  assert.equal(order.shippingDh, 0);
  assert.equal(order.totalDh, 499);
});

test('admin PIN verification and change validation work accurately', () => {
  assert.equal(verifyAdminPin('1234', '1234'), true);
  assert.equal(verifyAdminPin(' 1234 ', '1234'), true);
  assert.equal(verifyAdminPin('9999', '1234'), false);
  assert.equal(verifyAdminPin('', ''), false);

  assert.equal(validatePinChange('12', '12').valid, false);
  assert.equal(validatePinChange('5678', '1234').valid, false);
  assert.equal(validatePinChange('2026', '2026').valid, true);
});

test('formatWhatsAppUrl normalizes Moroccan numbers cleanly', () => {
  assert.equal(formatWhatsAppUrl('06 61 00 00 01'), 'https://wa.me/212661000001');
  assert.equal(
    formatWhatsAppUrl('+212 6 61 00 00 01', 'Salam'),
    'https://wa.me/212661000001?text=Salam'
  );
});

test('isSafeHrefUrl and isSafeImageUrl block unsafe schemes', () => {
  assert.equal(isSafeHrefUrl('https://instagram.com/youssef'), true);
  assert.equal(isSafeHrefUrl('http://example.com'), true);
  assert.equal(isSafeHrefUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHrefUrl('data:text/html,<script>'), false);

  assert.equal(isSafeImageUrl('/src/assets/images/test.jpg'), true);
  assert.equal(isSafeImageUrl('https://example.com/logo.png'), true);
  assert.equal(isSafeImageUrl('data:image/png;base64,abc123'), true);
  assert.equal(isSafeImageUrl('data:text/html;base64,abc'), false);
  assert.equal(isSafeImageUrl('javascript:alert(1)'), false);
});

test('parseCommaList, parseLineList, createDraftProduct, and filterAccessoryProducts work', () => {
  assert.deepEqual(parseCommaList(' Noir, Blanc , , Orange '), ['Noir', 'Blanc', 'Orange']);
  assert.deepEqual(parseLineList(' MagSafe \n\n Garantie '), ['MagSafe', 'Garantie']);

  const chargeProduct = createDraftProduct('charge', 'p-charge-1');
  assert.equal(chargeProduct.id, 'p-charge-1');
  assert.equal(chargeProduct.category, 'charge');
  assert.equal(chargeProduct.series, undefined);

  const caseProduct = createDraftProduct('coques', 'p-case-1');
  assert.equal(caseProduct.category, 'coques');
  assert.equal(caseProduct.series, '17');

  const combined = [...sampleProducts, chargeProduct];
  assert.deepEqual(
    filterAccessoryProducts(combined).map((p) => p.id),
    ['p-charge-1']
  );
});
