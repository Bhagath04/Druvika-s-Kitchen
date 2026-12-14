import { useState } from 'react';
import { Languages, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_LOGO_PATH } from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectPodis: () => void;
  onOpenBulkModal: () => void;
}

export function Header({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onSelectPodis,
  onOpenBulkModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Crimson Announcement Bar */}
      <div className="bg-[#B81D18] text-[#FFF9E6] text-center px-3 py-1.5 text-[11px] sm:text-[13px] font-medium">
        <p className="truncate max-w-7xl mx-auto">
          {lang === 'te' ? (
            <>
              <span>₹599 పై ఉచిత డెలివరీ</span>
              <span aria-hidden="true" className="mx-1.5 text-[#FFC815]">
                |
              </span>
              <span>1–2 రోజులు ముందుగా ఆర్డర్</span>
              <span className="hidden md:inline">
                <span aria-hidden="true" className="mx-1.5 text-[#FFC815]">
                  ·
                </span>
                వాట్సాప్: 8317627821
              </span>
            </>
          ) : (
            <>
              <span>Free Shipping Above ₹599</span>
              <span aria-hidden="true" className="mx-1.5 text-[#FFC815]">
                |
              </span>
              <span>Order 1–2 Days in Advance</span>
              <span className="hidden md:inline">
                <span aria-hidden="true" className="mx-1.5 text-[#FFC815]">
                  ·
                </span>
                Call / WhatsApp: 8317627821
              </span>
            </>
          )}
        </p>
      </div>

      {/* Main Sticky Cream Glassmorphic Navbar */}
      <div className="bg-[#FFF9E6]/94 backdrop-blur-md border-b border-[#F0E2C4]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark Logo */}
          <a
            href="#top"
            aria-label="Druvika's Kitchen Home"
            className="flex items-center shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 rounded-lg"
          >
            <img
              src={BRAND_LOGO_PATH}
              alt="Druvika's Kitchen"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#4A250A]"
          >
            <a
              href="#shop"
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#B81D18] hover:text-[#B81D18] transition-colors"
            >
              {t.nav.shopAll}
            </a>
            <a
              href="#shop"
              onClick={onSelectPodis}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#B81D18] hover:text-[#B81D18] transition-colors"
            >
              {t.nav.podis}
            </a>
            <a
              href="#our-story"
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#B81D18] hover:text-[#B81D18] transition-colors"
            >
              {t.nav.ourStory}
            </a>
            <a
              href="#pairing-guide"
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#B81D18] hover:text-[#B81D18] transition-colors"
            >
              {t.nav.pairingGuide}
            </a>
            <button
              type="button"
              onClick={onOpenBulkModal}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#B81D18] hover:text-[#B81D18] transition-colors cursor-pointer"
            >
              {t.nav.bulkGifting}
            </button>
          </nav>

          {/* Zone 3: Telugu Switch, Search & Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              data-testid="lang-toggle"
              aria-label={t.nav.switchLangAria}
              className="inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-full bg-white border border-[#E5D2AE] text-[#4A250A] hover:border-[#B81D18] hover:text-[#B81D18] transition-colors text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages
                className="hidden sm:inline-block w-3.5 h-3.5 text-[#B81D18] shrink-0"
                aria-hidden="true"
              />
              <span>{t.nav.switchLangLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.nav.searchAria}
              className="hidden sm:flex w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center text-[#4A250A] hover:bg-[#FBF1D4] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              data-testid="cart-trigger"
              className="relative inline-flex items-center gap-1.5 sm:gap-2 h-10 sm:h-11 px-3 sm:px-4 rounded-full bg-[#B81D18] text-[#FFF9E6] hover:bg-[#991612] transition-colors text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              <span
                data-testid="cart-badge"
                className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#FFC815] text-[#4A250A] text-xs font-bold tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#4A250A] hover:bg-[#FBF1D4] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-[#F0E2C4] bg-[#FFF9E6] px-4 py-3 space-y-1"
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center gap-2 py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4] cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#B81D18]" aria-hidden="true" />
              <span>{t.nav.searchAria}</span>
            </button>
            <a
              href="#shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4]"
            >
              {t.nav.shopAll}
            </a>
            <a
              href="#shop"
              onClick={() => {
                onSelectPodis();
                setMobileMenuOpen(false);
              }}
              className="block py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4]"
            >
              {t.nav.podis}
            </a>
            <a
              href="#our-story"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4]"
            >
              {t.nav.ourStory}
            </a>
            <a
              href="#pairing-guide"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4]"
            >
              {t.nav.pairingGuide}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBulkModal();
              }}
              className="w-full text-left py-2.5 px-3 rounded-xl text-[15px] font-medium text-[#4A250A] hover:bg-[#FBF1D4] cursor-pointer"
            >
              {t.nav.bulkGifting}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
