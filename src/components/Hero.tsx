import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Locale, TranslationBundle } from '../data/translations';

interface HeroProps {
  t: TranslationBundle;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_moroccan_farm_1796747698780.jpg';

export function Hero({ t, locale, onChangeLocale }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#123524] text-white"
    >
      {/* Background photographic canvas with resilient fallback */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#123524] via-[#1B5E20] to-[#0b2318]">
        {!imgError && (
          <img
            src={HERO_IMAGE}
            alt="Paysage agricole moderne au Maroc avec cultures irriguées et panneaux solaires"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center"
          />
        )}
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#123524]/92 via-[#123524]/75 to-[#123524]/35'
              : 'bg-gradient-to-r from-[#123524]/92 via-[#123524]/75 to-[#123524]/35'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123524]/90 via-transparent to-[#123524]/35" />
      </div>

      {/* Main Hero Container */}
      <div className="relative mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-14 lg:pb-20">
        {/* Top utility row inside hero: plain eyebrow + accessible language switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <p className="text-sm font-medium tracking-wide text-white/90">
            {t.hero.eyebrow}
          </p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-lg bg-[#123524]/70 p-1 backdrop-blur-sm border border-white/15"
          >
            {(
              [
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'العربية' },
                { code: 'en', label: 'EN' },
              ] as const
            ).map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onChangeLocale(lang.code)}
                aria-pressed={locale === lang.code}
                className={`min-h-[36px] rounded-md px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#E6B84A] ${
                  locale === lang.code
                    ? 'bg-[#E6B84A] text-[#123524]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Focal Headline & Supporting Narrative */}
        <div className="mt-12 max-w-3xl sm:mt-16 lg:mt-20">
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-white">
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* CTA Actions: Primary + Secondary */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E6B84A] px-6 py-3 text-sm font-semibold text-[#123524] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#ecc563] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B84A]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Full-width 4-column corporate highlight strip */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {t.hero.highlights.map((item) => (
            <div
              key={item.label}
              className="bg-[#123524]/85 px-5 py-4 backdrop-blur-sm"
            >
              <p className="text-xs font-medium text-white/70">{item.label}</p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
