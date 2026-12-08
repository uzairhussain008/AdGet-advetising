import React, { useEffect } from 'react';
import { getSeoForRoute } from '@/data/seoConfig';
import { BRAND_NAME, GOOGLE_SITE_VERIFICATION, SITE_URL } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

interface SeoHeadProps {
  pathname: string;
}

const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const removeMetaTag = (attr: 'name' | 'property', key: string) => {
  document.head
    .querySelectorAll(`meta[${attr}="${key}"]`)
    .forEach((node) => node.remove());
};

const setCanonicalLink = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const getLocalizedMetaKeyPrefix = (pathname: string): string | null => {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/') return 'seo.home';
  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    return `seo.services.${slug}`;
  }
  if (clean === '/privacy') return 'seo.privacy';
  if (clean === '/terms') return 'seo.terms';
  return null;
};

const SeoHead: React.FC<SeoHeadProps> = ({ pathname }) => {
  const { lang, t } = useI18n();

  useEffect(() => {
    const baseUrl = SITE_URL.replace(/\/$/, '');
    const seo = getSeoForRoute(pathname, baseUrl);
    const canonicalUrl = `${baseUrl}${seo.canonicalPath}`;
    const ogImageUrl = `${baseUrl}/og-image.png`;

    const prefix = getLocalizedMetaKeyPrefix(pathname);
    const title = prefix && lang !== 'en' ? t(`${prefix}.title`) : seo.title;
    const description = prefix && lang !== 'en' ? t(`${prefix}.description`) : seo.description;

    document.title = title;
    setMetaTag('name', 'description', description);
    setCanonicalLink(canonicalUrl);

    if (seo.noindex) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
    } else {
      removeMetaTag('name', 'robots');
    }

    const verificationToken = GOOGLE_SITE_VERIFICATION.trim();
    if (verificationToken) {
      setMetaTag('name', 'google-site-verification', verificationToken);
    } else {
      removeMetaTag('name', 'google-site-verification');
    }

    setMetaTag('property', 'og:type', seo.ogType || 'website');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('property', 'og:site_name', BRAND_NAME);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImageUrl);

    document.head
      .querySelectorAll('link[data-seo-hreflang="true"]')
      .forEach((node) => node.remove());

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    // Keep JSON-LD strictly English per SSR/SEO contract
    seo.jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname, lang, t]);

  return null;
};

export default SeoHead;
