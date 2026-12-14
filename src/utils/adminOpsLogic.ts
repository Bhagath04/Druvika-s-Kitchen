import type { CartItem, Product, WeightOption } from '../data/catalog';
import { KITCHEN_PHONE_RAW } from '../data/catalog';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type CartSummary,
} from './storeLogic';

export const ADMIN_OPS_STORAGE_KEY = 'druvika_kitchen_admin_ops_v1';

export type UserRole = 'customer' | 'staff' | 'admin';
export type UserStatus = 'active' | 'blocked';

export interface AdminUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  role: UserRole;
  status: UserStatus;
  notes: string;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
}

export interface UserDraft {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  role: UserRole;
  status: UserStatus;
  notes: string;
}

export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'packed'
  | 'out-for-delivery'
  | 'delivered'
  | 'cancelled';

export type OrderSource = 'storefront' | 'whatsapp' | 'phone' | 'manual';

export interface OrderLineItem {
  productId: string;
  name: string;
  weight: string;
  unitPrice: number;
  quantity: number;
}

export interface AdminOrder {
  id: string;
  customerId: string | null;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerPincode: string;
  items: OrderLineItem[];
  subtotal: number;
  discountAmount: number;
  promoCode: string | null;
  shippingCost: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  source: OrderSource;
  notes: string;
  createdAt: string;
}

export type PaymentMethod = 'upi' | 'cod' | 'bank-transfer';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';

export interface PaymentRecord {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  referenceId: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type InquiryType = 'bulk-gifting' | 'newsletter' | 'general';
export type InquiryStatus = 'new' | 'contacted' | 'completed';

export interface AdminInquiry {
  id: string;
  type: InquiryType;
  name: string;
  contact: string;
  details: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface PromoCodeRule {
  code: string;
  label: string;
  percentOff: number;
  minOrderAmount: number;
  active: boolean;
  usageCount: number;
}

export type PaymentGatewayProvider =
  | 'razorpay'
  | 'cashfree'
  | 'phonepe'
  | 'payu'
  | 'direct-upi';

export type PaymentGatewayMode = 'test' | 'live';
export type SettlementCycle = 'instant' | 'T+1' | 'T+2';

export interface PaymentGatewayConfig {
  provider: PaymentGatewayProvider;
  mode: PaymentGatewayMode;
  merchantDisplayName: string;
  enableCards: boolean;
  enableNetbanking: boolean;
  autoCapture: boolean;
  codMaxOrderAmount: number;
  codFee: number;
  settlementCycle: SettlementCycle;
  refundWindowDays: number;
}

export interface PaymentGatewayProviderMeta {
  id: PaymentGatewayProvider;
  name: string;
  tagline: string;
  supportedMethods: string;
  serverEnvVars: string[];
}

export const PAYMENT_GATEWAY_PROVIDERS: PaymentGatewayProviderMeta[] = [
  {
    id: 'razorpay',
    name: 'Razorpay',
    tagline: 'UPI AutoPay, Cards, NetBanking & instant refunds',
    supportedMethods: 'UPI · Cards · NetBanking · Wallets',
    serverEnvVars: [
      'PAYMENT_GATEWAY_KEY_ID',
      'PAYMENT_GATEWAY_KEY_SECRET',
      'PAYMENT_WEBHOOK_SECRET',
    ],
  },
  {
    id: 'cashfree',
    name: 'Cashfree Payments',
    tagline: 'Fast T+1 settlements with low UPI MDR',
    supportedMethods: 'UPI · Cards · NetBanking',
    serverEnvVars: [
      'PAYMENT_GATEWAY_KEY_ID',
      'PAYMENT_GATEWAY_KEY_SECRET',
      'PAYMENT_WEBHOOK_SECRET',
    ],
  },
  {
    id: 'phonepe',
    name: 'PhonePe PG',
    tagline: 'High-conversion UPI intent flow for Indian mobile buyers',
    supportedMethods: 'UPI Intent · QR · Cards',
    serverEnvVars: [
      'PAYMENT_GATEWAY_KEY_ID',
      'PAYMENT_GATEWAY_KEY_SECRET',
      'PAYMENT_WEBHOOK_SECRET',
    ],
  },
  {
    id: 'payu',
    name: 'PayU India',
    tagline: 'Enterprise card routing and EMI support',
    supportedMethods: 'UPI · Cards · NetBanking · EMI',
    serverEnvVars: [
      'PAYMENT_GATEWAY_KEY_ID',
      'PAYMENT_GATEWAY_KEY_SECRET',
      'PAYMENT_WEBHOOK_SECRET',
    ],
  },
  {
    id: 'direct-upi',
    name: 'Direct UPI & Manual',
    tagline: 'Zero gateway fee — verify UTR manually via WhatsApp/UPI',
    supportedMethods: 'Direct UPI VPA · COD · Bank Transfer',
    serverEnvVars: [],
  },
];

export interface StoreSettings {
  storeName: string;
  orderDeskPhone: string;
  advancePrepNotice: string;
  freeShippingThreshold: number;
  standardShippingFee: number;
  upiId: string;
  enableUpi: boolean;
  enableCod: boolean;
  enableBankTransfer: boolean;
  gateway: PaymentGatewayConfig;
}

export interface AdminOpsState {
  users: AdminUser[];
  orders: AdminOrder[];
  payments: PaymentRecord[];
  inquiries: AdminInquiry[];
  promos: PromoCodeRule[];
  settings: StoreSettings;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; bg: string; text: string }
> = {
  pending: { label: 'Pending', bg: 'bg-[#FEF3E2]', text: 'text-[#B45309]' },
  preparing: { label: 'Preparing', bg: 'bg-[#EEF2FF]', text: 'text-[#3730A3]' },
  packed: { label: 'Packed', bg: 'bg-[#E0F2FE]', text: 'text-[#0369A1]' },
  'out-for-delivery': {
    label: 'Out for Delivery',
    bg: 'bg-[#F3E8FF]',
    text: 'text-[#6B21A8]',
  },
  delivered: { label: 'Delivered', bg: 'bg-[#EAF7EE]', text: 'text-[#15803D]' },
  cancelled: { label: 'Cancelled', bg: 'bg-[#FDECEC]', text: 'text-[#B81D18]' },
};

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; bg: string; text: string }
> = {
  paid: { label: 'Paid', bg: 'bg-[#EAF7EE]', text: 'text-[#15803D]' },
  pending: { label: 'Pending', bg: 'bg-[#FEF3E2]', text: 'text-[#B45309]' },
  failed: { label: 'Failed', bg: 'bg-[#FDECEC]', text: 'text-[#B81D18]' },
  refunded: { label: 'Refunded', bg: 'bg-[#F3F4F6]', text: 'text-[#4B5563]' },
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  upi: 'UPI',
  cod: 'Cash on Delivery',
  'bank-transfer': 'Bank Transfer',
};

export function createInitialAdminOpsState(): AdminOpsState {
  // Strictly zero dummy users, zero dummy orders, zero dummy payments, zero dummy inquiries.
  return {
    users: [],
    orders: [],
    payments: [],
    inquiries: [],
    promos: [
      {
        code: 'SPICE10',
        label: 'Spice Club 10% Off',
        percentOff: 10,
        minOrderAmount: 0,
        active: true,
        usageCount: 0,
      },
    ],
    settings: {
      storeName: "Druvika's Kitchen",
      orderDeskPhone: KITCHEN_PHONE_RAW,
      advancePrepNotice: '1–2 Days in Advance',
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      standardShippingFee: STANDARD_SHIPPING_FEE,
      upiId: 'druvikaskitchen@upi',
      enableUpi: true,
      enableCod: true,
      enableBankTransfer: false,
      gateway: {
        provider: 'razorpay',
        mode: 'test',
        merchantDisplayName: "Druvika's Kitchen",
        enableCards: true,
        enableNetbanking: false,
        autoCapture: true,
        codMaxOrderAmount: 2500,
        codFee: 0,
        settlementCycle: 'T+1',
        refundWindowDays: 5,
      },
    },
  };
}

export function loadAdminOpsState(): AdminOpsState {
  const fallback = createInitialAdminOpsState();
  try {
    const raw = window.localStorage.getItem(ADMIN_OPS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AdminOpsState>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      payments: Array.isArray(parsed.payments) ? parsed.payments : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      promos:
        Array.isArray(parsed.promos) && parsed.promos.length > 0
          ? parsed.promos
          : fallback.promos,
      settings: {
        ...fallback.settings,
        ...(parsed.settings ?? {}),
        gateway: {
          ...fallback.settings.gateway,
          ...(parsed.settings?.gateway ?? {}),
        },
      },
    };
  } catch {
    return fallback;
  }
}

export function saveAdminOpsState(state: AdminOpsState): void {
  try {
    window.localStorage.setItem(ADMIN_OPS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }
}

function makeId(prefix: string): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

function normalizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

// ---------- USERS ----------

export function createEmptyUserDraft(): UserDraft {
  return {
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    role: 'customer',
    status: 'active',
    notes: '',
  };
}

export function validateUserDraft(draft: UserDraft): {
  valid: boolean;
  errors: Partial<Record<keyof UserDraft, string>>;
} {
  const errors: Partial<Record<keyof UserDraft, string>> = {};

  if (draft.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  const digits = normalizePhoneDigits(draft.phone);
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (draft.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(draft.email.trim())) {
      errors.email = 'Enter a valid email address or leave blank.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function addAdminUser(
  state: AdminOpsState,
  draft: UserDraft,
  nowIso = new Date().toISOString()
): { state: AdminOpsState; created: AdminUser } {
  const created: AdminUser = {
    id: makeId('USR'),
    name: draft.name.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
    city: draft.city.trim(),
    address: draft.address.trim(),
    role: draft.role,
    status: draft.status,
    notes: draft.notes.trim(),
    ordersCount: 0,
    totalSpent: 0,
    createdAt: nowIso,
  };

  return {
    created,
    state: {
      ...state,
      users: [created, ...state.users],
    },
  };
}

export function updateAdminUser(
  state: AdminOpsState,
  userId: string,
  draft: UserDraft
): AdminOpsState {
  return {
    ...state,
    users: state.users.map((u) =>
      u.id === userId
        ? {
            ...u,
            name: draft.name.trim(),
            phone: draft.phone.trim(),
            email: draft.email.trim(),
            city: draft.city.trim(),
            address: draft.address.trim(),
            role: draft.role,
            status: draft.status,
            notes: draft.notes.trim(),
          }
        : u
    ),
  };
}

export function toggleAdminUserStatus(
  state: AdminOpsState,
  userId: string
): AdminOpsState {
  return {
    ...state,
    users: state.users.map((u) =>
      u.id === userId
        ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' }
        : u
    ),
  };
}

export function deleteAdminUser(
  state: AdminOpsState,
  userId: string
): AdminOpsState {
  return {
    ...state,
    users: state.users.filter((u) => u.id !== userId),
  };
}

export function filterAdminUsers(
  users: AdminUser[],
  options: {
    searchQuery: string;
    roleFilter: UserRole | 'all';
    statusFilter: UserStatus | 'all';
  }
): AdminUser[] {
  const q = options.searchQuery.trim().toLowerCase();
  return users.filter((user) => {
    if (options.roleFilter !== 'all' && user.role !== options.roleFilter) {
      return false;
    }
    if (options.statusFilter !== 'all' && user.status !== options.statusFilter) {
      return false;
    }
    if (q) {
      const hay = [user.name, user.phone, user.email, user.city, user.id]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ---------- ORDERS & PAYMENTS ----------

export interface RecordOrderInput {
  orderId?: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerPincode: string;
  items: OrderLineItem[];
  subtotal: number;
  discountAmount: number;
  promoCode: string | null;
  shippingCost: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  paymentReference?: string;
  source: OrderSource;
  notes?: string;
}

export function cartItemsToOrderLines(items: CartItem[]): OrderLineItem[] {
  return items.map((item) => ({
    productId: item.productId,
    name: item.subtitle ? `${item.name} (${item.subtitle})` : item.name,
    weight: item.weight,
    unitPrice: item.unitPrice,
    quantity: item.quantity,
  }));
}

export function buildManualOrderLine(
  product: Product,
  weight: WeightOption,
  quantity: number
): OrderLineItem {
  return {
    productId: product.id,
    name: product.name,
    weight,
    unitPrice: product.prices[weight],
    quantity: Math.max(1, Math.round(quantity)),
  };
}

export function recordOrderAndPayment(
  state: AdminOpsState,
  input: RecordOrderInput,
  nowIso = new Date().toISOString()
): { state: AdminOpsState; order: AdminOrder; payment: PaymentRecord; user: AdminUser } {
  const orderId =
    input.orderId?.trim() || `DK-${Math.floor(1000 + Math.random() * 9000)}`;
  const normalizedPhone = normalizePhoneDigits(input.customerPhone);
  const existingUser = state.users.find(
    (u) =>
      normalizedPhone.length >= 10 &&
      normalizePhoneDigits(u.phone) === normalizedPhone
  );

  let upsertedUser: AdminUser;
  let nextUsers: AdminUser[];

  if (existingUser) {
    upsertedUser = {
      ...existingUser,
      name: input.customerName.trim() || existingUser.name,
      address: input.customerAddress.trim() || existingUser.address,
      ordersCount: existingUser.ordersCount + 1,
      totalSpent: existingUser.totalSpent + Math.round(input.total),
    };
    nextUsers = state.users.map((u) =>
      u.id === existingUser.id ? upsertedUser : u
    );
  } else {
    upsertedUser = {
      id: makeId('USR'),
      name: input.customerName.trim(),
      phone: input.customerPhone.trim(),
      email: '',
      city: input.customerPincode.trim()
        ? `PIN ${input.customerPincode.trim()}`
        : '',
      address: input.customerAddress.trim(),
      role: 'customer',
      status: 'active',
      notes:
        input.source === 'storefront'
          ? 'Added automatically from storefront order.'
          : 'Added from manual order.',
      ordersCount: 1,
      totalSpent: Math.round(input.total),
      createdAt: nowIso,
    };
    nextUsers = [upsertedUser, ...state.users];
  }

  const initialPaymentStatus: PaymentStatus =
    input.paymentStatus ??
    (input.paymentMethod === 'cod' ? 'pending' : 'pending');

  const order: AdminOrder = {
    id: orderId,
    customerId: upsertedUser.id,
    customerName: input.customerName.trim(),
    customerPhone: input.customerPhone.trim(),
    customerAddress: input.customerAddress.trim(),
    customerPincode: input.customerPincode.trim(),
    items: input.items,
    subtotal: Math.round(input.subtotal),
    discountAmount: Math.round(input.discountAmount),
    promoCode: input.promoCode ? input.promoCode.trim().toUpperCase() : null,
    shippingCost: Math.round(input.shippingCost),
    total: Math.round(input.total),
    paymentMethod: input.paymentMethod,
    paymentStatus: initialPaymentStatus,
    orderStatus: 'pending',
    source: input.source,
    notes: (input.notes ?? '').trim(),
    createdAt: nowIso,
  };

  const payment: PaymentRecord = {
    id: makeId('PAY'),
    orderId: order.id,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    amount: order.total,
    method: order.paymentMethod,
    status: initialPaymentStatus,
    referenceId: (input.paymentReference ?? '').trim(),
    notes:
      order.paymentMethod === 'cod'
        ? 'Collect cash/UPI upon delivery.'
        : 'Awaiting payment reference verification.',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const appliedCode = order.promoCode;
  const nextPromos = appliedCode
    ? state.promos.map((p) =>
        p.code.toUpperCase() === appliedCode
          ? { ...p, usageCount: p.usageCount + 1 }
          : p
      )
    : state.promos;

  return {
    order,
    payment,
    user: upsertedUser,
    state: {
      ...state,
      users: nextUsers,
      orders: [order, ...state.orders],
      payments: [payment, ...state.payments],
      promos: nextPromos,
    },
  };
}

export function updateOrderStatus(
  state: AdminOpsState,
  orderId: string,
  orderStatus: OrderStatus
): AdminOpsState {
  return {
    ...state,
    orders: state.orders.map((o) =>
      o.id === orderId ? { ...o, orderStatus } : o
    ),
  };
}

export function deleteAdminOrder(
  state: AdminOpsState,
  orderId: string
): AdminOpsState {
  return {
    ...state,
    orders: state.orders.filter((o) => o.id !== orderId),
    payments: state.payments.filter((p) => p.orderId !== orderId),
  };
}

export function updatePaymentRecord(
  state: AdminOpsState,
  paymentId: string,
  updates: { status: PaymentStatus; referenceId?: string; notes?: string },
  nowIso = new Date().toISOString()
): AdminOpsState {
  const target = state.payments.find((p) => p.id === paymentId);
  if (!target) return state;

  const nextPayments = state.payments.map((p) =>
    p.id === paymentId
      ? {
          ...p,
          status: updates.status,
          referenceId:
            updates.referenceId !== undefined
              ? updates.referenceId.trim()
              : p.referenceId,
          notes:
            updates.notes !== undefined ? updates.notes.trim() : p.notes,
          updatedAt: nowIso,
        }
      : p
  );

  const nextOrders = state.orders.map((o) =>
    o.id === target.orderId ? { ...o, paymentStatus: updates.status } : o
  );

  return {
    ...state,
    payments: nextPayments,
    orders: nextOrders,
  };
}

export function filterAdminOrders(
  orders: AdminOrder[],
  options: { searchQuery: string; statusFilter: OrderStatus | 'all' }
): AdminOrder[] {
  const q = options.searchQuery.trim().toLowerCase();
  return orders.filter((order) => {
    if (
      options.statusFilter !== 'all' &&
      order.orderStatus !== options.statusFilter
    ) {
      return false;
    }
    if (q) {
      const hay = [
        order.id,
        order.customerName,
        order.customerPhone,
        order.customerPincode,
        ...order.items.map((i) => i.name),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function filterAdminPayments(
  payments: PaymentRecord[],
  options: {
    searchQuery: string;
    statusFilter: PaymentStatus | 'all';
    methodFilter: PaymentMethod | 'all';
  }
): PaymentRecord[] {
  const q = options.searchQuery.trim().toLowerCase();
  return payments.filter((p) => {
    if (options.statusFilter !== 'all' && p.status !== options.statusFilter) {
      return false;
    }
    if (options.methodFilter !== 'all' && p.method !== options.methodFilter) {
      return false;
    }
    if (q) {
      const hay = [p.id, p.orderId, p.customerName, p.customerPhone, p.referenceId]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ---------- INQUIRIES & NEWSLETTER ----------

export function addAdminInquiry(
  state: AdminOpsState,
  input: { type: InquiryType; name: string; contact: string; details: string },
  nowIso = new Date().toISOString()
): { state: AdminOpsState; created: AdminInquiry } {
  const created: AdminInquiry = {
    id: makeId('INQ'),
    type: input.type,
    name: input.name.trim() || 'Spice Club Subscriber',
    contact: input.contact.trim(),
    details: input.details.trim(),
    status: 'new',
    createdAt: nowIso,
  };
  return {
    created,
    state: {
      ...state,
      inquiries: [created, ...state.inquiries],
    },
  };
}

export function updateInquiryStatus(
  state: AdminOpsState,
  inquiryId: string,
  status: InquiryStatus
): AdminOpsState {
  return {
    ...state,
    inquiries: state.inquiries.map((i) =>
      i.id === inquiryId ? { ...i, status } : i
    ),
  };
}

export function deleteAdminInquiry(
  state: AdminOpsState,
  inquiryId: string
): AdminOpsState {
  return {
    ...state,
    inquiries: state.inquiries.filter((i) => i.id !== inquiryId),
  };
}

// ---------- PROMOS & SETTINGS ----------

export interface PromoDraft {
  code: string;
  label: string;
  percentOff: number;
  minOrderAmount: number;
}

export function validatePromoDraft(
  draft: PromoDraft,
  existingPromos: PromoCodeRule[]
): { valid: boolean; errors: Partial<Record<keyof PromoDraft, string>> } {
  const errors: Partial<Record<keyof PromoDraft, string>> = {};
  const normalizedCode = draft.code.trim().toUpperCase();

  if (!/^[A-Z0-9_-]{3,20}$/.test(normalizedCode)) {
    errors.code = 'Use 3–20 letters or numbers (no spaces).';
  } else if (
    existingPromos.some((p) => p.code.toUpperCase() === normalizedCode)
  ) {
    errors.code = 'This promo code already exists.';
  }

  if (draft.label.trim().length < 2) {
    errors.label = 'Enter a short description for this promo.';
  }

  if (
    !Number.isFinite(draft.percentOff) ||
    draft.percentOff < 1 ||
    draft.percentOff > 80
  ) {
    errors.percentOff = 'Discount must be between 1% and 80%.';
  }

  if (!Number.isFinite(draft.minOrderAmount) || draft.minOrderAmount < 0) {
    errors.minOrderAmount = 'Minimum order must be ₹0 or higher.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function addPromoCode(
  state: AdminOpsState,
  draft: PromoDraft
): AdminOpsState {
  const nextPromo: PromoCodeRule = {
    code: draft.code.trim().toUpperCase(),
    label: draft.label.trim(),
    percentOff: Math.round(draft.percentOff),
    minOrderAmount: Math.round(draft.minOrderAmount),
    active: true,
    usageCount: 0,
  };
  return {
    ...state,
    promos: [nextPromo, ...state.promos],
  };
}

export function togglePromoCode(
  state: AdminOpsState,
  code: string
): AdminOpsState {
  return {
    ...state,
    promos: state.promos.map((p) =>
      p.code === code ? { ...p, active: !p.active } : p
    ),
  };
}

export function deletePromoCode(
  state: AdminOpsState,
  code: string
): AdminOpsState {
  return {
    ...state,
    promos: state.promos.filter((p) => p.code !== code),
  };
}

export function validateStoreSettings(settings: StoreSettings): {
  valid: boolean;
  error?: string;
} {
  const gw = settings.gateway;
  const hasAnyMethod =
    settings.enableUpi ||
    settings.enableCod ||
    settings.enableBankTransfer ||
    Boolean(gw?.enableCards) ||
    Boolean(gw?.enableNetbanking);

  if (!hasAnyMethod) {
    return {
      valid: false,
      error: 'Enable at least one payment method for customers.',
    };
  }

  if (settings.enableUpi && settings.upiId.trim()) {
    const upiRegex = /^[\w.-]{2,64}@[\w.-]{2,32}$/;
    if (!upiRegex.test(settings.upiId.trim())) {
      return {
        valid: false,
        error: 'Enter a valid UPI ID (for example, druvikaskitchen@upi).',
      };
    }
  }

  if (
    !Number.isFinite(settings.freeShippingThreshold) ||
    settings.freeShippingThreshold < 0
  ) {
    return {
      valid: false,
      error: 'Free shipping threshold must be ₹0 or higher.',
    };
  }

  if (
    !Number.isFinite(settings.standardShippingFee) ||
    settings.standardShippingFee < 0
  ) {
    return {
      valid: false,
      error: 'Shipping fee must be ₹0 or higher.',
    };
  }

  if (gw) {
    if (gw.merchantDisplayName.trim().length < 2) {
      return {
        valid: false,
        error: 'Checkout merchant display name must be at least 2 characters.',
      };
    }
    if (!Number.isFinite(gw.codMaxOrderAmount) || gw.codMaxOrderAmount < 0) {
      return {
        valid: false,
        error: 'COD maximum order limit must be ₹0 or higher.',
      };
    }
    if (!Number.isFinite(gw.codFee) || gw.codFee < 0) {
      return {
        valid: false,
        error: 'COD handling fee must be ₹0 or higher.',
      };
    }
    if (
      !Number.isFinite(gw.refundWindowDays) ||
      gw.refundWindowDays < 0 ||
      gw.refundWindowDays > 30
    ) {
      return {
        valid: false,
        error: 'Refund window must be between 0 and 30 days.',
      };
    }
  }

  return { valid: true };
}

// ---------- AGGREGATE METRICS ----------

export interface AdminOverviewMetrics {
  totalProducts: number;
  inStockProducts: number;
  outOfStockProducts: number;
  totalUsers: number;
  activeUsers: number;
  totalOrders: number;
  openOrders: number;
  deliveredOrders: number;
  collectedRevenue: number;
  pendingPaymentsAmount: number;
  refundedAmount: number;
  totalPaymentsCount: number;
  newInquiriesCount: number;
  totalInquiriesCount: number;
  activePromosCount: number;
}

export function computeAdminOverviewMetrics(
  products: Product[],
  ops: AdminOpsState
): AdminOverviewMetrics {
  let inStockProducts = 0;
  let outOfStockProducts = 0;
  for (const p of products) {
    if (p.inStock === false) outOfStockProducts += 1;
    else inStockProducts += 1;
  }

  let openOrders = 0;
  let deliveredOrders = 0;
  for (const o of ops.orders) {
    if (o.orderStatus === 'delivered') deliveredOrders += 1;
    else if (o.orderStatus !== 'cancelled') openOrders += 1;
  }

  let collectedRevenue = 0;
  let pendingPaymentsAmount = 0;
  let refundedAmount = 0;
  for (const pay of ops.payments) {
    if (pay.status === 'paid') collectedRevenue += pay.amount;
    else if (pay.status === 'pending') pendingPaymentsAmount += pay.amount;
    else if (pay.status === 'refunded') refundedAmount += pay.amount;
  }

  return {
    totalProducts: products.length,
    inStockProducts,
    outOfStockProducts,
    totalUsers: ops.users.length,
    activeUsers: ops.users.filter((u) => u.status === 'active').length,
    totalOrders: ops.orders.length,
    openOrders,
    deliveredOrders,
    collectedRevenue,
    pendingPaymentsAmount,
    refundedAmount,
    totalPaymentsCount: ops.payments.length,
    newInquiriesCount: ops.inquiries.filter((i) => i.status === 'new').length,
    totalInquiriesCount: ops.inquiries.length,
    activePromosCount: ops.promos.filter((p) => p.active).length,
  };
}

export function storefrontSummaryToOrderInput(params: {
  orderId: string;
  items: CartItem[];
  summary: CartSummary;
  promoCode: string;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    pincode: string;
    paymentMethod: 'upi' | 'cod';
  };
}): RecordOrderInput {
  return {
    orderId: params.orderId,
    customerName: params.customer.fullName,
    customerPhone: params.customer.phone,
    customerAddress: params.customer.address,
    customerPincode: params.customer.pincode,
    items: cartItemsToOrderLines(params.items),
    subtotal: params.summary.subtotal,
    discountAmount: params.summary.discountAmount,
    promoCode: params.summary.appliedPromoLabel ? params.promoCode : null,
    shippingCost: params.summary.shippingCost,
    total: params.summary.total,
    paymentMethod: params.customer.paymentMethod,
    paymentStatus: params.customer.paymentMethod === 'upi' ? 'paid' : 'pending',
    paymentReference:
      params.customer.paymentMethod === 'upi'
        ? `UPI-${params.orderId.replace('DK-', '')}`
        : '',
    source: 'storefront',
    notes: 'Placed via Druvika’s Kitchen online storefront.',
  };
}
