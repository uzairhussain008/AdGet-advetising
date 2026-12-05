import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const routes = [
  '/',
  '/services/social-media',
  '/services/branding',
  '/services/web-design',
  '/services/video',
  '/services/marketing',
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
  const { render } = await import(pathToFileURL(entryPath).href);
  const siteOrigin = process.env.APP_URL || 'https://adget.ae';

  // Strip the default SEO tags from template so each prerendered route gets its own exact head tags
  const cleanTemplate = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="author"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^>]*>\s*/gi, '');

  for (const route of routes) {
    const { html, head } = await render(route, siteOrigin);
    const outHtml = cleanTemplate
      .replace('</head>', `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const targetFile =
      route === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, route.replace(/^\//, ''), 'index.html');

    await fs.mkdir(path.dirname(targetFile), { recursive: true });
    await fs.writeFile(targetFile, outHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, targetFile)}`);
  }

  await fs.rm(ssrOutDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
