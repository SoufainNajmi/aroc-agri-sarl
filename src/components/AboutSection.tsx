import { TranslationBundle } from '../data/translations';

interface AboutSectionProps {
  t: TranslationBundle;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top intro split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1B5E20]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#123524] sm:text-4xl">
              {t.about.title}
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <p className="text-base leading-relaxed text-[#123524]/80 sm:text-lg">
              {t.about.intro}
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-[#123524]/10 bg-[#F5F9F4] p-6">
                <h3 className="font-display text-lg font-semibold text-[#1B5E20]">
                  {t.about.missionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#123524]/80">
                  {t.about.missionText}
                </p>
              </div>

              <div className="rounded-xl border border-[#123524]/10 bg-[#F5F9F4] p-6">
                <h3 className="font-display text-lg font-semibold text-[#1B5E20]">
                  {t.about.visionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#123524]/80">
                  {t.about.visionText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core values hairline grid */}
        <div className="mt-16 border-t border-[#123524]/10 pt-12">
          <h3 className="font-display text-xl font-semibold text-[#123524]">
            {t.about.valuesTitle}
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((val) => (
              <div
                key={val.index}
                className="rounded-xl border border-[#123524]/10 bg-white p-6 transition-colors duration-150 hover:border-[#1B5E20]/35"
              >
                <span className="font-display text-sm font-semibold tabular-nums text-[#4CAF50]">
                  {val.index}.
                </span>
                <h4 className="mt-3 font-display text-lg font-semibold text-[#123524]">
                  {val.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#123524]/75">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
