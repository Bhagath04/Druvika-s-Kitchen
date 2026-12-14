import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import { calculateCartSummary } from './storeLogic';
import {
  addAdminInquiry,
  addAdminUser,
  addPromoCode,
  buildManualOrderLine,
  computeAdminOverviewMetrics,
  createEmptyUserDraft,
  createInitialAdminOpsState,
  deleteAdminOrder,
  deleteAdminUser,
  filterAdminOrders,
  filterAdminPayments,
  filterAdminUsers,
  recordOrderAndPayment,
  toggleAdminUserStatus,
  togglePromoCode,
  updateInquiryStatus,
  updateOrderStatus,
  updatePaymentRecord,
  validatePromoDraft,
  validateStoreSettings,
  validateUserDraft,
} from './adminOpsLogic';

test('initial admin operations state starts strictly blank for users, orders, payments, and inquiries', () => {
  const state = createInitialAdminOpsState();
  assert.equal(state.users.length, 0);
  assert.equal(state.orders.length, 0);
  assert.equal(state.payments.length, 0);
  assert.equal(state.inquiries.length, 0);
  assert.equal(state.promos.length, 1);
  assert.equal(state.promos[0].code, 'SPICE10');

  const metrics = computeAdminOverviewMetrics(PRODUCTS, state);
  assert.equal(metrics.totalProducts, PRODUCTS.length);
  assert.equal(metrics.totalUsers, 0);
  assert.equal(metrics.totalOrders, 0);
  assert.equal(metrics.collectedRevenue, 0);
  assert.equal(metrics.pendingPaymentsAmount, 0);
  assert.equal(metrics.totalInquiriesCount, 0);
});

test('user validation, creation, status toggle, filtering, and deletion work cleanly', () => {
  const empty = createEmptyUserDraft();
  const invalid = validateUserDraft(empty);
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);

  let state = createInitialAdminOpsState();
  const { state: s1, created } = addAdminUser(state, {
    ...empty,
    name: 'Lakshmi Devi',
    phone: '9876543210',
    email: 'lakshmi@example.com',
    city: 'Hyderabad',
    role: 'customer',
    status: 'active',
  });
  state = s1;
  assert.equal(state.users.length, 1);
  assert.equal(created.status, 'active');

  state = toggleAdminUserStatus(state, created.id);
  assert.equal(state.users[0].status, 'blocked');

  const filtered = filterAdminUsers(state.users, {
    searchQuery: 'lakshmi',
    roleFilter: 'customer',
    statusFilter: 'blocked',
  });
  assert.equal(filtered.length, 1);

  state = deleteAdminUser(state, created.id);
  assert.equal(state.users.length, 0);
});

test('recording orders creates linked payments, upserts customers without duplicates, and updates payment revenue', () => {
  let state = createInitialAdminOpsState();
  const mango = PRODUCTS[0];
  const line = buildManualOrderLine(mango, '500g', 2);
  const subtotal = line.unitPrice * line.quantity;

  const first = recordOrderAndPayment(state, {
    customerName: 'Suresh Reddy',
    customerPhone: '9123456780',
    customerAddress: '12 Jubilee Hills',
    customerPincode: '500033',
    items: [line],
    subtotal,
    discountAmount: 0,
    promoCode: null,
    shippingCost: 0,
    total: subtotal,
    paymentMethod: 'cod',
    source: 'whatsapp',
  });
  state = first.state;

  assert.equal(state.orders.length, 1);
  assert.equal(state.payments.length, 1);
  assert.equal(state.users.length, 1);
  assert.equal(state.users[0].ordersCount, 1);
  assert.equal(state.payments[0].status, 'pending');

  // Repeat order from same phone updates customer totals rather than duplicating user
  const second = recordOrderAndPayment(state, {
    customerName: 'Suresh Reddy',
    customerPhone: '+91 91234-56780',
    customerAddress: '12 Jubilee Hills',
    customerPincode: '500033',
    items: [line],
    subtotal,
    discountAmount: 0,
    promoCode: null,
    shippingCost: 0,
    total: subtotal,
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    paymentReference: 'UTR998877',
    source: 'storefront',
  });
  state = second.state;

  assert.equal(state.orders.length, 2);
  assert.equal(state.payments.length, 2);
  assert.equal(state.users.length, 1);
  assert.equal(state.users[0].ordersCount, 2);
  assert.equal(state.users[0].totalSpent, subtotal * 2);

  // Mark first COD payment as paid and check collected revenue
  state = updatePaymentRecord(state, first.payment.id, {
    status: 'paid',
    referenceId: 'CASH-01',
  });
  state = updateOrderStatus(state, first.order.id, 'delivered');

  const metrics = computeAdminOverviewMetrics(PRODUCTS, state);
  assert.equal(metrics.collectedRevenue, subtotal * 2);
  assert.equal(metrics.pendingPaymentsAmount, 0);
  assert.equal(metrics.deliveredOrders, 1);

  assert.equal(
    filterAdminOrders(state.orders, {
      searchQuery: 'Suresh',
      statusFilter: 'delivered',
    }).length,
    1
  );
  assert.equal(
    filterAdminPayments(state.payments, {
      searchQuery: 'UTR998877',
      statusFilter: 'paid',
      methodFilter: 'upi',
    }).length,
    1
  );

  // Deleting an order removes its linked payment too
  state = deleteAdminOrder(state, first.order.id);
  assert.equal(state.orders.length, 1);
  assert.equal(state.payments.length, 1);
});

test('custom promos, inquiries, and live cart summary config integrate properly', () => {
  let state = createInitialAdminOpsState();

  const promoCheck = validatePromoDraft(
    { code: 'FESTIVE20', label: 'Festive 20% Off', percentOff: 20, minOrderAmount: 500 },
    state.promos
  );
  assert.equal(promoCheck.valid, true);

  state = addPromoCode(state, {
    code: 'FESTIVE20',
    label: 'Festive 20% Off',
    percentOff: 20,
    minOrderAmount: 500,
  });

  const summaryApplied = calculateCartSummary(
    [
      {
        key: 'p1:500g',
        productId: 'p1',
        name: 'Mango Pickle',
        nameTe: 'మామిడికాయ పచ్చడి',
        weight: '500g',
        unitPrice: 600,
        quantity: 1,
        image: '',
      },
    ],
    'FESTIVE20',
    {
      freeShippingThreshold: 700,
      standardShippingFee: 50,
      promoCodes: state.promos,
    }
  );
  assert.equal(summaryApplied.discountAmount, 120);
  assert.equal(summaryApplied.shippingCost, 50);
  assert.equal(summaryApplied.total, 530);

  // Pausing promo disables discount
  state = togglePromoCode(state, 'FESTIVE20');
  const summaryPaused = calculateCartSummary(
    [
      {
        key: 'p1:500g',
        productId: 'p1',
        name: 'Mango Pickle',
        nameTe: 'మామిడికాయ పచ్చడి',
        weight: '500g',
        unitPrice: 600,
        quantity: 1,
        image: '',
      },
    ],
    'FESTIVE20',
    { promoCodes: state.promos }
  );
  assert.equal(summaryPaused.discountAmount, 0);

  // Inquiries
  const inq = addAdminInquiry(state, {
    type: 'bulk-gifting',
    name: 'Kavya',
    contact: 'kavya@example.com',
    details: 'Wedding Return Favours · 50–150 Jars',
  });
  state = updateInquiryStatus(inq.state, inq.created.id, 'contacted');
  assert.equal(state.inquiries.length, 1);
  assert.equal(state.inquiries[0].status, 'contacted');

  // Settings validation blocks disabling all payment methods
  const badSettings = validateStoreSettings({
    ...state.settings,
    enableUpi: false,
    enableCod: false,
    enableBankTransfer: false,
    gateway: {
      ...state.settings.gateway,
      enableCards: false,
      enableNetbanking: false,
    },
  });
  assert.equal(badSettings.valid, false);

  // Invalid UPI VPA fails validation
  const badUpi = validateStoreSettings({
    ...state.settings,
    upiId: 'not-a-valid-upi',
  });
  assert.equal(badUpi.valid, false);

  // Negative COD cap fails validation
  const badCod = validateStoreSettings({
    ...state.settings,
    gateway: {
      ...state.settings.gateway,
      codMaxOrderAmount: -100,
    },
  });
  assert.equal(badCod.valid, false);

  // Valid Cashfree live config passes validation
  const goodGateway = validateStoreSettings({
    ...state.settings,
    upiId: 'druvika@okaxis',
    gateway: {
      ...state.settings.gateway,
      provider: 'cashfree',
      mode: 'live',
      codMaxOrderAmount: 2000,
      codFee: 25,
      refundWindowDays: 7,
    },
  });
  assert.equal(goodGateway.valid, true);
});
