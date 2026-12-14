import { useState } from 'react';
import { Check, PackagePlus, X } from 'lucide-react';
import {
  getLocalizedProductText,
  type Product,
} from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { calculateTastingBoxPricing, formatINR } from '../utils/storeLogic';
import { PickleImage } from './BrandMotifs';

interface TastingBoxModalProps {
  lang: Language;
  products: Product[];
  open: boolean;
  onClose: () => void;
  onAddTastingBox: (selectedProducts: Product[], bundlePrice: number) => void;
}

export function TastingBoxModal({
  lang,
  products,
  open,
  onClose,
  onAddTastingBox,
}: TastingBoxModalProps) {
  const tastingOptions = products
    .filter((p) => p.isBestseller && p.inStock !== false)
    .slice(0, 8);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'mango-pickle',
    'gongura-pickle',
    'curry-leaves-podi',
  ]);

  if (!open) return null;

  const t = TRANSLATIONS[lang].tastingBox;

  const toggleJar = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const validSelectedIds = selectedIds.filter((id) =>
    tastingOptions.some((p) => p.id === id)
  );
  const pricing = calculateTastingBoxPricing(validSelectedIds, tastingOptions);
  const canAdd = validSelectedIds.length === 3;

  const handleConfirm = () => {
    if (!canAdd) return;
    const chosen = validSelectedIds
      .map((id) => tastingOptions.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    onAddTastingBox(chosen, pricing.bundlePrice);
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
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#4A250A]/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFF9E6] border border-[#F0E2C4] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#F0E2C4] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#B81D18]">{t.kicker}</p>
            <h2 className="font-display font-bold text-2xl text-[#4A250A] mt-1">
              {t.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tasting box builder"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FFF9E6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Jar Selection Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {tastingOptions.map((jar) => {
            const isSelected = validSelectedIds.includes(jar.id);
            const localized = getLocalizedProductText(jar, lang);
            return (
              <button
                key={jar.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleJar(jar.id)}
                className={`text-left p-3.5 rounded-2xl border flex items-center gap-3.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#B81D18] ring-1 ring-[#B81D18]'
                    : 'bg-white/80 border-[#F0E2C4] hover:border-[#FF9900]'
                }`}
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#F9EFDB]">
                  <PickleImage
                    src={jar.image}
                    alt={jar.imageAlt}
                    fallbackTitle={jar.shortName}
                    visualKind={jar.visualKind}
                    bowlColor={jar.bowlColor}
                    bowlAccent={jar.bowlAccent}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-sm text-[#4A250A] leading-snug">
                    {localized.title}
                  </p>
                  <p className="text-xs text-[#7C4F2C] mt-0.5 tabular-nums">
                    250g · {formatINR(jar.prices['250g'])} · {localized.spiceLabel}
                  </p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                    isSelected
                      ? 'bg-[#B81D18] border-[#B81D18] text-[#FFF9E6]'
                      : 'border-[#D5C3A5] bg-[#FFF9E6]'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Action */}
        <div className="px-6 py-4 bg-white border-t border-[#F0E2C4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#7C4F2C] tabular-nums">
              {t.selectedCount(validSelectedIds.length)}
              {canAdd && (
                <span className="ml-2 text-[#2E6B3E] font-semibold">
                  {t.youSave(formatINR(pricing.savings))}
                </span>
              )}
            </p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display font-bold text-xl text-[#4A250A] tabular-nums">
                {canAdd ? formatINR(pricing.bundlePrice) : t.selectThree}
              </span>
              {canAdd && (
                <span className="text-xs text-[#8B6240] line-through tabular-nums">
                  {formatINR(pricing.originalTotal)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!canAdd}
            onClick={handleConfirm}
            className="min-h-[46px] px-6 py-2.5 rounded-full bg-[#B81D18] text-[#FFF9E6] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#991612] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <PackagePlus className="w-4 h-4" />
            <span>{t.addBoxButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
