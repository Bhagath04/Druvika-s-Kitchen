import { useState, type FormEvent } from 'react';
import { CheckCircle2, Search, ShoppingBag, X } from 'lucide-react';
import {
  getLocalizedProductText,
  type Product,
  type WeightOption,
} from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { filterProducts, formatINR } from '../utils/storeLogic';
import { PickleImage } from './BrandMotifs';

interface SearchModalProps {
  lang: Language;
  products: Product[];
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, weight: WeightOption) => void;
}

export function SearchModal({
  lang,
  products,
  open,
  onClose,
  onAddToCart,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const t = TRANSLATIONS[lang].searchModal;
  const matches = filterProducts(products, {
    category: 'all',
    pairing: null,
    searchQuery: query,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Search menu"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#4A250A]/45 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-xl bg-[#FFF9E6] border border-[#F0E2C4] rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-4 bg-white border-b border-[#F0E2C4] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#7C4F2C] shrink-0" />
          <label htmlFor="pickle-search-input" className="sr-only">
            {t.placeholder}
          </label>
          <input
            id="pickle-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 bg-transparent text-sm sm:text-base text-[#4A250A] placeholder:text-[#9A7452] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FFF9E6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2.5">
          {matches.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display font-semibold text-lg text-[#4A250A]">
                {t.noResults(query)}
              </p>
              <p className="text-xs text-[#7C4F2C] mt-1">{t.tryHint}</p>
            </div>
          ) : (
            matches.slice(0, 18).map((product) => {
              const localized = getLocalizedProductText(product, lang);
              return (
                <div
                  key={product.id}
                  className="bg-white border border-[#F0E2C4] rounded-2xl p-3 flex items-center gap-3.5"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-[#F9EFDB]">
                    <PickleImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.shortName}
                      visualKind={product.visualKind}
                      bowlColor={product.bowlColor}
                      bowlAccent={product.bowlAccent}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-sm text-[#4A250A] truncate">
                      {localized.title}
                    </p>
                    <p className="text-xs text-[#7C4F2C] mt-0.5 truncate">
                      {localized.secondaryTitle} · 250g{' '}
                      <span className="font-semibold text-[#4A250A] tabular-nums">
                        {formatINR(product.prices['250g'])}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, '250g');
                      onClose();
                    }}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#B81D18] text-[#FFF9E6] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#991612] whitespace-nowrap cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t.add}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

interface BulkGiftingModalProps {
  lang: Language;
  open: boolean;
  onClose: () => void;
  onSubmitInquiry?: (input: {
    name: string;
    contact: string;
    details: string;
  }) => void;
}

export function BulkGiftingModal({
  lang,
  open,
  onClose,
  onSubmitInquiry,
}: BulkGiftingModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [occasion, setOccasion] = useState('Festive & Diwali Hampers');
  const [jarCount, setJarCount] = useState('25–50 Jars');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const t = TRANSLATIONS[lang].bulkModal;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contact.trim().length < 5) {
      setError(t.errorMissing);
      return;
    }
    setError(null);
    onSubmitInquiry?.({
      name: name.trim(),
      contact: contact.trim(),
      details: `${occasion} · ${jarCount}`,
    });
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.heading}
    >
      <div
        onClick={handleClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#4A250A]/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-lg bg-[#FFF9E6] border border-[#F0E2C4] rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-6 py-5 bg-white border-b border-[#F0E2C4] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B81D18]">{t.kicker}</p>
            <h2 className="font-display font-bold text-2xl text-[#4A250A] mt-1">
              {t.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close gifting inquiry modal"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FFF9E6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="bg-white border border-[#F0E2C4] rounded-2xl p-6 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#2E6B3E] mx-auto mb-3" />
              <h3 className="font-display font-bold text-xl text-[#4A250A]">
                {t.receivedTitle(name)}
              </h3>
              <p className="text-sm text-[#7C4F2C] mt-2 leading-relaxed">
                {t.receivedBody(jarCount, occasion)}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 min-h-[42px] px-6 rounded-full bg-[#4A250A] text-[#FFF9E6] text-sm font-semibold cursor-pointer"
              >
                {t.done}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#6B4223]">{t.body}</p>

              <div>
                <label
                  htmlFor="bulk-name"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="bulk-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-contact"
                  className="block text-xs font-semibold text-[#4A250A] mb-1"
                >
                  {t.contactLabel}
                </label>
                <input
                  id="bulk-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or WhatsApp number"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="bulk-occasion"
                    className="block text-xs font-semibold text-[#4A250A] mb-1"
                  >
                    {t.occasionLabel}
                  </label>
                  <select
                    id="bulk-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                  >
                    <option>Festive & Diwali Hampers</option>
                    <option>Wedding Return Favours</option>
                    <option>Corporate Gifting</option>
                    <option>Family Bulk Order</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bulk-qty"
                    className="block text-xs font-semibold text-[#4A250A] mb-1"
                  >
                    {t.qtyLabel}
                  </label>
                  <select
                    id="bulk-qty"
                    value={jarCount}
                    onChange={(e) => setJarCount(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#E5D2AE] text-sm text-[#4A250A]"
                  >
                    <option>25–50 Jars</option>
                    <option>50–150 Jars</option>
                    <option>150+ Jars</option>
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#B81D18]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-full bg-[#B81D18] text-[#FFF9E6] text-sm font-semibold hover:bg-[#991612] transition-colors cursor-pointer"
              >
                {t.submitButton}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
