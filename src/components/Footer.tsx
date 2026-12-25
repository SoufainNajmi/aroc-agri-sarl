import { ArrowUpRight } from 'lucide-react';
import { companyConfig } from '../config/company';
import { Locale, TranslationBundle } from '../data/translations';
import { BrandMark } from './Navbar';

interface FooterProps {
  t: TranslationBundle;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
}

export function Footer({ t, locale, onChangeLocale }: FooterProps) {
  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#products', label: t.nav.products },
    { href: '#solar', label: t.nav.solar },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#contact', label: t.nav.contact },
  ];

  const socialEntries = [
    { name: 'LinkedIn', href: companyConfig.social.linkedin },
    { name: 'Facebook', href: companyConfig.social.facebook },
    { name: 'Instagram', href: companyConfig.social.instagram },
  ].filter((entry) => entry.href.trim().length > 0);

  return (
    <footer className="bg-[#123524] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <BrandMark />
              <span className="font-display">AROC AGRI SARL</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {t.footer.description}
            </p>

            {/* Footer Language Switcher */}
            <div className="mt-6 flex items-center gap-2">
              {(
                [
                  { code: 'fr', label: 'Français' },
                  { code: 'ar', label: 'العربية' },
                  { code: 'en', label: 'English' },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLocale(lang.code)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    locale === lang.code
                      ? 'bg-[#E6B84A] text-[#123524]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#E6B84A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {t.products.categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-[#E6B84A]"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li dir="ltr" className="tabular-nums">
                {companyConfig.phoneDisplay}
              </li>
              <li dir="ltr">{companyConfig.emailDisplay}</li>
              <li>{companyConfig.address[locale]}</li>
            </ul>

            <h4 className="mt-6 font-display text-sm font-semibold text-white">
              {t.footer.socialTitle}
            </h4>
            {socialEntries.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-3">
                {socialEntries.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/75 underline-offset-4 hover:text-[#E6B84A] hover:underline"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-white/55">
                {t.footer.socialPlaceholder}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>

          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-wide text-white/55"
          >
            <span>
              Designed &amp; Developed by{' '}
              <a
                href="https://najmisoufain.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-0.5 font-medium text-[#81C784] transition-colors duration-150 hover:text-[#4CAF50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4CAF50]"
              >
                <span className="border-b border-transparent transition-colors duration-150 group-hover:border-[#4CAF50]/60">
                  NAJMI SOUFAIN
                </span>
                <ArrowUpRight
                  className="h-3 w-3 opacity-75 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-white/50">
              Full-Stack Developer &amp; AI Developer
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
