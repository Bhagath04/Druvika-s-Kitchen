import { CUSTOMER_REVIEWS } from '../data/catalog';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { HandDrawnStar } from './BrandMotifs';

export function ReviewsSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].reviews;

  return (
    <section
      aria-label="Customer reviews"
      className="py-16 sm:py-20 bg-white border-t border-[#F0E2C4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#B81D18] mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#4A250A] tracking-tight text-balance">
              {t.heading}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#7C4F2C]">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <HandDrawnStar key={star} className="w-4 h-4" />
              ))}
            </div>
            <span className="font-bold text-[#4A250A] tabular-nums">4.9 / 5</span>
            <span aria-hidden="true" className="text-[#D6BE96]">
              ·
            </span>
            <span>{t.verifiedOrders}</span>
          </div>
        </div>

        {/* Clean 3-Column Verified Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-[#FFF9E6] border border-[#F0E2C4] p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-4"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <HandDrawnStar key={idx} className="w-4 h-4" />
                  ))}
                </div>

                <blockquote className="text-[15px] text-[#4A250A] leading-relaxed">
                  “{lang === 'te' ? review.quoteTe : review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EBDAB7]">
                <p className="font-display font-bold text-base text-[#4A250A]">
                  {review.name}
                </p>
                <p className="text-xs text-[#7C4F2C] mt-1">
                  <span>{lang === 'te' ? review.cityTe : review.city}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#C8A982]">
                    ·
                  </span>
                  <span>{t.verifiedBuyer}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#C8A982]">
                    ·
                  </span>
                  <span className="font-semibold text-[#B81D18]">
                    {lang === 'te'
                      ? review.picklePurchasedTe
                      : review.picklePurchased}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
