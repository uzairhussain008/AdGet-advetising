import React, { useEffect } from 'react';
import { getSeoForRoute } from '@/data/seoConfig';
import { BRAND_NAME, GOOGLE_SITE_VERIFICATION, SITE_URL } from '@/data/site';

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

const SeoHead: React.FC<SeoHeadProps> = ({ pathname }) => {
  useEffect(() => {
    const baseUrl = SITE_URL.replace(/\/$/, '');
    const seo = getSeoForRoute(pathname, baseUrl);
    const canonicalUrl = `${baseUrl}${seo.canonicalPath}`;
    const ogImageUrl = `${baseUrl}/og-image.png`;

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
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
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('property', 'og:site_name', BRAND_NAME);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', ogImageUrl);

    document.head
      .querySelectorAll('link[data-seo-hreflang="true"]')
      .forEach((node) => node.remove());

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    seo.jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname]);

  return null;
};

export default SeoHead;
