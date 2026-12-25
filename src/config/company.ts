/**
 * Editable company configuration for AROC AGRI SARL.
 * Replace placeholder values below with verified company details before production launch.
 */

export interface CompanyConfig {
  legalName: string;
  brandName: string;
  country: string;
  /** Replace with actual phone number, e.g. "+212 5XX XX XX XX" */
  phoneDisplay: string;
  /** Replace with international digits only for tel: links, e.g. "+2125XXXXXXXX" (empty disables direct dial) */
  phoneHref: string;
  /** Replace with WhatsApp international number without "+", e.g. "2126XXXXXXXX" */
  whatsappNumber: string;
  /** Replace with verified corporate email, e.g. "contact@arocagri.ma" */
  emailDisplay: string;
  emailHref: string;
  /** Replace with verified street address and city in Morocco */
  address: {
    fr: string;
    ar: string;
    en: string;
  };
  /** Optional Google Maps embed URL once physical address is finalized */
  googleMapsEmbedUrl: string;
  /** Optional Google Maps direct link once physical address is finalized */
  googleMapsLinkUrl: string;
  social: {
    linkedin: string;
    facebook: string;
    instagram: string;
  };
}

export const companyConfig: CompanyConfig = {
  legalName: 'AROC AGRI SARL',
  brandName: 'AROC AGRI',
  country: 'Maroc',
  phoneDisplay: '+212 5XX XX XX XX',
  phoneHref: '',
  whatsappNumber: '',
  emailDisplay: 'contact@[aroc-agri].ma',
  emailHref: '',
  address: {
    fr: 'Adresse du siège social — À compléter, Maroc',
    ar: 'عنوان المقر الاجتماعي — يُستكمل لاحقاً، المغرب',
    en: 'Headquarters address — To be configured, Morocco',
  },
  googleMapsEmbedUrl: '',
  googleMapsLinkUrl: '',
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
  },
};
