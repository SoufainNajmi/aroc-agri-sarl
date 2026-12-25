import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Locale, TranslationBundle } from '../data/translations';

interface NavbarProps {
  t: TranslationBundle;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
}

export function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="24" height="24" rx="6" fill="#1B5E20" />
      <path
        d="M7 16.5C7 11.8 10.6 7.8 16.5 7C16.2 12.6 12.7 16.5 7 16.5Z"
        fill="#4CAF50"
      />
      <circle cx="16.5" cy="7.5" r="2.2" fill="#E6B84A" />
    </svg>
  );
}

export function Navbar({ t, locale, onChangeLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#products', label: t.nav.products },
    { href: '#solar', label: t.nav.solar },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#123524]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#123524] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E20]"
        >
          <BrandMark />
          <span className="font-display">AROC AGRI</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#123524]/80"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1B5E20] after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-[#1B5E20] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E20]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#1B5E20] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#123524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E20]"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#123524]/15 text-[#123524] transition-colors hover:bg-[#F5F9F4] focus-visible:outline-2 focus-visible:outline-[#1B5E20]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#123524]/10 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#123524] hover:bg-[#F5F9F4] hover:text-[#1B5E20]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#123524]/10 pt-4">
            <div className="flex items-center gap-1 rounded-lg bg-[#F5F9F4] p-1">
              {(['fr', 'ar', 'en'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    onChangeLocale(code);
                    setMobileOpen(false);
                  }}
                  className={`min-h-[40px] rounded-md px-3 text-xs font-semibold uppercase transition-colors ${
                    locale === code
                      ? 'bg-[#1B5E20] text-white'
                      : 'text-[#123524]/75 hover:text-[#123524]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              onClick={handleNavClick}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#1B5E20] px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
