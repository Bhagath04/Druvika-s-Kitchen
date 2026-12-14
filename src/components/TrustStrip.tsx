import { Droplets, Flame, ShieldCheck, Sun } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../i18n/translations';

const ICONS = [Flame, ShieldCheck, Droplets, Sun];

export function TrustStrip({ lang }: { lang: Language }) {
  const pillars = TRANSLATIONS[lang].trust.pillars;

  return (
    <section
      aria-label="Craftsmanship promises"
      className="bg-white border-y border-[#F0E2C4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = ICONS[idx];
            return (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF9E6] border border-[#F0E2C4] flex items-center justify-center shrink-0 text-[#B81D18]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-[#4A250A] text-base leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#7C4F2C] mt-1 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
