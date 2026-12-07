import { faqData } from '@/data/faqData';
import { socialLinks } from '@/data/socialLinks';
import { getServiceBySlug, type ServiceItem } from '@/data/services';
import {
  SITE_URL,
  BRAND_NAME,
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
} from '@/data/site';

export const DEFAULT_SITE_URL = SITE_URL;

export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  jsonLd: Record<string, unknown>[];
}

const withTrailingSlash = (pathname: string): string => {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return `${cleaned}/`;
};

export const buildOrganizationSchema = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND_NAME,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/images/logo-full.webp`,
  email: CONTACT_EMAIL,
  telephone: WHATSAPP_NUMBER,
  areaServed: [
    {
      '@type': 'Country',
      name: 'AE',
    },
    {
      '@type': 'Country',
      name: 'US',
    },
  ],
  sameAs: socialLinks.map((s) => s.href),
});

export const buildFaqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

export const buildServiceSchema = (service: ServiceItem, siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  serviceType: service.serviceType,
  description: service.seoDescription,
  url: `${siteUrl}${service.path}`,
  provider: {
    '@type': 'Organization',
    name: BRAND_NAME,
    url: `${siteUrl}/`,
  },
  areaServed: [
    {
      '@type': 'Country',
      name: 'AE',
    },
    {
      '@type': 'Country',
      name: 'US',
    },
  ],
});

export const buildBreadcrumbSchema = (service: ServiceItem, siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteUrl}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${siteUrl}/#services`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: service.title,
      item: `${siteUrl}${service.path}`,
    },
  ],
});

export const getSeoForRoute = (pathname: string, origin?: string): RouteSeo => {
  const siteUrl = (origin || SITE_URL).replace(/\/$/, '');
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return {
      title: 'AdGet Advertising | Digital Marketing, Branding & Social Media Agency',
      description:
        'Social media marketing, performance marketing, branding, websites, and full account management for brands that want to be remembered.',
      canonicalPath: '/',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl), buildFaqSchema()],
    };
  }

  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      return {
        title: service.seoTitle,
        description: service.seoDescription,
        canonicalPath: service.path,
        ogType: 'website',
        jsonLd: [
          buildOrganizationSchema(siteUrl),
          buildServiceSchema(service, siteUrl),
          buildBreadcrumbSchema(service, siteUrl),
        ],
      };
    }
  }

  if (cleanPath === '/privacy') {
    return {
      title: 'Privacy Policy | AdGet Advertising',
      description:
        'Privacy Policy explaining how AdGet Advertising handles contact form inquiries and personal data requests.',
      canonicalPath: '/privacy/',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms of Service | AdGet Advertising',
      description:
        'Terms of Service for social media, branding, video editing, marketing, SEO, and website design projects with AdGet Advertising.',
      canonicalPath: '/terms/',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard') {
    return {
      title: 'This Month — Client Portal | AdGet Advertising',
      description:
        'Client portal overview for monthly posts, reels, website progress, and items awaiting approval.',
      canonicalPath: '/dashboard/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard/login') {
    return {
      title: 'Sign In — Client Portal | AdGet Advertising',
      description:
        'Sign in to your AdGet Advertising client portal account.',
      canonicalPath: '/dashboard/login/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard/calendar') {
    return {
      title: 'Calendar — Client Portal | AdGet Advertising',
      description:
        'Content calendar grouped by week for your scheduled deliverables.',
      canonicalPath: '/dashboard/calendar/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard/files') {
    return {
      title: 'Files — Client Portal | AdGet Advertising',
      description:
        'Shared Google Drive links and monthly reports grouped by month.',
      canonicalPath: '/dashboard/files/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard/account') {
    return {
      title: 'Account — Client Portal | AdGet Advertising',
      description:
        'View your client portal account details, current plan, and support options.',
      canonicalPath: '/dashboard/account/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/dashboard/admin') {
    return {
      title: 'Admin — Client Portal | AdGet Advertising',
      description:
        'Admin portal for managing client deliverables, links, comments, and website milestones.',
      canonicalPath: '/dashboard/admin/',
      ogType: 'website',
      noindex: true,
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  return {
    title: 'Page Not Found | AdGet Advertising',
    description:
      'The page you requested could not be found. Return to AdGet Advertising to explore digital marketing, branding, and website services.',
    canonicalPath: withTrailingSlash(cleanPath),
    ogType: 'website',
    noindex: true,
    jsonLd: [buildOrganizationSchema(siteUrl)],
  };
};
