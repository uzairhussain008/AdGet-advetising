export const SITE_URL = 'https://adgetadvertising.pages.dev';

export type MarketCode = 'ae' | 'us';

export const CONTACT_EMAIL = 'adget.advertising@gmail.com';
export const WHATSAPP_NUMBER = '+971545391457';
export const WHATSAPP_DISPLAY = '+971 54 539 1457';
export const WHATSAPP_URL =
  'https://wa.me/971545391457?text=Hi%20AdGet%20Advertising%2C%20I%27d%20like%20to%20discuss%20a%20project.';

export const US_BOOKING_URL: string | null = null;
export const US_BOOKING_PLACEHOLDER = 'booking link - set';

export const DELIVERY_TIME_NOTE = 'First draft within 48 working hours';

export interface SupportHoursEntry {
  market: MarketCode;
  label: string;
  timeZone: string;
  hours: string;
}

export const SUPPORT_HOURS: Record<MarketCode, SupportHoursEntry> = {
  ae: {
    market: 'ae',
    label: 'UAE Support',
    timeZone: 'Gulf Standard Time (GST)',
    hours: '[Support hours to be confirmed by AdGet]',
  },
  us: {
    market: 'us',
    label: 'US Support',
    timeZone: 'US Eastern (ET)',
    hours: '[Support hours to be confirmed by AdGet]',
  },
};

export interface SiteConfig {
  name: string;
  foundingYear: number | null;
  projectCount: number | null;
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    linkedin: string | null;
    behance: string | null;
  };
}

export const siteConfig: SiteConfig = {
  name: 'AdGet Advertising',
  foundingYear: null,
  projectCount: null,
  socialLinks: {
    instagram: null,
    facebook: null,
    linkedin: null,
    behance: 'https://www.behance.net/adgetadvertising',
  },
};
