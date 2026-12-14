import { Gift } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { BatchHeart, FlavorSplash } from './BrandMotifs';

interface OurStoryProps {
  lang: Language;
  onOpenBulkModal: () => void;
}

export function OurStory({ lang, onOpenBulkModal }: OurStoryProps) {
  const t = TRANSLATIONS[lang].story;
  const avakayaImg = PRODUCTS[0].image;
  const chilliImg = PRODUCTS[19].image;

  return (
    <section id="our-story" className="scroll-mt-28 py-16 sm:py-24 bg-[#FFF9E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Visual Collage */}
          <div className="lg:col-span-6 relative">
            <FlavorSplash className="hidden sm:block absolute -top-6 -left-5 w-16 h-12 -rotate-12 pointer-events-none" />

            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7 rounded-2xl overflow-hidden bg-white border border-[#F0E2C4] shadow-sm">
                <img
                  src={avakayaImg}
                  alt="Handcrafted Avakaya mango pickle with raw green mango slices and red chilli masala"
                  referrerPolicy="no-referrer"
                  className="w-full h-full min-h-[280px] sm:min-h-[340px] object-cover"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-4">
                <div className="rounded-2xl overflow-hidden bg-white border border-[#F0E2C4] shadow-sm flex-1">
                  <img
                    src={chilliImg}
                    alt="Homemade red chilli karam pickle steeped in golden mustard masala"
                    referrerPolicy="no-referrer"
                    className="w-full h-full min-h-[155px] object-cover"
                  />
                </div>

                {/* Freshness Advance-Order Batch Card */}
                <div className="rounded-2xl bg-white border border-[#F0E2C4] p-4 sm:p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B81D18]">
                    <BatchHeart className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.batchLabel}</span>
                  </div>
                  <p className="font-display font-bold text-2xl text-[#4A250A] mt-2 tabular-nums">
                    {t.batchStat}
                  </p>
                  <p className="text-xs text-[#7C4F2C] mt-1 leading-relaxed">
                    {t.batchNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B81D18] mb-3">
              <BatchHeart className="w-3.5 h-3.5 shrink-0" />
              <span>{t.kicker}</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#4A250A] tracking-tight leading-tight text-balance">
              {t.heading}
            </h2>

            <p className="mt-4 text-base text-[#663A17] leading-relaxed">
              {t.body}
            </p>

            {/* Clean Editorial 3-Step Craft List */}
            <div className="mt-7 space-y-4 border-t border-[#F0E2C4] pt-6">
              {t.steps.map((step) => (
                <div key={step.number} className="flex items-start gap-3.5">
                  <span className="font-display font-bold text-base text-[#B81D18] tabular-nums shrink-0 mt-0.5">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-base text-[#4A250A]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#7C4F2C] mt-0.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#4A250A] text-[#FFF9E6] text-sm font-semibold hover:bg-[#3A1C07] transition-colors whitespace-nowrap"
              >
                {t.ctaExplore}
              </a>
              <button
                type="button"
                onClick={onOpenBulkModal}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#D8C19A] bg-white text-[#4A250A] text-sm font-semibold hover:border-[#B81D18] hover:text-[#B81D18] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>{t.ctaGifting}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
