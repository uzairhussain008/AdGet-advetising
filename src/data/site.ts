export const SITE_URL = 'https://adgetadvertising.pages.dev';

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

