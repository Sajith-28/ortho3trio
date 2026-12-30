import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { doctors, services } from './content/claims';
import { renderedHead } from './content/renderedHead';
import { absolutePath, headSchemas, headTags } from './content/seo';

export const routes = [
  '/', '/about', '/services', '/contact',
  ...doctors.map((doctor) => `/specialists/${doctor.slug}`),
  ...services.map((service) => `/services/${service.slug}`),
  '/privacy', '/terms', '/medical-disclaimer',
];

export { absolutePath };

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function render(path: string) {
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, '');
  renderedHead.current = null;
  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={basename || '/'} location={`${basename}${path}`}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const seo = renderedHead.current as Parameters<typeof headTags>[0] | null;
  if (!seo) throw new Error(`No useSEO() call was made while rendering ${path}`);

  const schemas = headSchemas(seo);
  const head = [
    `<title>${escape(seo.title)}</title>`,
    ...headTags(seo).map(({ tag, key, id, value }) => `<${tag} ${key}="${id}" ${tag === 'link' ? 'href' : 'content'}="${escape(value)}" />`),
    ...(schemas.length ? [`<script id="route-json-ld" type="application/ld+json">${JSON.stringify(schemas).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ');
  return { html, head };
}
