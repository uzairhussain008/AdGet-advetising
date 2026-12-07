import { faqData } from '@/data/faqData';
import { socialLinks } from '@/data/socialLinks';
import { getServiceBySlug, type ServiceDetail } from '@/data/servicesData';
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
  logo: `${siteUrl}/images/logo-navbar.webp`,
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

export const buildServiceSchema = (service: ServiceDetail, siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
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
        jsonLd: [buildOrganizationSchema(siteUrl), buildServiceSchema(service, siteUrl)],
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
        'Terms of Service for social media, branding, video editing, marketing, and website design projects with AdGet Advertising.',
      canonicalPath: '/terms/',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath.startsWith('/dashboard')) {
    return {
      title: 'Client Portal Demo | AdGet Advertising',
      description:
        'Interactive demo preview of the AdGet Advertising client portal layout for tracking projects, files, and content schedules.',
      canonicalPath: withTrailingSlash(cleanPath),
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
