import { ArrowLeft, ArrowRight, Check, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  AgriculturalProductItem,
  FilterGroup,
  Locale,
  ProductCatalogFilter,
  ProductCategoryItem,
  TranslationBundle,
} from '../data/translations';
import { CategoryVisual } from './CategoryVisual';

interface ProductsSectionProps {
  t: TranslationBundle;
  locale: Locale;
  onSelectInquiryCategory: (categoryTitle: string) => void;
}

export function ProductsSection({
  t,
  locale,
  onSelectInquiryCategory,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [catalogFilter, setCatalogFilter] = useState<ProductCatalogFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryItem | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<AgriculturalProductItem | null>(null);

  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filteredCategories =
    activeFilter === 'all'
      ? t.products.categories
      : t.products.categories.filter((cat) => cat.group === activeFilter);

  const filteredProducts =
    catalogFilter === 'all'
      ? t.products.catalogProducts
      : t.products.catalogProducts.filter((prod) => prod.catalogFilter === catalogFilter);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCategory(null);
        setSelectedProduct(null);
      }
    };
    if (selectedCategory || selectedProduct) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCategory, selectedProduct]);

  const handleRequestInfo = (subject: string) => {
    setSelectedCategory(null);
    setSelectedProduct(null);
    onSelectInquiryCategory(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="bg-[#F5F9F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Part 1: Core Product Categories (7 Categories with Real Product Photography) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1B5E20]">
              {t.products.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#123524] sm:text-4xl">
              {t.products.title}
            </h2>
            <p className="mt-3 text-base text-[#123524]/75">
              {t.products.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.products.eyebrow}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#123524]/10 bg-white p-1.5"
          >
            {t.products.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1B5E20] ${
                    isActive
                      ? 'bg-[#1B5E20] text-white'
                      : 'text-[#123524]/75 hover:bg-[#F5F9F4] hover:text-[#123524]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category, idx) => (
            <article
              key={category.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#123524]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E20]/30 hover:shadow-md ${
                filteredCategories.length === 7 && idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <CategoryVisual title={category.title} image={category.image} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#123524]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#123524]/75">
                    {category.shortDesc}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#123524]/8 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1B5E20] whitespace-nowrap shrink-0 transition-colors hover:text-[#123524] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E20]"
                  >
                    <span>{t.products.learnMore}</span>
                    <ArrowIcon
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Detailed Real Agricultural Products Catalog (Fertilizers, Seeds, Solar, Irrigation, Tools) */}
        <div
          id="catalog"
          className="mt-20 border-t border-[#123524]/12 pt-16"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1B5E20]">
                {t.products.catalogEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#123524] sm:text-3xl">
                {t.products.catalogTitle}
              </h3>
              <p className="mt-2.5 text-base text-[#123524]/75">
                {t.products.catalogSubtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.products.catalogTitle}
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#123524]/10 bg-white p-1.5"
            >
              {t.products.catalogFilters.map((filter) => {
                const isActive = catalogFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCatalogFilter(filter.id)}
                    className={`min-h-[38px] rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1B5E20] ${
                      isActive
                        ? 'bg-[#1B5E20] text-white'
                        : 'text-[#123524]/75 hover:bg-[#F5F9F4] hover:text-[#123524]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#123524]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E20]/30 hover:shadow-md"
              >
                <CategoryVisual title={product.name} image={product.image} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Clean unboxed metadata with typographic separator */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#1B5E20]">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#123524]/65">{product.formType}</span>
                    </div>

                    <h4 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#123524]">
                      {product.name}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#123524]/75">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#123524]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[#1B5E20] whitespace-nowrap shrink-0 transition-colors hover:text-[#123524] focus-visible:outline-2 focus-visible:outline-[#1B5E20]"
                    >
                      <span>{t.products.productDetailsBtn}</span>
                      <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRequestInfo(product.name)}
                      className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B5E20]/25 bg-[#F5F9F4] px-3 py-1.5 text-xs font-semibold text-[#1B5E20] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1B5E20] hover:text-white focus-visible:outline-2 focus-visible:outline-[#1B5E20]"
                    >
                      {t.products.productQuoteBtn}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Category Details Modal */}
      {selectedCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-category-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123524]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#123524]/10 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <CategoryVisual
                title={selectedCategory.title}
                image={selectedCategory.image}
              />
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label={t.products.modalClose}
                className="absolute top-4 end-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#123524] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#1B5E20]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="modal-category-title"
                className="font-display text-2xl font-bold text-[#123524]"
              >
                {selectedCategory.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#123524]/80">
                {selectedCategory.fullDesc}
              </p>

              {selectedCategory.complianceNote && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#1B5E20]/20 bg-[#F5F9F4] p-4 text-sm text-[#123524]">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <p>{selectedCategory.complianceNote}</p>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#1B5E20]">
                    {t.products.modalHighlightsTitle}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#123524]/80">
                    {selectedCategory.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4CAF50]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[#1B5E20]">
                    {t.products.modalApplicationsTitle}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#123524]/80">
                    {selectedCategory.applications.map((app) => (
                      <li
                        key={app}
                        className="border-b border-[#123524]/8 pb-2 last:border-b-0"
                      >
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 text-xs text-[#123524]/65">
                {t.products.modalNoteNoPrice}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#123524]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="min-h-[42px] rounded-lg border border-[#123524]/15 px-4 py-2 text-sm font-medium text-[#123524] transition-colors hover:bg-[#F5F9F4]"
                >
                  {t.products.modalClose}
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestInfo(selectedCategory.title)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1B5E20] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#123524]"
                >
                  <span>{t.products.modalRequestInfo}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Individual Product Details Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123524]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#123524]/10 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <CategoryVisual
                title={selectedProduct.name}
                image={selectedProduct.image}
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label={t.products.modalClose}
                className="absolute top-4 end-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#123524] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#1B5E20]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#1B5E20]">
                <span>{selectedProduct.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#123524]/70">{selectedProduct.formType}</span>
              </div>

              <h3
                id="modal-product-title"
                className="mt-2 font-display text-2xl font-bold text-[#123524]"
              >
                {selectedProduct.name}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#123524]/80">
                {selectedProduct.fullDesc}
              </p>

              {selectedProduct.complianceNote && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#1B5E20]/20 bg-[#F5F9F4] p-4 text-sm text-[#123524]">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <p>{selectedProduct.complianceNote}</p>
                </div>
              )}

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#1B5E20]">
                    {t.products.productSpecsLabel}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#123524]/80">
                    {selectedProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4CAF50]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#123524]/10 bg-[#F5F9F4] p-4">
                  <h4 className="font-display text-xs font-semibold text-[#1B5E20]">
                    {t.products.productUsageLabel}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#123524]/85">
                    {selectedProduct.usage}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs text-[#123524]/65">
                {t.products.modalNoteNoPrice}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#123524]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="min-h-[42px] rounded-lg border border-[#123524]/15 px-4 py-2 text-sm font-medium text-[#123524] transition-colors hover:bg-[#F5F9F4]"
                >
                  {t.products.modalClose}
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestInfo(selectedProduct.name)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1B5E20] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#123524]"
                >
                  <span>{t.products.modalRequestInfo}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
