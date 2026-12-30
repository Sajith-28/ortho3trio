import { useEffect } from 'react';
import { headSchemas, headTags, type SEOProps } from '../content/seo';
import { renderedHead } from '../content/renderedHead';

export { breadcrumbSchema } from '../content/seo';

const SCHEMA_ID = 'route-json-ld';

export function useSEO(props: SEOProps) {
  // The build renders each route once; the first page to report wins.
  if (import.meta.env.SSR) renderedHead.current ??= props;

  // Pages pass fresh object literals, so compare by content.
  const signature = JSON.stringify(props);
  useEffect(() => {
    const current = JSON.parse(signature) as SEOProps;
    document.title = current.title;
    const tags = headTags(current);
    if (!tags.some((item) => item.tag === 'link')) document.head.querySelector('link[rel="canonical"]')?.remove();
    for (const { tag, key, id, value } of tags) {
      let element = document.head.querySelector(`${tag}[${key}="${id}"]`);
      if (!element) {
        element = document.createElement(tag);
        element.setAttribute(key, id);
        document.head.appendChild(element);
      }
      element.setAttribute(tag === 'link' ? 'href' : 'content', value);
    }

    document.getElementById(SCHEMA_ID)?.remove();
    const schemas = headSchemas(current);
    if (!schemas.length) return;
    const script = document.createElement('script');
    script.id = SCHEMA_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemas);
    document.head.appendChild(script);
  }, [signature]);
}
