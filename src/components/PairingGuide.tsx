import { ArrowUpRight, Coffee, Compass, Flame, Utensils } from 'lucide-react';
import {
  MEAL_PAIRINGS,
  getLocalizedProductText,
  type PairingKey,
  type Product,
  type WeightOption,
} from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { formatINR } from '../utils/storeLogic';
import { FlavorSplash, PickleImage } from './BrandMotifs';

interface PairingGuideProps {
  lang: Language;
  products: Product[];
  activePairing: PairingKey | null;
  onSelectPairing: (pairing: PairingKey) => void;
  onAddToCart: (product: Product, weight: WeightOption) => void;
}

const PAIRING_ICONS = {
  'dal-rice': Utensils,
  parathas: Flame,
  'curd-rice': Coffee,
  'travel-snacks': Compass,
} as const;

export function PairingGuide({
  lang,
  products,
  activePairing,
  onSelectPairing,
  onAddToCart,
}: PairingGuideProps) {
  const t = TRANSLATIONS[lang].pairing;
  const highlightedKey: PairingKey = activePairing ?? 'dal-rice';
  const highlightedPairing =
    MEAL_PAIRINGS.find((p) => p.key === highlightedKey) ?? MEAL_PAIRINGS[0];

  const matchedProducts = highlightedPairing.recommendedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined && p.inStock !== false);

  const highlightedTitle =
    lang === 'te' ? highlightedPairing.titleTe : highlightedPairing.title;

  return (
    <section
      id="pairing-guide"
      className="scroll-mt-28 py-16 sm:py-20 bg-white border-y border-[#F0E2C4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B81D18] mb-2">
              <span>{t.kicker}</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#4A250A] tracking-tight text-balance">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#7C4F2C] max-w-md">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Interactive Meal Pairing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEAL_PAIRINGS.map((pairing) => {
            const Icon = PAIRING_ICONS[pairing.key];
            const isSelected = highlightedKey === pairing.key;
            const isFiltered = activePairing === pairing.key;
            const title = lang === 'te' ? pairing.titleTe : pairing.title;
            const subtitle =
              lang === 'te' ? pairing.subtitleTe : pairing.subtitle;
            const note = lang === 'te' ? pairing.noteTe : pairing.note;

            return (
              <button
                key={pairing.key}
                type="button"
                aria-pressed={isFiltered}
                onClick={() => onSelectPairing(pairing.key)}
                className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#FFF9E6] border-[#B81D18] shadow-[0_10px_28px_rgba(184,29,24,0.10)]'
                    : 'bg-[#FFFDF6] border-[#F0E2C4] hover:border-[#FF9900]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl ${pairing.accentBg} border border-[#F0E2C4] flex items-center justify-center text-[#4A250A]`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#7C4F2C]">
                      {subtitle}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#4A250A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B4223] leading-relaxed">
                    {note}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0E2C4] flex items-center justify-between text-xs font-semibold">
                  <span
                    className={isSelected ? 'text-[#B81D18]' : 'text-[#4A250A]'}
                  >
                    {t.recommendedCount(pairing.recommendedIds.length)}
                  </span>
                  <span className="text-[#B81D18]">
                    {isFiltered ? t.filteredLabel : t.matchLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Recommended Matches Bar */}
        <div className="mt-8 rounded-2xl bg-[#FFF9E6] border border-[#F0E2C4] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <FlavorSplash className="w-9 h-7 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#7C4F2C]">
                  {t.chefLabel}
                </p>
                <h3 className="font-display font-bold text-lg text-[#4A250A]">
                  {t.topPicklesFor(highlightedTitle)}
                </h3>
              </div>
            </div>
            <a
              href="#shop"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#B81D18] hover:text-[#991612] whitespace-nowrap"
            >
              <span>{t.viewFiltered}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {matchedProducts.map((product) => {
              const localized = getLocalizedProductText(product, lang);
              return (
                <div
                  key={product.id}
                  className="bg-white border border-[#F0E2C4] rounded-xl p-3.5 flex items-center gap-3.5"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#F9EFDB]">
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
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-semibold text-sm text-[#4A250A] truncate">
                      {localized.title}
                    </p>
                    <p className="text-xs text-[#7C4F2C] mt-0.5 tabular-nums">
                      250g · {formatINR(product.prices['250g'])}
                    </p>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product, '250g')}
                      className="mt-2 inline-flex items-center text-xs font-semibold text-[#B81D18] hover:text-[#991612] cursor-pointer"
                    >
                      {t.quickAdd}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
