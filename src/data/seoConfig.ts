import { faqData } from '@/data/faqData';
import { socialLinks } from '@/data/socialLinks';
import { getServiceBySlug, type ServiceDetail } from '@/data/servicesData';
import { SITE_URL, CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/data/site';

export const DEFAULT_SITE_URL = SITE_URL;

export interface HreflangAlternate {
  hreflang: 'en-AE' | 'en-US' | 'x-default';
  href: string;
}

export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  alternates?: HreflangAlternate[];
  jsonLd: Record<string, unknown>[];
}

export const buildMarketAlternates = (siteUrl: string): HreflangAlternate[] => [
  { hreflang: 'en-AE', href: `${siteUrl}/ae` },
  { hreflang: 'en-US', href: `${siteUrl}/us` },
  { hreflang: 'x-default', href: `${siteUrl}/ae` },
];

export const buildOrganizationSchema = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AdGet Advertising',
  url: siteUrl,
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
    name: 'AdGet Advertising',
    url: siteUrl,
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
  offers: {
    '@type': 'Offer',
    priceCurrency: 'AED',
    price: service.numericPrice,
    availability: 'https://schema.org/InStock',
  },
});

export const getSeoForRoute = (pathname: string, origin?: string): RouteSeo => {
  const siteUrl = (origin || SITE_URL).replace(/\/$/, '');
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const alternates = buildMarketAlternates(siteUrl);

  if (cleanPath === '/' || cleanPath === '/ae') {
    return {
      title: 'AdGet UAE | Social Media, Branding & Web Design',
      description:
        'Social media, branding, web design, and video editing for growing UAE businesses. First draft within 48 working hours by AdGet Advertising.',
      canonicalPath: '/ae',
      ogType: 'website',
      alternates,
      jsonLd: [buildOrganizationSchema(siteUrl), buildFaqSchema()],
    };
  }

  if (cleanPath === '/us') {
    return {
      title: 'AdGet USA | Social Media, Branding & Web Design',
      description:
        'Social media, branding, web design, and video editing for growing US businesses. First draft within 48 working hours by AdGet Advertising.',
      canonicalPath: '/us',
      ogType: 'website',
      alternates,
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
        'Draft Privacy Policy explaining how AdGet Advertising handles contact form submissions for UAE and US visitors.',
      canonicalPath: '/privacy',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms of Service | AdGet Advertising',
      description:
        'Draft Terms of Service for creative, social media, branding, video editing, and web design projects with AdGet Advertising.',
      canonicalPath: '/terms',
      ogType: 'website',
      jsonLd: [buildOrganizationSchema(siteUrl)],
    };
  }

  if (cleanPath.startsWith('/dashboard')) {
    return {
      title: 'Client Portal Demo | AdGet Advertising',
      description:
        'Interactive demo preview of the AdGet Advertising client portal layout for tracking projects, files, and content schedules.',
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
