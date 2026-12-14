import type { CartItem, CategoryKey, PairingKey, Product } from '../data/catalog';

export const FREE_SHIPPING_THRESHOLD = 599;
export const STANDARD_SHIPPING_FEE = 69;
export const PROMO_CODES: Record<string, { percentOff: number; label: string }> = {
  SPICE10: { percentOff: 10, label: 'Spice Club 10% Off' },
};

export interface ProductFilterOptions {
  category: CategoryKey;
  pairing: PairingKey | null;
  searchQuery: string;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  appliedPromoLabel: string | null;
  shippingCost: number;
  total: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  hasFreeShipping: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  pincode: string;
  paymentMethod: 'upi' | 'cod';
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormData, string>>;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function filterProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const normalizedQuery = options.searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    if (options.category !== 'all' && product.category !== options.category) {
      return false;
    }

    if (options.pairing && !product.pairings.includes(options.pairing)) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.nameTe,
        product.keyIngredient,
        product.keyIngredientTe,
        product.description,
        product.descriptionTe,
        product.categoryLabel,
        product.categoryLabelTe,
        product.spiceLabel,
        product.spiceLabelTe,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function addCartItem(
  items: CartItem[],
  newItem: Omit<CartItem, 'quantity'> & { quantity?: number }
): CartItem[] {
  const qty = Math.max(1, newItem.quantity ?? 1);
  const existing = items.find((item) => item.key === newItem.key);

  if (existing) {
    return items.map((item) =>
      item.key === newItem.key
        ? { ...item, quantity: item.quantity + qty }
        : item
    );
  }

  return [...items, { ...newItem, quantity: qty }];
}

export function updateCartItemQuantity(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export interface CartPricingConfig {
  freeShippingThreshold?: number;
  standardShippingFee?: number;
  promoCodes?: Array<{
    code: string;
    label: string;
    percentOff: number;
    minOrderAmount?: number;
    active?: boolean;
  }>;
}

export function calculateCartSummary(
  items: CartItem[],
  promoCode?: string | null,
  config?: CartPricingConfig
): CartSummary {
  const freeShippingThreshold =
    config?.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;
  const standardShippingFee =
    config?.standardShippingFee ?? STANDARD_SHIPPING_FEE;

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const normalizedPromo = (promoCode ?? '').trim().toUpperCase();
  let matchedPromo: { percentOff: number; label: string } | undefined;

  if (normalizedPromo) {
    if (config?.promoCodes) {
      const rule = config.promoCodes.find(
        (p) =>
          p.code.trim().toUpperCase() === normalizedPromo &&
          p.active !== false &&
          subtotal >= (p.minOrderAmount ?? 0)
      );
      if (rule) {
        matchedPromo = { percentOff: rule.percentOff, label: rule.label };
      }
    } else {
      matchedPromo = PROMO_CODES[normalizedPromo];
    }
  }

  const discountAmount = matchedPromo
    ? Math.round((subtotal * matchedPromo.percentOff) / 100)
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const hasFreeShipping =
    freeShippingThreshold === 0
      ? subtotal > 0
      : subtotal >= freeShippingThreshold;
  const shippingCost =
    subtotal === 0 ? 0 : hasFreeShipping ? 0 : standardShippingFee;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress =
    freeShippingThreshold <= 0
      ? subtotal > 0
        ? 100
        : 0
      : Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return {
    itemCount,
    subtotal,
    discountAmount,
    appliedPromoLabel: matchedPromo ? matchedPromo.label : null,
    shippingCost,
    total: discountedSubtotal + shippingCost,
    amountToFreeShipping,
    freeShippingProgress,
    hasFreeShipping,
  };
}

export function calculateTastingBoxPricing(
  selectedIds: string[],
  products: Product[]
): { originalTotal: number; bundlePrice: number; savings: number } {
  const singleJars = selectedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const originalTotal = singleJars.reduce(
    (sum, product) => sum + product.prices['250g'],
    0
  );
  const bundlePrice = Math.round(originalTotal * 0.85);
  const savings = originalTotal - bundlePrice;

  return { originalTotal, bundlePrice, savings };
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateCheckoutForm(
  form: CheckoutFormData
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormData, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = form.phone.replace(/\D/g, '');
  if (digits.length !== 10) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (form.address.trim().length < 8) {
    errors.address = 'Please enter your complete delivery address.';
  }

  if (!/^\d{6}$/.test(form.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit PIN code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
