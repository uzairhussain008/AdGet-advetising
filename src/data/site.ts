export const SITE_URL = 'https://adgetadvertising.pages.dev';
export const BRAND_NAME = 'AdGet Advertising';
export const SITE_TAGLINE = 'Fast Delivery. Creative Quality. Affordable Growth.';
export const FOOTER_SERVING_LINE = 'Serving brands in the UAE, USA and beyond.';

export const WHATSAPP_DISPLAY = '+971 54 539 1457';
export const WHATSAPP_NUMBER = '+971545391457';
export const WHATSAPP_URL =
  'https://wa.me/971545391457?text=Hi%20AdGet%20Advertising%2C%20I%27d%20like%20to%20discuss%20a%20project.';
export const buildWhatsAppMessageUrl = (message: string): string =>
  `https://wa.me/971545391457?text=${encodeURIComponent(message)}`;
export const buildWhatsAppQuoteUrl = (subject: string): string =>
  buildWhatsAppMessageUrl(`Hi AdGet Advertising, I'd like a quote for ${subject}.`);
export const CONTACT_EMAIL = 'adget.advertising@gmail.com';

export const WEB3FORMS_ACCESS_KEY = 'f66eab02-9baa-41bb-a83c-119e671568a0';
export const DEBUG_FORM_ERRORS = true;
export const SHOW_CLIENT_PLACEHOLDERS = true;
export const SHOW_PORTFOLIO_SAMPLES = true;
export const GOOGLE_SITE_VERIFICATION = '';

export const socials = {
  behance: 'https://www.behance.net/adgetadvertising',
  instagram: '',
  facebook: 'https://www.facebook.com/ad_get_advertising_agency',
  linkedin: 'https://www.linkedin.com/company/adgetadvertising',
} as const;

export interface PaymentMethod {
  label: string;
  details: string;
  url: string;
}

export const ADVANCE_PERCENT = 40;
export const FOUNDING_YEAR: number | null = null;
export const PAYMENT_METHODS: PaymentMethod[] = [];

export interface SiteConfig {
  name: string;
  foundingYear: number | null;
  projectCount: number | null;
  socialLinks: typeof socials;
}

export const siteConfig: SiteConfig = {
  name: BRAND_NAME,
  foundingYear: FOUNDING_YEAR,
  projectCount: null,
  socialLinks: socials,
};

export const SEASONAL = {
  id: 'christmas-2026',
  enabled: true,
  until: '2026-12-28T00:00:00',
} as const;

