import { TranslationBundle } from '../data/translations';

interface WhyChooseSectionProps {
  t: TranslationBundle;
}

export function WhyChooseSection({ t }: WhyChooseSectionProps) {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1B5E20]">
            {t.whyUs.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#123524] sm:text-4xl">
            {t.whyUs.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#123524]/75">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {t.whyUs.items.map((item, idx) => (
            <div
              key={item.index}
              className={`rounded-2xl border border-[#123524]/10 bg-[#F5F9F4] p-7 transition-colors duration-150 hover:border-[#1B5E20]/30 ${
                idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#123524]/10 pb-4">
                <h3 className="font-display text-xl font-semibold text-[#123524]">
                  {item.title}
                </h3>
                <span className="font-display text-sm font-semibold tabular-nums text-[#1B5E20]">
                  {item.index}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#123524]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
