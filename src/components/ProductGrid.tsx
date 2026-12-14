import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Search, ShoppingBag, X } from 'lucide-react';
import {
  CATEGORIES,
  MEAL_PAIRINGS,
  WEIGHT_OPTIONS,
  getLocalizedProductText,
  type CategoryKey,
  type PairingKey,
  type Product,
  type WeightOption,
} from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { formatINR } from '../utils/storeLogic';
import { ChiliIcon, HandDrawnStar, PickleImage } from './BrandMotifs';

interface ProductGridProps {
  lang: Language;
  allProducts: Product[];
  products: Product[];
  activeCategory: CategoryKey;
  activePairing: PairingKey | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onClearPairing: () => void;
  onAddToCart: (product: Product, weight: WeightOption) => void;
}

const INITIAL_ALL_LIMIT = 12;

export function ProductGrid({
  lang,
  allProducts,
  products,
  activeCategory,
  activePairing,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onClearPairing,
  onAddToCart,
}: ProductGridProps) {
  const [selectedWeights, setSelectedWeights] = useState<
    Record<string, WeightOption>
  >({});
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [showAllItems, setShowAllItems] = useState(false);

  const t = TRANSLATIONS[lang].shop;

  const activePairingMeta = activePairing
    ? MEAL_PAIRINGS.find((p) => p.key === activePairing)
    : null;

  const shouldCapAll =
    activeCategory === 'all' &&
    !activePairing &&
    !searchQuery.trim() &&
    !showAllItems &&
    products.length > INITIAL_ALL_LIMIT;

  const visibleProducts = shouldCapAll
    ? products.slice(0, INITIAL_ALL_LIMIT)
    : products;

  const getCategoryCount = (key: CategoryKey) =>
    key === 'all'
      ? allProducts.length
      : allProducts.filter((p) => p.category === key).length;

  const getWeight = (productId: string): WeightOption =>
    selectedWeights[productId] ?? '250g';

  const handleWeightChange = (productId: string, weight: WeightOption) => {
    setSelectedWeights((prev) => ({ ...prev, [productId]: weight }));
  };

  const handleAdd = (product: Product) => {
    const weight = getWeight(product.id);
    onAddToCart(product, weight);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  };

  return (
    <section id="shop" className="scroll-mt-28 py-16 sm:py-20 bg-[#FFF9E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Inline Bilingual Search */}
        <div className="flex flex-col gap-5 mb-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#B81D18] mb-1.5">
                {t.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#4A250A] tracking-tight text-balance">
                {t.heading}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#8B6240] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <label htmlFor="menu-inline-search" className="sr-only">
                  {t.searchPlaceholder}
                </label>
                <input
                  id="menu-inline-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-full bg-white border border-[#E5D2AE] text-sm text-[#4A250A] placeholder:text-[#9A7452]"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#7C4F2C] tabular-nums whitespace-nowrap">
                {t.showingCount(visibleProducts.length, products.length)}
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Controls with Item Counts */}
          <div
            role="group"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.key;
              const label = lang === 'te' ? category.labelTe : category.label;
              const count = getCategoryCount(category.key);
              return (
                <button
                  key={category.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    onSelectCategory(category.key);
                    setShowAllItems(false);
                  }}
                  className={`min-h-[42px] px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#B81D18] text-[#FFF9E6] shadow-xs'
                      : 'bg-white text-[#4A250A] border border-[#F0E2C4] hover:border-[#B81D18] hover:text-[#B81D18]'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-[#FFC815]' : 'text-[#8B6240]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Meal Pairing Filter Notice */}
        {activePairingMeta && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border border-[#F0E2C4]">
            <p className="text-sm text-[#4A250A]">
              {t.pairingNoticePrefix}{' '}
              <strong className="font-semibold text-[#B81D18]">
                {lang === 'te' ? activePairingMeta.titleTe : activePairingMeta.title}
              </strong>
              <span className="text-[#7C4F2C] ml-1.5">
                — {lang === 'te' ? activePairingMeta.noteTe : activePairingMeta.note}
              </span>
            </p>
            <button
              type="button"
              onClick={onClearPairing}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B81D18] hover:text-[#991612] whitespace-nowrap cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{t.clearPairing}</span>
            </button>
          </div>
        )}

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="bg-white border border-[#F0E2C4] rounded-2xl p-10 text-center">
            <p className="font-display text-xl font-semibold text-[#4A250A]">
              {t.emptyTitle}
            </p>
            <p className="text-sm text-[#7C4F2C] mt-2">{t.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearPairing();
                onSearchChange('');
              }}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#B81D18] text-[#FFF9E6] text-sm font-semibold hover:bg-[#991612] cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="product-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {visibleProducts.map((product) => {
                const weight = getWeight(product.id);
                const price = product.prices[weight];
                const isJustAdded = recentlyAddedId === product.id;
                const localized = getLocalizedProductText(product, lang);

                return (
                  <article
                    key={product.id}
                    data-testid={`product-card-${product.id}`}
                    className="group bg-white border border-[#F0E2C4] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(74,37,10,0.08)]"
                  >
                    {/* Uniform 4:3 High-Contrast Jar Photo or Artisanal Podi/Snack Bowl */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F9EFDB]">
                      <PickleImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={localized.title}
                        subtitle={localized.secondaryTitle}
                        visualKind={product.visualKind}
                        bowlColor={product.bowlColor}
                        bowlAccent={product.bowlAccent}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      {/* Quiet Unboxed Key Ingredient & Rating Line */}
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7C4F2C]">
                        <span className="font-medium truncate">
                          {localized.keyIngredient}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-[#4A250A] tabular-nums">
                          <HandDrawnStar className="w-3.5 h-3.5" />
                          <span>{product.rating.toFixed(1)}</span>
                          <span className="text-[#8B6240] font-normal">
                            ({product.reviewCount})
                          </span>
                        </span>
                      </div>

                      {/* Product Title + Subtle Bilingual Name */}
                      <div className="mt-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-xl text-[#4A250A] leading-snug">
                            {localized.title}
                          </h3>
                          {product.isNonVeg && (
                            <span
                              aria-label={t.nonVegBadge}
                              className="inline-flex items-center gap-1 shrink-0 text-[11px] font-bold text-[#B81D18] mt-1"
                            >
                              <span
                                aria-hidden="true"
                                className="w-3 h-3 rounded-[2px] border border-[#B81D18] flex items-center justify-center"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#B81D18]" />
                              </span>
                              <span>{t.nonVegBadge}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-[#8B6240] mt-0.5">
                          {localized.secondaryTitle}
                        </p>
                      </div>

                      {/* Visual Spice Meter (1-5 Chilies) */}
                      <div className="mt-2.5 flex items-center gap-2">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`Spice level ${product.spiceLevel} out of 5, ${localized.spiceLabel}`}
                        >
                          {[1, 2, 3, 4, 5].map((level) => (
                            <ChiliIcon
                              key={level}
                              filled={level <= product.spiceLevel}
                              className="w-3.5 h-3.5"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-[#7C4F2C]">
                          {localized.spiceLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#D6BE96]">
                          ·
                        </span>
                        <span className="text-xs text-[#7C4F2C] truncate">
                          {localized.oilType}
                        </span>
                      </div>

                      {/* Short Tasting Note */}
                      <p className="mt-3 text-sm text-[#6B4223] leading-relaxed flex-1">
                        {localized.description}
                      </p>

                      {/* Weight Selector Row */}
                      <div className="mt-5 pt-4 border-t border-[#F4E9D2]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-[#7C4F2C]">
                            {t.selectWeight}
                          </span>
                          <span
                            data-testid={`price-${product.id}`}
                            className="text-lg font-bold text-[#4A250A] tabular-nums"
                          >
                            {formatINR(price)}
                          </span>
                        </div>

                        <div
                          role="group"
                          aria-label={`Select weight for ${localized.title}`}
                          className="grid grid-cols-3 gap-2 mb-3.5"
                        >
                          {WEIGHT_OPTIONS.map((option) => {
                            const selected = weight === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => handleWeightChange(product.id, option)}
                                className={`min-h-[38px] py-1.5 px-2 rounded-xl text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#4A250A] text-[#FFF9E6]'
                                    : 'bg-[#FFF9E6] text-[#4A250A] border border-[#F0E2C4] hover:border-[#4A250A]'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>

                        {/* Instant Add to Cart CTA */}
                        {product.inStock === false ? (
                          <button
                            type="button"
                            disabled
                            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 bg-[#EFE6D2] text-[#7C4F2C] cursor-not-allowed"
                          >
                            <span>
                              {lang === 'te' ? 'తాత్కాలికంగా స్టాక్ లేదు' : 'Currently Out of Stock'}
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAdd(product)}
                            aria-label={`Add ${localized.title} (${weight}) to cart for ${formatINR(price)}`}
                            className={`w-full min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                              isJustAdded
                                ? 'bg-[#2E6B3E] text-[#FFF9E6]'
                                : 'bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612]'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>{t.addedToBag}</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-4 h-4" />
                                <span>
                                  {t.addToCart} — {formatINR(price)}
                                </span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Expand / Collapse All 47 Items Toggle */}
            {activeCategory === 'all' &&
              !activePairing &&
              !searchQuery.trim() &&
              products.length > INITIAL_ALL_LIMIT && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    data-testid="toggle-all-items"
                    onClick={() => setShowAllItems((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full border-2 border-[#4A250A] bg-white text-[#4A250A] hover:bg-[#4A250A] hover:text-[#FFF9E6] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {showAllItems ? (
                      <>
                        <span>{t.showLessButton}</span>
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>
                          {t.showAllButton(products.length - INITIAL_ALL_LIMIT)}
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
          </>
        )}
      </div>
    </section>
  );
}
