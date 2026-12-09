import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const sitemapRoutes = [
  '/',
  '/services/social-media/',
  '/services/video/',
  '/services/branding/',
  '/services/web-design/',
  '/services/seo/',
  '/services/meta-ads/',
  '/privacy/',
  '/terms/',
];

const routes = [
  ...sitemapRoutes,
  '/dashboard/',
  '/dashboard/login/',
  '/dashboard/calendar/',
  '/dashboard/files/',
  '/dashboard/account/',
  '/dashboard/admin/',
];

async function prerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const ssrOutDir = path.resolve(rootDir, 'dist-ssr');

  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
  });

  const template = await fs.readFile(path.resolve(distDir, 'index.html'), 'utf-8');
  const entryPath = path.resolve(ssrOutDir, 'entry-server.js');
  const { render, SITE_URL } = await import(pathToFileURL(entryPath).href);
  const siteOrigin = SITE_URL.replace(/\/$/, '');

  // Strip the default SEO and icon tags from template so each prerendered route gets its own exact head tags
  const cleanTemplate = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="author"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="google-site-verification"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="alternate"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^>]*>\s*/gi, '');

  const faviconTags = [
    '<link rel="icon" href="/favicon-32.png?v=3" sizes="32x32" type="image/png">',
    '<link rel="icon" href="/favicon-192.png?v=3" sizes="192x192" type="image/png">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">',
    '<link rel="shortcut icon" href="/favicon.ico?v=3">',
  ].join('\n    ');

  for (const route of routes) {
    const { html, head } = await render(route, siteOrigin);
    const outHtml = cleanTemplate
      .replace('</head>', `    ${faviconTags}\n    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const cleanSegment = route.replace(/^\/|\/$/g, '');
    const targetFile = cleanSegment
      ? path.resolve(distDir, cleanSegment, 'index.html')
      : path.resolve(distDir, 'index.html');

    await fs.mkdir(path.dirname(targetFile), { recursive: true });
    await fs.writeFile(targetFile, outHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, targetFile)}`);
  }

  // Keep dist/sitemap.xml and dist/robots.txt synced to SITE_URL with trailing-slash public 200 URLs only (/dashboard excluded)
  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapRoutes.map((route) => {
      const loc = `${siteOrigin}${route}`;
      const priority = route === '/' ? '1.0' : route.startsWith('/services/') ? '0.9' : '0.4';
      const changefreq = route === '/' ? 'weekly' : 'monthly';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    }),
    '</urlset>',
    '',
  ].join('\n');

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`;

  await fs.writeFile(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  await fs.rm(ssrOutDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
