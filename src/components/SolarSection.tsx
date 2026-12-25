import { ArrowLeft, ArrowRight, Check, Sun } from 'lucide-react';
import { useState } from 'react';
import { Locale, TranslationBundle } from '../data/translations';

interface SolarSectionProps {
  t: TranslationBundle;
  locale: Locale;
  onSelectSolarInquiry: (subject: string) => void;
}

const SOLAR_IMAGE = '/src/assets/images/solar_pumping_station_1796747698718.jpg';

export function SolarSection({
  t,
  locale,
  onSelectSolarInquiry,
}: SolarSectionProps) {
  const [imgError, setImgError] = useState(false);
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleSolarCta = () => {
    onSelectSolarInquiry(t.solar.cta);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="solar"
      className="bg-[#123524] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top split: headline + 16:9 solar showcase visual */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#E6B84A]">
                {t.solar.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {t.solar.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                {t.solar.subtitle}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-sm font-semibold tracking-wide text-[#E6B84A]">
                {t.solar.benefitsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.solar.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4CAF50]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={handleSolarCta}
                className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E6B84A] px-6 py-3 text-sm font-semibold text-[#123524] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ecc563] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B84A]"
              >
                <span>{t.solar.cta}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#1B5E20] to-[#0b2318]">
              {!imgError ? (
                <img
                  src={SOLAR_IMAGE}
                  alt={t.solar.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center">
                  <Sun className="h-12 w-12 text-[#E6B84A]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    {t.solar.title}
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123524]/45 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* 4 Solar Pillars grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {t.solar.pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-xl border border-white/12 bg-white/[0.04] p-6"
            >
              <span className="font-display text-sm font-semibold tabular-nums text-[#E6B84A]">
                {pillar.index}.
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
