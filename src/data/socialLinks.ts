export interface SocialLink {
  name: 'Instagram' | 'Facebook' | 'LinkedIn' | 'Behance';
  href: string;
  handle: string;
  ariaLabel: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/adgetadvertising',
    handle: '@adgetadvertising',
    ariaLabel: 'Follow AdGet Advertising on Instagram',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/adgetadvertising',
    handle: 'AdGet Advertising',
    ariaLabel: 'Follow AdGet Advertising on Facebook',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/adgetadvertising',
    handle: 'AdGet Advertising',
    ariaLabel: 'Connect with AdGet Advertising on LinkedIn',
  },
  {
    name: 'Behance',
    href: 'https://www.behance.net/adgetadvertising',
    handle: 'adgetadvertising',
    ariaLabel: 'View AdGet Advertising portfolio on Behance',
  },
];

export const WHATSAPP_URL =
  'https://wa.me/971545391457?text=Hi%20AdGet%20Advertising%2C%20I%27d%20like%20to%20discuss%20a%20project.';
export const WHATSAPP_DISPLAY = '+971 54 539 1457';
export const CONTACT_EMAIL = 'adget.advertising@gmail.com';
