import {
  socials,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
} from '@/data/site';

export type SocialPlatform = 'Instagram' | 'Facebook' | 'LinkedIn' | 'Behance';

export interface SocialLinkEntry {
  name: SocialPlatform;
  href: string;
  handle: string;
  ariaLabel: string;
}

export type SocialLink = SocialLinkEntry;

export const allSocialLinks: SocialLinkEntry[] = [
  {
    name: 'Instagram',
    href: socials.instagram.trim(),
    handle: '@adgetadvertising',
    ariaLabel: 'Follow AdGet Advertising on Instagram',
  },
  {
    name: 'Facebook',
    href: socials.facebook.trim(),
    handle: 'AdGet Advertising',
    ariaLabel: 'Follow AdGet Advertising on Facebook',
  },
  {
    name: 'LinkedIn',
    href: socials.linkedin.trim(),
    handle: 'AdGet Advertising',
    ariaLabel: 'Connect with AdGet Advertising on LinkedIn',
  },
  {
    name: 'Behance',
    href: socials.behance.trim(),
    handle: 'adgetadvertising',
    ariaLabel: 'View AdGet Advertising portfolio on Behance',
  },
];

export const socialLinks: SocialLinkEntry[] = allSocialLinks.filter((item) =>
  Boolean(item.href)
);

export { WHATSAPP_URL, WHATSAPP_DISPLAY, CONTACT_EMAIL };
