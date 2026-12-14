import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Clock, Instagram, Mail, Phone } from 'lucide-react';
import {
  BRAND_LOGO_PATH,
  KITCHEN_PHONE_DISPLAY,
  KITCHEN_PHONE_RAW,
} from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { validateNewsletterEmail } from '../utils/storeLogic';
import { BatchHeart } from './BrandMotifs';

interface FooterProps {
  lang: Language;
  onApplySpiceCode: () => void;
  onOpenBulkModal: () => void;
  onOpenTastingBox: () => void;
  onNavigateAdmin: () => void;
  onSubscribeNewsletter?: (email: string) => void;
}

export function Footer({
  lang,
  onApplySpiceCode,
  onOpenBulkModal,
  onOpenTastingBox,
  onNavigateAdmin,
  onSubscribeNewsletter,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const t = TRANSLATIONS[lang].footer;
  const navT = TRANSLATIONS[lang].nav;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Please enter a valid email.');
      return;
    }
    setError(null);
    onSubscribeNewsletter?.(email.trim());
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#4A250A] text-[#FFF9E6]">
      {/* Join the Spice Club Newsletter Strip */}
      <div className="border-b border-[#693916]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#FFC815] mb-2">
                {t.clubKicker}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFF9E6] text-balance">
                {t.clubHeading}
              </h2>
              <p className="text-sm text-[#F0D9B5] mt-2 leading-relaxed max-w-lg">
                {t.clubBody}
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div
                  data-testid="newsletter-success"
                  className="rounded-2xl bg-[#5C3010] border border-[#80481E] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FFC815] text-[#4A250A] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#FFF9E6] text-sm">
                        {t.welcomeTitle}
                      </p>
                      <p className="text-xs text-[#F0D9B5] mt-0.5">
                        {t.welcomeDescPrefix}{' '}
                        <strong className="text-[#FFC815] font-bold">
                          SPICE10
                        </strong>{' '}
                        {t.welcomeDescSuffix}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onApplySpiceCode}
                    className="min-h-[40px] px-4 py-2 rounded-full bg-[#FFC815] text-[#4A250A] text-xs font-bold hover:bg-[#FFD447] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.applyCodeButton}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <div className="flex-1">
                    <label htmlFor="spice-club-email" className="sr-only">
                      Email address for Spice Club newsletter
                    </label>
                    <input
                      id="spice-club-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={t.emailPlaceholder}
                      className="w-full min-h-[48px] px-4 py-3 rounded-full bg-[#FFF9E6] text-[#4A250A] placeholder:text-[#8E6440] text-sm border border-[#F0E2C4] focus:outline-2 focus:outline-[#FFC815]"
                    />
                    {error && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-[#FFC815] pl-3"
                      >
                        {error}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="min-h-[48px] px-6 py-3 rounded-full bg-[#B81D18] text-[#FFF9E6] hover:bg-[#D1251F] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
                  >
                    <span>{t.getOffButton}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Summary */}
          <div>
            <div className="inline-flex items-center justify-center rounded-xl bg-[#FFF9E6] px-4 py-2.5 shadow-xs">
              <img
                src={BRAND_LOGO_PATH}
                alt="Druvika's Kitchen"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#EBD2AD] mt-3.5 leading-relaxed">
              {t.brandDesc}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#FFC815]">
              <BatchHeart className="w-3.5 h-3.5 shrink-0" />
              <span>{t.madeIn}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-base text-[#FFF9E6] mb-3.5">
              {t.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBD2AD]">
              <li>
                <a href="#shop" className="hover:text-[#FFC815] transition-colors">
                  {navT.shopAll}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTastingBox}
                  className="hover:text-[#FFC815] transition-colors cursor-pointer"
                >
                  {TRANSLATIONS[lang].hero.ctaSecondary}
                </button>
              </li>
              <li>
                <a
                  href="#pairing-guide"
                  className="hover:text-[#FFC815] transition-colors"
                >
                  {navT.pairingGuide}
                </a>
              </li>
              <li>
                <a
                  href="#our-story"
                  className="hover:text-[#FFC815] transition-colors"
                >
                  {navT.ourStory}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBulkModal}
                  className="hover:text-[#FFC815] transition-colors cursor-pointer"
                >
                  {navT.bulkGifting}
                </button>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAdmin();
                  }}
                  className="hover:text-[#FFC815] transition-colors"
                >
                  {lang === 'te' ? 'అడ్మిన్ · స్టోర్ నిర్వహణ' : 'Admin Console'}
                </a>
              </li>
            </ul>
          </div>

          {/* Ordering & Quality Info */}
          <div>
            <h3 className="font-display font-semibold text-base text-[#FFF9E6] mb-3.5">
              {t.shippingTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBD2AD]">
              {t.shippingBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Order Desk with Poster Phone/WhatsApp */}
          <div>
            <h3 className="font-display font-semibold text-base text-[#FFF9E6] mb-3.5">
              {t.kitchenDeskTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBD2AD]">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFC815] shrink-0 mt-0.5" />
                <span className="font-medium text-[#FFF9E6]">
                  {t.advanceNotice}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC815] shrink-0" />
                <a
                  href={`tel:+91${KITCHEN_PHONE_RAW}`}
                  className="hover:text-[#FFC815] transition-colors tabular-nums font-semibold text-[#FFF9E6]"
                >
                  {KITCHEN_PHONE_DISPLAY} (Call / WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFC815] shrink-0" />
                <a
                  href="mailto:hello@druvikaskitchen.in"
                  className="hover:text-[#FFC815] transition-colors"
                >
                  hello@druvikaskitchen.in
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="#top"
                  aria-label="Follow Druvika's Kitchen on Instagram"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFC815] hover:text-[#FFF9E6] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@druvikaskitchen</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#693916] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D5B588]">
          <p>
            © {new Date().getFullYear()} {t.rights}
          </p>
          <p>{t.bottomTagline}</p>
        </div>
      </div>
    </footer>
  );
}
