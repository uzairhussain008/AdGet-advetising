import { faqData } from '@/data/faqData';
import { socialLinks, CONTACT_EMAIL } from '@/data/socialLinks';
import { getServiceBySlug, type ServiceDetail } from '@/data/servicesData';

export const DEFAULT_SITE_URL =
  (typeof process !== 'undefined' && process.env?.APP_URL) || 'https://adget.ae';

export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  jsonLd: Record<string, unknown>[];
}

export const buildOrganizationSchema = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AdGet Advertising',
  url: siteUrl,
  logo: `${siteUrl}/images/logo-navbar.webp`,
  email: CONTACT_EMAIL,
  telephone: '+971545391457',
  areaServed: {
    '@type': 'Country',
    name: 'United Arab Emirates',
  },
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
    name: 'AdGet Advertising',
    url: siteUrl,
  },
  areaServed: {
    '@type': 'Country',
    name: 'United Arab Emirates',
  },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'AED',
    price: service.numericPrice,
    availability: 'https://schema.org/InStock',
  },
});

export const getSeoForRoute = (pathname: string, origin?: string): RouteSeo => {
  const siteUrl = (origin || DEFAULT_SITE_URL).replace(/\/$/, '');
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return {
      title: 'AdGet Advertising | Social Media, Branding & Web Design',
      description:
        'Fast delivery, creative quality, and affordable growth for UAE businesses. Social media, branding, web design, and video editing by AdGet Advertising.',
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

  if (cleanPath.startsWith('/dashboard')) {
    return {
      title: 'Client Dashboard | AdGet Advertising',
      description:
        'Track active campaigns, upload brand files, and review design drafts inside your AdGet Advertising client portal.',
      canonicalPath: cleanPath,
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  return {
    title: 'Page Not Found | AdGet Advertising',
    description:
      'The page you requested could not be found. Return to AdGet Advertising to explore social media, branding, and web design services.',
    canonicalPath: cleanPath,
    ogType: 'website',
    jsonLd: [buildOrganizationSchema(siteUrl)],
  };
};
