import { ArrowRight, PackagePlus } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { BatchHeart, FlavorSplash, HandDrawnStar } from './BrandMotifs';

interface HeroProps {
  lang: Language;
  onOpenTastingBox: () => void;
}

export function Hero({ lang, onOpenTastingBox }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF9E6] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Dual CTAs */}
          <div className="lg:col-span-6 relative z-10">
            <div className="inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-[#7C4F2C] mb-4">
              <BatchHeart className="w-4 h-4 shrink-0" />
              <span>{t.kickerLeft}</span>
              <span aria-hidden="true" className="text-[#C8A982]">
                ·
              </span>
              <span>{t.kickerRight}</span>
            </div>

            <h1
              className={`font-display font-bold text-[#4A250A] tracking-tight text-balance ${
                lang === 'te'
                  ? 'text-[2rem] sm:text-[2.65rem] lg:text-[3.05rem] leading-[1.22]'
                  : 'text-[2.35rem] sm:text-[3.1rem] lg:text-[3.55rem] leading-[1.08]'
              }`}
            >
              {t.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#663A17] leading-relaxed max-w-xl">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="#shop"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#B81D18] text-[#FFF9E6] font-semibold text-[15px] hover:bg-[#991612] transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenTastingBox}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border-2 border-[#4A250A] text-[#4A250A] bg-transparent hover:bg-[#4A250A] hover:text-[#FFF9E6] font-semibold text-[15px] transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <PackagePlus className="w-4 h-4" />
                <span>{t.ctaSecondary}</span>
              </button>
            </div>

            {/* Clean Unboxed Proof Metadata */}
            <div className="mt-8 pt-6 border-t border-[#F0E2C4] flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#7C4F2C]">
              <span className="font-medium text-[#4A250A]">{t.proof1}</span>
              <span aria-hidden="true" className="text-[#D6BE96]">
                ·
              </span>
              <span>{t.proof2}</span>
              <span aria-hidden="true" className="text-[#D6BE96]">
                ·
              </span>
              <span>{t.proof3}</span>
            </div>
          </div>

          {/* Right Column: Vibrant Hero Jar Showcase + Floating Rating Badge */}
          <div className="lg:col-span-6 relative">
            <FlavorSplash className="hidden sm:block absolute -top-7 -right-5 w-20 h-14 rotate-12 pointer-events-none" />
            <FlavorSplash className="hidden sm:block absolute -bottom-5 -left-6 w-16 h-12 -rotate-45 pointer-events-none opacity-80" />

            <div className="relative rounded-[28px] overflow-hidden bg-white border border-[#F0E2C4] shadow-[0_20px_50px_rgba(74,37,10,0.10)]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7EBD3]">
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Signature glass jars of Druvika's Kitchen homemade pickles surrounded by whole spices"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#4A250A]/55 via-[#4A250A]/15 to-transparent"
              />

              {/* Floating Verified Rating Badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#F0E2C4] rounded-2xl px-4 py-3 shadow-md flex items-center gap-3">
                <div className="flex items-center gap-0.5 shrink-0" aria-hidden="true">
                  <HandDrawnStar className="w-4 h-4" />
                  <HandDrawnStar className="w-4 h-4" />
                  <HandDrawnStar className="w-4 h-4" />
                  <HandDrawnStar className="w-4 h-4" />
                  <HandDrawnStar className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-[#4A250A] leading-tight tabular-nums">
                    {t.badgeTitle}
                  </p>
                  <p className="text-xs text-[#7C4F2C] mt-0.5">
                    {t.badgeSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
