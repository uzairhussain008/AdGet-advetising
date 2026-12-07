import {
  socials,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
} from '@/data/site';

export interface SocialLink {
  name: 'Instagram' | 'Facebook' | 'LinkedIn' | 'Behance';
  href: string;
  handle: string;
  ariaLabel: string;
}

const candidateLinks: Array<{
  name: SocialLink['name'];
  href: string;
  handle: string;
  ariaLabel: string;
}> = [
  {
    name: 'Instagram',
    href: socials.instagram,
    handle: '@adgetadvertising',
    ariaLabel: 'Follow AdGet Advertising on Instagram',
  },
  {
    name: 'Facebook',
    href: socials.facebook,
    handle: 'AdGet Advertising',
    ariaLabel: 'Follow AdGet Advertising on Facebook',
  },
  {
    name: 'LinkedIn',
    href: socials.linkedin,
    handle: 'AdGet Advertising',
    ariaLabel: 'Connect with AdGet Advertising on LinkedIn',
  },
  {
    name: 'Behance',
    href: socials.behance,
    handle: 'adgetadvertising',
    ariaLabel: 'View AdGet Advertising portfolio on Behance',
  },
];

export const socialLinks: SocialLink[] = candidateLinks.filter((item) =>
  Boolean(item.href.trim())
);

export { WHATSAPP_URL, WHATSAPP_DISPLAY, CONTACT_EMAIL };
