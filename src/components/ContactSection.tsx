import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { companyConfig } from '../config/company';
import { Locale, TranslationBundle } from '../data/translations';

interface ContactSectionProps {
  t: TranslationBundle;
  locale: Locale;
  prefilledSubject: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormState | 'server', string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

export function ContactSection({
  t,
  locale,
  prefilledSubject,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
      setSubmittedRef(null);
    }
  }, [prefilledSubject]);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = t.contact.form.errors.name;
    }
    if (!PHONE_REGEX.test(form.phone.trim())) {
      nextErrors.phone = t.contact.form.errors.phone;
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = t.contact.form.errors.email;
    }
    if (form.subject.trim().length < 2) {
      nextErrors.subject = t.contact.form.errors.subject;
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = t.contact.form.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          locale,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          const mapped: FieldErrors = {};
          if (data.errors.name) mapped.name = t.contact.form.errors.name;
          if (data.errors.phone) mapped.phone = t.contact.form.errors.phone;
          if (data.errors.email) mapped.email = t.contact.form.errors.email;
          if (data.errors.subject) mapped.subject = t.contact.form.errors.subject;
          if (data.errors.message) mapped.message = t.contact.form.errors.message;
          setErrors(mapped);
        } else {
          setErrors({ server: t.contact.form.errors.server });
        }
        return;
      }

      setSubmittedRef(data.referenceId || 'AROC-OK');
      setForm({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      setErrors({ server: t.contact.form.errors.server });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = companyConfig.whatsappNumber
    ? `https://wa.me/${companyConfig.whatsappNumber.replace(/[^\d]/g, '')}`
    : '';

  const addressText = companyConfig.address[locale];

  return (
    <section id="contact" className="bg-[#F5F9F4] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1B5E20]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#123524] sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#123524]/75">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left / Start column: Contact Information, WhatsApp & Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#123524]/10 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#123524]">
                {t.contact.infoTitle}
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#123524]/60">
                      {t.contact.phoneLabel}
                    </p>
                    {companyConfig.phoneHref ? (
                      <a
                        href={`tel:${companyConfig.phoneHref}`}
                        dir="ltr"
                        className="mt-0.5 inline-block text-sm font-semibold tabular-nums text-[#123524] hover:text-[#1B5E20]"
                      >
                        {companyConfig.phoneDisplay}
                      </a>
                    ) : (
                      <p
                        dir="ltr"
                        className="mt-0.5 text-sm font-semibold tabular-nums text-[#123524]"
                      >
                        {companyConfig.phoneDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#123524]/60">
                      {t.contact.emailLabel}
                    </p>
                    {companyConfig.emailHref ? (
                      <a
                        href={`mailto:${companyConfig.emailHref}`}
                        dir="ltr"
                        className="mt-0.5 inline-block text-sm font-semibold text-[#123524] hover:text-[#1B5E20]"
                      >
                        {companyConfig.emailDisplay}
                      </a>
                    ) : (
                      <p
                        dir="ltr"
                        className="mt-0.5 text-sm font-semibold text-[#123524]"
                      >
                        {companyConfig.emailDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#123524]/60">
                      {t.contact.addressLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#123524]">
                      {addressText}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs text-[#123524]/55">
                {t.contact.placeholderHint}
              </p>

              {/* WhatsApp Contact Action */}
              <div className="mt-6 border-t border-[#123524]/10 pt-6">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#1B5E20] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123524]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.whatsappCta}</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#1B5E20] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123524]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.whatsappCta}</span>
                    </button>
                    {whatsappNotice && (
                      <p className="mt-3 rounded-lg border border-[#1B5E20]/20 bg-[#F5F9F4] p-3 text-xs leading-relaxed text-[#123524]/80">
                        {t.contact.whatsappUnconfigured}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Google Maps slot (renders live embed when configured, or clean placeholder) */}
            <div className="overflow-hidden rounded-2xl border border-[#123524]/10 bg-white">
              {companyConfig.googleMapsEmbedUrl ? (
                <iframe
                  title={t.contact.mapTitle}
                  src={companyConfig.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div className="flex flex-col items-start justify-center p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-[#1B5E20]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                    <h4 className="font-display text-base font-semibold text-[#123524]">
                      {t.contact.mapPlaceholderTitle}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#123524]/70">
                    {t.contact.mapPlaceholderDesc}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right / End column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#123524]/10 bg-white p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-[#1B5E20]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#123524]">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#123524]/75">
                    {t.contact.form.successBody}
                  </p>
                  <p className="mt-4 text-xs font-semibold tabular-nums text-[#1B5E20]">
                    {t.contact.form.referenceLabel} : {submittedRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#123524]/20 px-5 py-2.5 text-sm font-semibold text-[#123524] transition-colors hover:bg-[#F5F9F4]"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errors.server && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {errors.server}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#123524]"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder={t.contact.form.namePlaceholder}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#123524]/20 bg-white px-3.5 py-2.5 text-sm text-[#123524] placeholder:text-[#123524]/40 focus:border-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#1B5E20]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#123524]"
                      >
                        {t.contact.form.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder={t.contact.form.phonePlaceholder}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#123524]/20 bg-white px-3.5 py-2.5 text-sm text-[#123524] placeholder:text-[#123524]/40 focus:border-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#1B5E20]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#123524]"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        dir="ltr"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t.contact.form.emailPlaceholder}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#123524]/20 bg-white px-3.5 py-2.5 text-sm text-[#123524] placeholder:text-[#123524]/40 focus:border-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#1B5E20]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#123524]"
                      >
                        {t.contact.form.subjectLabel}
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, subject: e.target.value }))
                        }
                        placeholder={t.contact.form.subjectPlaceholder}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#123524]/20 bg-white px-3.5 py-2.5 text-sm text-[#123524] placeholder:text-[#123524]/40 focus:border-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#1B5E20]/20"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#123524]"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder={t.contact.form.messagePlaceholder}
                      className="mt-1.5 block w-full rounded-lg border border-[#123524]/20 bg-white px-3.5 py-2.5 text-sm text-[#123524] placeholder:text-[#123524]/40 focus:border-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#1B5E20]/20"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1B5E20] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#123524] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E20]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? t.contact.form.submitting
                          : t.contact.form.submit}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
