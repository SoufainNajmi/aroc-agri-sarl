import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { SolarSection } from './components/SolarSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { Locale, translations } from './data/translations';

export default function App() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const t = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = t.meta.dir;

    if (locale === 'fr') {
      document.title = 'AROC AGRI SARL — Solutions Agricoles & Énergie Solaire';
    } else if (locale === 'ar') {
      document.title = 'AROC AGRI SARL — حلول فلاحية وطاقة شمسية في المغرب';
    } else {
      document.title = 'AROC AGRI SARL — Agricultural Solutions & Solar Energy';
    }
  }, [locale, t.meta.dir]);

  return (
    <div className="min-h-screen bg-white text-[#123524]" dir={t.meta.dir}>
      <Navbar t={t} locale={locale} onChangeLocale={setLocale} />
      <main>
        <Hero t={t} locale={locale} onChangeLocale={setLocale} />
        <AboutSection t={t} />
        <ProductsSection
          t={t}
          locale={locale}
          onSelectInquiryCategory={setPrefilledSubject}
        />
        <SolarSection
          t={t}
          locale={locale}
          onSelectSolarInquiry={setPrefilledSubject}
        />
        <WhyChooseSection t={t} />
        <ContactSection
          t={t}
          locale={locale}
          prefilledSubject={prefilledSubject}
        />
      </main>
      <Footer t={t} locale={locale} onChangeLocale={setLocale} />
    </div>
  );
}
