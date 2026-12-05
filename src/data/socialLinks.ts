import { siteConfig } from '@/data/site';

export interface SocialLink {
  name: 'Instagram' | 'Facebook' | 'LinkedIn' | 'Behance';
  href: string;
  handle: string;
  ariaLabel: string;
}

const candidateLinks: Array<{
  name: SocialLink['name'];
  href: string | null;
  handle: string;
  ariaLabel: string;
}> = [
  {
    name: 'Instagram',
    href: siteConfig.socialLinks.instagram,
    handle: '@adgetadvertising',
    ariaLabel: 'Follow AdGet Advertising on Instagram',
  },
  {
    name: 'Facebook',
    href: siteConfig.socialLinks.facebook,
    handle: 'AdGet Advertising',
    ariaLabel: 'Follow AdGet Advertising on Facebook',
  },
  {
    name: 'LinkedIn',
    href: siteConfig.socialLinks.linkedin,
    handle: 'AdGet Advertising',
    ariaLabel: 'Connect with AdGet Advertising on LinkedIn',
  },
  {
    name: 'Behance',
    href: siteConfig.socialLinks.behance,
    handle: 'adgetadvertising',
    ariaLabel: 'View AdGet Advertising portfolio on Behance',
  },
];

export const socialLinks: SocialLink[] = candidateLinks.filter(
  (item): item is SocialLink => Boolean(item.href)
);

export const WHATSAPP_URL =
  'https://wa.me/971545391457?text=Hi%20AdGet%20Advertising%2C%20I%27d%20like%20to%20discuss%20a%20project.';
export const WHATSAPP_DISPLAY = '+971 54 539 1457';
export const CONTACT_EMAIL = 'adget.advertising@gmail.com';
