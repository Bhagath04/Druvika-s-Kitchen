import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HERO_IMAGE_PATH,
  MINI_TASTING_UPSELL,
  type CartItem,
  type CategoryKey,
  type PairingKey,
  type Product,
  type WeightOption,
} from './data/catalog';
import type { Language } from './i18n/translations';
import {
  CATALOG_STORAGE_KEY,
  loadStoredCatalog,
  resetStoredCatalog,
  saveStoredCatalog,
} from './utils/adminLogic';
import {
  ADMIN_OPS_STORAGE_KEY,
  addAdminInquiry,
  loadAdminOpsState,
  recordOrderAndPayment,
  saveAdminOpsState,
  storefrontSummaryToOrderInput,
  type AdminOpsState,
} from './utils/adminOpsLogic';
import {
  addCartItem,
  calculateCartSummary,
  filterProducts,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/storeLogic';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { ProductGrid } from './components/ProductGrid';
import { PairingGuide } from './components/PairingGuide';
import { OurStory } from './components/OurStory';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { TastingBoxModal } from './components/TastingBoxModal';
import { BulkGiftingModal, SearchModal } from './components/SearchAndBulkModals';
import { AdminPage } from './components/AdminPage';

const CART_STORAGE_KEY = 'druvika_kitchen_cart_v2';
const LANG_STORAGE_KEY = 'druvika_kitchen_lang_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLang(): Language {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return stored === 'te' ? 'te' : 'en';
  } catch {
    return 'en';
  }
}

function isAdminPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/admin' || normalized.startsWith('/admin/');
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [catalog, setCatalog] = useState<Product[]>(loadStoredCatalog);
  const [adminOps, setAdminOps] = useState<AdminOpsState>(loadAdminOpsState);
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [activePairing, setActivePairing] = useState<PairingKey | null>(null);
  const [inlineSearch, setInlineSearch] = useState('');
  const [promoCode, setPromoCode] = useState('');

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tastingBoxOpen, setTastingBoxOpen] = useState(false);
  const [bulkModalOpen, setBulkModalOpen] = useState(false);

  const navigateTo = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    saveStoredCatalog(catalog);
  }, [catalog]);

  useEffect(() => {
    saveAdminOpsState(adminOps);
  }, [adminOps]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CATALOG_STORAGE_KEY) {
        setCatalog(loadStoredCatalog());
      } else if (e.key === ADMIN_OPS_STORAGE_KEY) {
        setAdminOps(loadAdminOpsState());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cartItems]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setSearchOpen(false);
        setTastingBoxOpen(false);
        setBulkModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterProducts(catalog, {
        category: activeCategory,
        pairing: activePairing,
        searchQuery: inlineSearch,
      }),
    [catalog, activeCategory, activePairing, inlineSearch]
  );

  const cartSummary = useMemo(
    () =>
      calculateCartSummary(cartItems, promoCode, {
        freeShippingThreshold: adminOps.settings.freeShippingThreshold,
        standardShippingFee: adminOps.settings.standardShippingFee,
        promoCodes: adminOps.promos,
      }),
    [cartItems, promoCode, adminOps.settings, adminOps.promos]
  );

  if (isAdminPath(pathname)) {
    return (
      <AdminPage
        products={catalog}
        adminOps={adminOps}
        onChangeProducts={setCatalog}
        onChangeAdminOps={setAdminOps}
        onResetDefaults={() => setCatalog(resetStoredCatalog())}
        onNavigateStorefront={() => navigateTo('/')}
      />
    );
  }

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'te' : 'en'));
  };

  const handleAddProductToCart = (product: Product, weight: WeightOption) => {
    if (product.inStock === false) return;
    const unitPrice = product.prices[weight];
    setCartItems((prev) =>
      addCartItem(prev, {
        key: `${product.id}:${weight}`,
        productId: product.id,
        name: product.name,
        nameTe: product.nameTe,
        weight,
        unitPrice,
        image: product.image,
        visualKind: product.visualKind,
        bowlColor: product.bowlColor,
      })
    );
    setCartOpen(true);
  };

  const handleAddMiniUpsell = () => {
    setCartItems((prev) =>
      addCartItem(prev, {
        key: `${MINI_TASTING_UPSELL.id}:${MINI_TASTING_UPSELL.weight}`,
        productId: MINI_TASTING_UPSELL.id,
        name: MINI_TASTING_UPSELL.name,
        nameTe: MINI_TASTING_UPSELL.nameTe,
        weight: MINI_TASTING_UPSELL.weight,
        unitPrice: MINI_TASTING_UPSELL.price,
        image: MINI_TASTING_UPSELL.image,
      })
    );
  };

  const handleAddCustomTastingBox = (
    selectedProducts: Product[],
    bundlePrice: number
  ) => {
    const names = selectedProducts
      .map((p) => (lang === 'te' ? p.nameTe : p.shortName))
      .join(' + ');
    const boxKey = `custom-tasting-box:${selectedProducts.map((p) => p.id).sort().join('-')}`;

    setCartItems((prev) =>
      addCartItem(prev, {
        key: boxKey,
        productId: 'custom-tasting-box',
        name: 'Custom 3-Jar Tasting Box',
        nameTe: 'ప్రత్యేక 3-జార్ టేస్టింగ్ బాక్స్',
        weight: '3 × 250g',
        subtitle: names,
        unitPrice: bundlePrice,
        image: HERO_IMAGE_PATH,
      })
    );
    setCartOpen(true);
  };

  const handleSelectPairing = (pairing: PairingKey) => {
    setActiveCategory('all');
    setInlineSearch('');
    setActivePairing((prev) => (prev === pairing ? null : pairing));
  };

  const handleSelectPodisFromNav = () => {
    setActivePairing(null);
    setInlineSearch('');
    setActiveCategory('podis');
  };

  const handleApplySpiceCode = () => {
    setPromoCode('SPICE10');
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9E6] text-[#4A250A]">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        cartCount={cartSummary.itemCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectPodis={handleSelectPodisFromNav}
        onOpenBulkModal={() => setBulkModalOpen(true)}
      />

      <main className="flex-1">
        <Hero lang={lang} onOpenTastingBox={() => setTastingBoxOpen(true)} />
        <TrustStrip lang={lang} />
        <ProductGrid
          lang={lang}
          allProducts={catalog}
          products={filteredProducts}
          activeCategory={activeCategory}
          activePairing={activePairing}
          searchQuery={inlineSearch}
          onSearchChange={setInlineSearch}
          onSelectCategory={setActiveCategory}
          onClearPairing={() => setActivePairing(null)}
          onAddToCart={handleAddProductToCart}
        />
        <PairingGuide
          lang={lang}
          products={catalog}
          activePairing={activePairing}
          onSelectPairing={handleSelectPairing}
          onAddToCart={handleAddProductToCart}
        />
        <OurStory
          lang={lang}
          onOpenBulkModal={() => setBulkModalOpen(true)}
        />
        <ReviewsSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onApplySpiceCode={handleApplySpiceCode}
        onOpenBulkModal={() => setBulkModalOpen(true)}
        onOpenTastingBox={() => setTastingBoxOpen(true)}
        onNavigateAdmin={() => navigateTo('/admin')}
        onSubscribeNewsletter={(email) =>
          setAdminOps((prev) =>
            addAdminInquiry(prev, {
              type: 'newsletter',
              name: 'Spice Club Subscriber',
              contact: email,
              details: 'Joined Spice Club for 10% off (SPICE10)',
            }).state
          )
        }
      />

      <CartDrawer
        lang={lang}
        open={cartOpen}
        items={cartItems}
        promoCode={promoCode}
        storeSettings={adminOps.settings}
        promoRules={adminOps.promos}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={(key, delta) =>
          setCartItems((prev) => updateCartItemQuantity(prev, key, delta))
        }
        onRemoveItem={(key) =>
          setCartItems((prev) => removeCartItem(prev, key))
        }
        onAddMiniUpsell={handleAddMiniUpsell}
        onApplyPromo={setPromoCode}
        onClearCart={() => setCartItems([])}
        onOrderPlaced={(payload) =>
          setAdminOps((prev) =>
            recordOrderAndPayment(prev, storefrontSummaryToOrderInput(payload))
              .state
          )
        }
      />

      <TastingBoxModal
        lang={lang}
        products={catalog}
        open={tastingBoxOpen}
        onClose={() => setTastingBoxOpen(false)}
        onAddTastingBox={handleAddCustomTastingBox}
      />

      <SearchModal
        lang={lang}
        products={catalog}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={handleAddProductToCart}
      />

      <BulkGiftingModal
        lang={lang}
        open={bulkModalOpen}
        onClose={() => setBulkModalOpen(false)}
        onSubmitInquiry={({ name, contact, details }) =>
          setAdminOps((prev) =>
            addAdminInquiry(prev, {
              type: 'bulk-gifting',
              name,
              contact,
              details,
            }).state
          )
        }
      />
    </div>
  );
}
