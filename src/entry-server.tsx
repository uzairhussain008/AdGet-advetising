import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppProviders, AppShell } from './App';
import { getSeoForRoute } from './data/seoConfig';
import { BRAND_NAME, GOOGLE_SITE_VERIFICATION, SITE_URL } from './data/site';

export { SITE_URL };

const escapeHtmlAttr = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export async function render(url: string, origin?: string): Promise<{ html: string; head: string }> {
  const siteUrl = (origin || SITE_URL).replace(/\/$/, '');
  const seo = getSeoForRoute(url, siteUrl);
  const canonicalUrl = `${siteUrl}${seo.canonicalPath}`;
  const ogImageUrl = `${siteUrl}/og-image.png`;
  const verificationToken = GOOGLE_SITE_VERIFICATION.trim();

  const headTags = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="author" content="${escapeHtmlAttr(BRAND_NAME)}" />`,
    seo.noindex ? `<meta name="robots" content="noindex, nofollow" />` : null,
    verificationToken
      ? `<meta name="google-site-verification" content="${escapeHtmlAttr(verificationToken)}" />`
      : null,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(BRAND_NAME)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    ...seo.jsonLd.map(
      (schema) =>
        `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema)}</script>`
    ),
  ].filter(Boolean);

  const head = headTags.join('\n    ');

  const html = await new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    const stream = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
    });

    const { pipe } = renderToPipeableStream(
      <AppProviders>
        <StaticRouter
          location={url}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <AppShell />
        </StaticRouter>
      </AppProviders>,
      {
        onAllReady() {
          pipe(stream);
        },
        onError(error) {
          reject(error);
        },
      }
    );

    stream.on('finish', () => {
      resolve(Buffer.concat(chunks).toString('utf-8'));
    });
  });

  return { html, head };
}
