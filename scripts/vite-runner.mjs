import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, loadEnv, preview } from 'vite';

const serverDir = resolve('node_modules/.tmp/prerender');

/**
 * Writes a complete HTML file for every route, so crawlers and link previews that
 * do not run JavaScript still receive the page, its own title and its own share tags.
 * 404.html is the not-found page: hosts serve it with a real 404 status, and it
 * still starts the app, so it doubles as the GitHub Pages and Netlify fallback.
 */
async function prerender(config) {
  await build({ ...config, publicDir: false, logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: serverDir, emptyOutDir: true } });
  const { absolutePath, render, routes } = await import(`${pathToFileURL(resolve(serverDir, 'entry-server.js')).href}?t=${Date.now()}`);
  const template = await readFile('dist/index.html', 'utf8');

  // Only the home page shows the hero banners, so other pages must not preload them.
  const innerTemplate = template.replace(/\s*<link rel="preload" as="image"[^>]*>/g, '');

  const writePage = async (path, file) => {
    const { html, head } = render(path);
    const page = (path === '/' ? template : innerTemplate)
      .replace('<!--route-head-->', () => head)
      .replace('<div id="root"><!--route-html--></div>', () => `<div id="root" data-prerendered>${html}</div>`);
    if (page.includes('<!--route-')) throw new Error(`Could not fill the HTML template for ${path}`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page);
  };

  for (const route of routes) await writePage(route, `dist${route === '/' ? '' : route}/index.html`);
  await writePage('/404', 'dist/404.html');

  const urls = routes.map((route) => `<url><loc>${absolutePath(route)}</loc></url>`).join('');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absolutePath('/sitemap.xml')}\n`);
  await rm(serverDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${routes.length} routes and 404.html`);
}

async function makeConfig(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const requestedBase = env.VITE_BASE_PATH?.trim() || '/';
  const base = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');

  return {
    configFile: false,
    root: process.cwd(),
    mode,
    base,
  };
}

const command = process.argv[2] || 'dev';
const config = await makeConfig('production');

if (command === 'build') {
  await build(config);
  await prerender(config);
} else if (command === 'preview') {
  const server = await preview(config);
  server.printUrls();
} else {
  await build(config);
  await prerender(config);
  const server = await preview(config);
  server.printUrls();
}
