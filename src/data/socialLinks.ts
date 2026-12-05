import {
  siteConfig,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  US_BOOKING_URL,
  US_BOOKING_PLACEHOLDER,
} from '@/data/site';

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

export {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  US_BOOKING_URL,
  US_BOOKING_PLACEHOLDER,
};
