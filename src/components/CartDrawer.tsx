import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { MINI_TASTING_UPSELL, type CartItem } from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import {
  FREE_SHIPPING_THRESHOLD,
  calculateCartSummary,
  formatINR,
  validateCheckoutForm,
  type CartSummary,
  type CheckoutFormData,
} from '../utils/storeLogic';
import type { PromoCodeRule, StoreSettings } from '../utils/adminOpsLogic';
import { PickleImage } from './BrandMotifs';

interface CartDrawerProps {
  lang: Language;
  open: boolean;
  items: CartItem[];
  promoCode: string;
  storeSettings?: StoreSettings;
  promoRules?: PromoCodeRule[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onAddMiniUpsell: () => void;
  onApplyPromo: (code: string) => void;
  onClearCart: () => void;
  onOrderPlaced?: (payload: {
    orderId: string;
    items: CartItem[];
    summary: CartSummary;
    promoCode: string;
    customer: CheckoutFormData;
  }) => void;
}

type DrawerView = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer({
  lang,
  open,
  items,
  promoCode,
  storeSettings,
  promoRules,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onAddMiniUpsell,
  onApplyPromo,
  onClearCart,
  onOrderPlaced,
}: CartDrawerProps) {
  const allowUpi = storeSettings?.enableUpi ?? true;
  const allowCod = storeSettings?.enableCod ?? true;
  const freeShippingThreshold =
    storeSettings?.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;

  const [view, setView] = useState<DrawerView>('cart');
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkoutForm, setCheckoutForm] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    address: '',
    pincode: '',
    paymentMethod: allowUpi ? 'upi' : 'cod',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof CheckoutFormData, string>>
  >({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    customerName: string;
    paymentMethod: 'upi' | 'cod';
    itemCount: number;
  } | null>(null);

  if (!open) return null;

  const t = TRANSLATIONS[lang].cart;
  const summary = calculateCartSummary(items, promoCode, {
    freeShippingThreshold,
    standardShippingFee: storeSettings?.standardShippingFee,
    promoCodes: promoRules,
  });
  const hasMiniUpsell = items.some(
    (item) => item.productId === MINI_TASTING_UPSELL.id
  );
  const upsellName =
    lang === 'te' ? MINI_TASTING_UPSELL.nameTe : MINI_TASTING_UPSELL.name;

  const handleClose = () => {
    if (view === 'confirmed') {
      setView('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoError(null);
      return;
    }
    if (promoRules) {
      const rule = promoRules.find(
        (p) => p.code.toUpperCase() === cleaned && p.active
      );
      if (!rule) {
        setPromoError(t.promoError);
        return;
      }
      if (summary.subtotal < rule.minOrderAmount) {
        setPromoError(
          `Minimum order of ${formatINR(rule.minOrderAmount)} required for ${rule.code}.`
        );
        return;
      }
    } else if (cleaned !== 'SPICE10') {
      setPromoError(t.promoError);
      return;
    }
    setPromoError(null);
    onApplyPromo(cleaned);
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const effectiveMethod: 'upi' | 'cod' =
      checkoutForm.paymentMethod === 'upi' && !allowUpi
        ? 'cod'
        : checkoutForm.paymentMethod === 'cod' && !allowCod
          ? 'upi'
          : checkoutForm.paymentMethod;
    const submissionForm = { ...checkoutForm, paymentMethod: effectiveMethod };

    const validation = validateCheckoutForm(submissionForm);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    const orderNumber = `DK-${Math.floor(4100 + Math.random() * 5800)}`;
    onOrderPlaced?.({
      orderId: orderNumber,
      items,
      summary,
      promoCode,
      customer: submissionForm,
    });
    setConfirmedOrder({
      orderId: orderNumber,
      total: summary.total,
      customerName: submissionForm.fullName.trim(),
      paymentMethod: submissionForm.paymentMethod,
      itemCount: summary.itemCount,
    });
    onClearCart();
    setView('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#4A250A]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-out Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FFF9E6] h-full shadow-2xl border-l border-[#F0E2C4] flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#F0E2C4] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('cart')}
                aria-label="Back to cart"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FFF9E6] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-display font-bold text-xl text-[#4A250A]">
                {view === 'cart' && t.titleCart}
                {view === 'checkout' && t.titleCheckout}
                {view === 'confirmed' && t.titleConfirmed}
              </h2>
              {view === 'cart' && (
                <p className="text-xs text-[#7C4F2C] tabular-nums">
                  {t.itemsSelected(summary.itemCount)}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FFF9E6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Free Shipping Progress Bar */}
        {view === 'cart' && (
          <div className="px-5 py-3.5 bg-[#FFFDF6] border-b border-[#F0E2C4]">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[#4A250A]">
                <Truck className="w-4 h-4 text-[#B81D18] shrink-0" />
                {summary.hasFreeShipping ? (
                  <span className="text-[#2E6B3E]">{t.freeShippingUnlocked}</span>
                ) : (
                  <span className="tabular-nums">
                    {t.addMoreForFree(formatINR(summary.amountToFreeShipping))}
                  </span>
                )}
              </span>
              <span className="text-[#7C4F2C] tabular-nums">
                {formatINR(freeShippingThreshold)}
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Free shipping progress"
              aria-valuenow={summary.freeShippingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-2 h-2 w-full rounded-full bg-[#EFE2C6] overflow-hidden"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  summary.hasFreeShipping ? 'bg-[#2E6B3E]' : 'bg-[#B81D18]'
                }`}
                style={{ width: `${summary.freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Main Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {view === 'confirmed' && confirmedOrder ? (
            <div
              data-testid="order-confirmed"
              className="bg-white border border-[#F0E2C4] rounded-2xl p-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#E8F5EC] text-[#2E6B3E] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-xs font-semibold text-[#2E6B3E]">
                {t.orderConfirmedTag(confirmedOrder.orderId)}
              </p>
              <h3 className="font-display font-bold text-2xl text-[#4A250A] mt-1">
                {t.thankYou(confirmedOrder.customerName)}
              </h3>
              <p className="text-sm text-[#7C4F2C] mt-2 leading-relaxed">
                {t.confirmedNote}
              </p>

              <div className="mt-5 pt-4 border-t border-[#F0E2C4] space-y-2 text-sm text-left">
                <div className="flex justify-between">
                  <span className="text-[#7C4F2C]">{t.itemsLabel}</span>
                  <span className="font-semibold text-[#4A250A] tabular-nums">
                    {confirmedOrder.itemCount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7C4F2C]">{t.paymentLabel}</span>
                  <span className="font-semibold text-[#4A250A]">
                    {confirmedOrder.paymentMethod === 'cod' ? t.cod : t.upiCards}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7C4F2C]">{t.orderTotalLabel}</span>
                  <span className="font-bold text-[#B81D18] tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full min-h-[44px] rounded-full bg-[#4A250A] text-[#FFF9E6] text-sm font-semibold hover:bg-[#3A1C07] cursor-pointer"
              >
                {t.continueBrowsing}
              </button>
            </div>
          ) : view === 'checkout' ? (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-4"
            >
              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF3CC]/75 border border-[#F0D58C] text-xs text-[#4A250A]">
                <Clock className="w-4 h-4 text-[#B81D18] shrink-0 mt-0.5" />
                <span>{t.advanceReminder}</span>
              </div>

              <div className="bg-white border border-[#F0E2C4] rounded-2xl p-4 text-sm space-y-1.5">
                <div className="flex justify-between text-[#7C4F2C]">
                  <span>
                    {t.subtotal} ({summary.itemCount})
                  </span>
                  <span className="font-semibold text-[#4A250A] tabular-nums">
                    {formatINR(summary.subtotal)}
                  </span>
                </div>
                {summary.discountAmount > 0 && (
                  <div className="flex justify-between text-[#2E6B3E]">
                    <span>{summary.appliedPromoLabel}</span>
                    <span className="font-semibold tabular-nums">
                      -{formatINR(summary.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#7C4F2C]">
                  <span>{t.shipping}</span>
                  <span className="font-semibold text-[#4A250A] tabular-nums">
                    {summary.shippingCost === 0
                      ? t.free
                      : formatINR(summary.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F0E2C4] text-base font-bold text-[#4A250A]">
                  <span>{t.total}</span>
                  <span className="tabular-nums">{formatINR(summary.total)}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  {t.fullName}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={checkoutForm.fullName}
                  onChange={(e) =>
                    setCheckoutForm((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="e.g. Priya Nair"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                />
                {formErrors.fullName && (
                  <p role="alert" className="text-xs text-[#B81D18] mt-1">
                    {formErrors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                  >
                    {t.mobileNumber}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={checkoutForm.phone}
                    onChange={(e) =>
                      setCheckoutForm((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    placeholder="10-digit number"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A] tabular-nums"
                  />
                  {formErrors.phone && (
                    <p role="alert" className="text-xs text-[#B81D18] mt-1">
                      {formErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-pincode"
                    className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                  >
                    {t.pincode}
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={checkoutForm.pincode}
                    onChange={(e) =>
                      setCheckoutForm((prev) => ({
                        ...prev,
                        pincode: e.target.value,
                      }))
                    }
                    placeholder="6-digit PIN"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A] tabular-nums"
                  />
                  {formErrors.pincode && (
                    <p role="alert" className="text-xs text-[#B81D18] mt-1">
                      {formErrors.pincode}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#4A250A] mb-1.5"
                >
                  {t.deliveryAddress}
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={checkoutForm.address}
                  onChange={(e) =>
                    setCheckoutForm((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  placeholder="Flat / House No., Street, Landmark, City"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                />
                {formErrors.address && (
                  <p role="alert" className="text-xs text-[#B81D18] mt-1">
                    {formErrors.address}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className="text-xs font-semibold text-[#4A250A] mb-2">
                  {t.paymentMethod}
                </legend>
                {(() => {
                  const codMax = storeSettings?.gateway?.codMaxOrderAmount ?? 0;
                  const codBlockedByLimit =
                    allowCod && codMax > 0 && summary.total > codMax;
                  const effectiveCodAllowed = allowCod && !codBlockedByLimit;

                  return (
                    <>
                      <div className="grid grid-cols-2 gap-2.5">
                        {allowUpi && (
                          <label
                            className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                              checkoutForm.paymentMethod === 'upi' ||
                              !effectiveCodAllowed
                                ? 'bg-white border-[#B81D18] text-[#B81D18]'
                                : 'bg-[#FFFDF6] border-[#F0E2C4] text-[#4A250A]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="upi"
                              checked={
                                checkoutForm.paymentMethod === 'upi' ||
                                !effectiveCodAllowed
                              }
                              onChange={() =>
                                setCheckoutForm((prev) => ({
                                  ...prev,
                                  paymentMethod: 'upi',
                                }))
                              }
                              className="accent-[#B81D18]"
                            />
                            <span>{t.upiCards}</span>
                          </label>
                        )}
                        {allowCod && (
                          <label
                            className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold ${
                              codBlockedByLimit
                                ? 'bg-[#F5EFE3] border-[#E7DAC1] text-[#9A7452] opacity-65 cursor-not-allowed'
                                : checkoutForm.paymentMethod === 'cod'
                                  ? 'bg-white border-[#B81D18] text-[#B81D18] cursor-pointer'
                                  : 'bg-[#FFFDF6] border-[#F0E2C4] text-[#4A250A] cursor-pointer'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cod"
                              disabled={codBlockedByLimit}
                              checked={
                                effectiveCodAllowed &&
                                checkoutForm.paymentMethod === 'cod'
                              }
                              onChange={() =>
                                setCheckoutForm((prev) => ({
                                  ...prev,
                                  paymentMethod: 'cod',
                                }))
                              }
                              className="accent-[#B81D18]"
                            />
                            <span>{t.cod}</span>
                          </label>
                        )}
                      </div>
                      {allowUpi &&
                        storeSettings?.upiId &&
                        (checkoutForm.paymentMethod === 'upi' ||
                          !effectiveCodAllowed) && (
                          <p className="text-[11px] text-[#7C4F2C] mt-2">
                            UPI ID:{' '}
                            <span className="font-semibold text-[#4A250A]">
                              {storeSettings.upiId}
                            </span>
                          </p>
                        )}
                      {codBlockedByLimit && (
                        <p className="text-[11px] text-[#B45309] mt-1.5">
                          Cash on Delivery is available for orders up to{' '}
                          {formatINR(codMax)}.
                        </p>
                      )}
                    </>
                  );
                })()}
              </fieldset>
            </form>
          ) : items.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#F0E2C4] flex items-center justify-center mx-auto text-[#B81D18] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#4A250A]">
                {t.emptyTitle}
              </h3>
              <p className="text-sm text-[#7C4F2C] mt-1.5">{t.emptySubtitle}</p>

              {/* 1-Click Mini Tasting Jar Upsell in Empty Cart */}
              <div className="mt-6 bg-white border border-[#F0E2C4] rounded-2xl p-4 text-left flex items-center gap-3.5">
                <img
                  src={MINI_TASTING_UPSELL.image}
                  alt={MINI_TASTING_UPSELL.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-sm text-[#4A250A]">
                    {upsellName}
                  </p>
                  <p className="text-xs text-[#7C4F2C] mt-0.5 tabular-nums">
                    {MINI_TASTING_UPSELL.weight} ·{' '}
                    {formatINR(MINI_TASTING_UPSELL.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onAddMiniUpsell}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#B81D18] text-[#FFF9E6] text-xs font-semibold hover:bg-[#991612] whitespace-nowrap cursor-pointer"
                >
                  {t.addUpsell(formatINR(MINI_TASTING_UPSELL.price))}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Advance Order Notice */}
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#F0E2C4] text-xs text-[#7C4F2C]">
                <Clock className="w-3.5 h-3.5 text-[#B81D18] shrink-0" />
                <span>{t.advanceReminder}</span>
              </div>

              {/* Cart Line Items */}
              <ul className="space-y-3">
                {items.map((item) => {
                  const displayName =
                    lang === 'te' && item.nameTe ? item.nameTe : item.name;
                  return (
                    <li
                      key={item.key}
                      data-testid={`cart-item-${item.productId}`}
                      className="bg-white border border-[#F0E2C4] rounded-2xl p-3.5 flex gap-3.5"
                    >
                      <div className="w-[72px] h-[72px] rounded-xl overflow-hidden shrink-0 bg-[#F9EFDB]">
                        <PickleImage
                          src={item.image}
                          alt={displayName}
                          fallbackTitle={displayName}
                          visualKind={item.visualKind ?? 'photo'}
                          bowlColor={item.bowlColor}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-display font-semibold text-[15px] text-[#4A250A] leading-snug truncate">
                              {displayName}
                            </h3>
                            <p className="text-xs text-[#7C4F2C] mt-0.5">
                              {item.weight}
                              {item.subtitle ? ` · ${item.subtitle}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${displayName} (${item.weight})`}
                            className="p-1.5 text-[#8B6240] hover:text-[#B81D18] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          {/* Quantity Steppers */}
                          <div className="inline-flex items-center rounded-full border border-[#E5D2AE] bg-[#FFF9E6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Decrease quantity of ${displayName}`}
                              className="w-8 h-8 flex items-center justify-center text-[#4A250A] hover:text-[#B81D18] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span
                              data-testid={`qty-${item.productId}`}
                              className="w-7 text-center text-xs font-bold text-[#4A250A] tabular-nums"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Increase quantity of ${displayName}`}
                              className="w-8 h-8 flex items-center justify-center text-[#4A250A] hover:text-[#B81D18] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-bold text-sm text-[#4A250A] tabular-nums">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* 1-Click Mini Tasting Jar Upsell */}
              <div className="rounded-2xl bg-[#FFF3CC]/75 border border-[#F0D58C] p-4">
                <p className="text-xs font-bold text-[#7C4F2C] mb-2.5">
                  {t.upsellHeader}
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={MINI_TASTING_UPSELL.image}
                    alt={MINI_TASTING_UPSELL.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#F0E2C4]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-sm text-[#4A250A]">
                      {upsellName}
                    </p>
                    <p className="text-xs text-[#6B4223] mt-0.5 tabular-nums">
                      {MINI_TASTING_UPSELL.weight} ·{' '}
                      {formatINR(MINI_TASTING_UPSELL.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={hasMiniUpsell}
                    onClick={onAddMiniUpsell}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                      hasMiniUpsell
                        ? 'bg-[#2E6B3E] text-[#FFF9E6] cursor-default'
                        : 'bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] cursor-pointer'
                    }`}
                  >
                    {hasMiniUpsell
                      ? t.addedCheck
                      : t.addUpsell(formatINR(MINI_TASTING_UPSELL.price))}
                  </button>
                </div>
              </div>

              {/* Spice Club Promo Code */}
              <form onSubmit={handlePromoSubmit} className="pt-1">
                <label
                  htmlFor="cart-promo"
                  className="block text-xs font-semibold text-[#7C4F2C] mb-1.5"
                >
                  {t.promoLabel}
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#8B6240] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="cart-promo"
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="SPICE10"
                      className="w-full min-h-[40px] pl-8 pr-3 py-2 rounded-xl bg-white border border-[#E5D2AE] text-xs font-semibold uppercase text-[#4A250A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 rounded-xl bg-[#4A250A] text-[#FFF9E6] text-xs font-semibold hover:bg-[#3A1C07] cursor-pointer"
                  >
                    {t.apply}
                  </button>
                </div>
                {promoError && (
                  <p role="alert" className="text-xs text-[#B81D18] mt-1">
                    {promoError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Summary & Action */}
        {view === 'cart' && items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#F0E2C4] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#7C4F2C]">
                <span>{t.subtotal}</span>
                <span
                  data-testid="cart-subtotal"
                  className="font-semibold text-[#4A250A] tabular-nums"
                >
                  {formatINR(summary.subtotal)}
                </span>
              </div>
              {summary.discountAmount > 0 && (
                <div className="flex justify-between text-[#2E6B3E]">
                  <span>{summary.appliedPromoLabel}</span>
                  <span className="font-semibold tabular-nums">
                    -{formatINR(summary.discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#7C4F2C]">
                <span>{t.shipping}</span>
                <span className="font-semibold text-[#4A250A] tabular-nums">
                  {summary.shippingCost === 0
                    ? t.free
                    : formatINR(summary.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#F0E2C4] text-base font-bold text-[#4A250A]">
                <span>{t.total}</span>
                <span
                  data-testid="cart-total"
                  className="tabular-nums text-[#B81D18]"
                >
                  {formatINR(summary.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setView('checkout')}
              className="w-full min-h-[48px] py-3 px-5 rounded-full bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.proceedCheckout} · {formatINR(summary.total)}
            </button>
          </div>
        )}

        {view === 'checkout' && (
          <div className="p-5 bg-white border-t border-[#F0E2C4]">
            <button
              type="submit"
              form="checkout-form"
              className="w-full min-h-[48px] py-3 px-5 rounded-full bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] font-semibold text-sm transition-colors cursor-pointer"
            >
              {t.placeOrder} · {formatINR(summary.total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
