import { build, loadEnv, preview } from 'vite';

function routeArtifacts(basePath, siteUrl) {
  const routes = [
    '/', '/about', '/services', '/contact',
    '/specialists/prakash-ayyadurai', '/specialists/parthasarathy-srinivasan', '/specialists/ashok-s-gavaskar',
    '/services/sports-injury-arthroscopy', '/services/synthetic-ligament-surgery',
    '/services/spine-care-surgery', '/services/minimally-invasive-spine-surgery',
    '/services/joint-replacement-trauma', '/services/complex-orthopaedics',
    '/privacy', '/terms', '/medical-disclaimer',
  ];
  const canonicalBase = `${siteUrl.replace(/\/+$/, '')}${basePath}`;

  return {
    name: 'ortho3trio-route-artifacts',
    apply: 'build',
    generateBundle() {
      const fallback = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ortho3Trio</title></head><body><script>try{var route=location.pathname+location.search+location.hash;var base=${JSON.stringify(basePath)};if(route.indexOf(base)===0&&route!==base){sessionStorage.setItem("ortho3trio:gh-pages-route",route)}location.replace(base)}catch(e){location.replace(${JSON.stringify(basePath)})}</script></body></html>`;
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${canonicalBase}${route.replace(/^\//, '')}</loc></url>`).join('')}</urlset>`;
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl.replace(/\/+$/, '')}${basePath}sitemap.xml\n`;
      this.emitFile({ type: 'asset', fileName: '404.html', source: fallback });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
    },
  };
}

async function makeConfig(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const requestedBase = env.VITE_BASE_PATH?.trim() || '/';
  const base = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
  const siteUrl = env.VITE_SITE_URL?.trim() || 'https://ortho3trio.com';

  return {
    configFile: false,
    root: process.cwd(),
    mode,
    base,
    plugins: [routeArtifacts(base, siteUrl)],
  };
}

const command = process.argv[2] || 'dev';
const config = await makeConfig('production');

if (command === 'build') {
  await build(config);
} else if (command === 'preview') {
  const server = await preview(config);
  server.printUrls();
} else {
  await build(config);
  const server = await preview(config);
  server.printUrls();
}
