import { useEffect } from 'react';
import { doctors } from '../content/claims';

const siteOrigin = (import.meta.env.VITE_SITE_URL || 'https://ortho3trio.com').replace(/\/+$/, '');
const basePath = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/+$/, '');
const absolutePath = (path: string) => `${siteOrigin}${basePath}${path === '/' ? '' : path}`;

type SEOProps = {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown[];
};

export const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Ortho3Trio',
  description: 'Orthopaedic consultations by three specialists at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.',
  telephone: '+91 94448 53737',
  email: 'care@ortho3trio.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 7, CLC Works Road, Chromepet',
    addressLocality: 'Chennai',
    postalCode: '600044',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 09:00-20:00',
  medicalSpecialty: 'Orthopedic',
  url: siteOrigin,
  logo: absolutePath('/favicon.png'),
};

export function physicianSchema(name: string, slug: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name,
    description,
    url: absolutePath(`/specialists/${slug}`),
    worksFor: { '@type': 'MedicalClinic', name: 'Ortho3Trio' },
    address: clinicSchema.address,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolutePath(item.path),
    })),
  };
}

function routeBreadcrumb(path: string, title: string) {
  if (path === '/') return breadcrumbSchema([{ name: 'Home', path: '/' }]);
  const items = [{ name: 'Home', path: '/' }];
  if (path.startsWith('/specialists/')) items.push({ name: 'About', path: '/about' });
  if (path.startsWith('/services/')) items.push({ name: 'Services', path: '/services' });
  const label = title.split('|')[0]?.trim() || 'Page';
  items.push({ name: label, path });
  return breadcrumbSchema(items);
}

const physicians = doctors.map((doctor) => physicianSchema(
  doctor.name,
  doctor.slug,
  `${doctor.name} consults at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.`,
));

export function useSEO({ title, description, path, jsonLd = [] }: SEOProps) {
  useEffect(() => {
    document.title = title;
    const ensureMeta = (selector: string, create: () => HTMLMetaElement) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = create();
        document.head.appendChild(element);
      }
      return element;
    };
    const ensureLink = (selector: string) => {
      let element = document.head.querySelector<HTMLLinkElement>(selector);
      if (!element) {
        element = document.createElement('link');
        document.head.appendChild(element);
      }
      return element;
    };
    const canonical = absolutePath(path);
    ensureMeta('meta[name="description"]', () => {
      const meta = document.createElement('meta');
      meta.name = 'description';
      return meta;
    }).content = description;
    ensureMeta('meta[property="og:title"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      return meta;
    }).content = title;
    ensureMeta('meta[property="og:description"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:description');
      return meta;
    }).content = description;
    ensureMeta('meta[property="og:type"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:type');
      return meta;
    }).content = 'website';
    ensureMeta('meta[property="og:url"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      return meta;
    }).content = canonical;
    ensureMeta('meta[property="og:image"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:image');
      return meta;
    }).content = absolutePath('/images/practice/ortho3trio-team-wide-1200.webp');
    ensureMeta('meta[name="twitter:card"]', () => {
      const meta = document.createElement('meta');
      meta.name = 'twitter:card';
      return meta;
    }).content = 'summary_large_image';
    ensureLink('link[rel="canonical"]').href = canonical;

    const previous = document.getElementById('route-json-ld');
    previous?.remove();
    const hasBreadcrumb = jsonLd.some((item) => typeof item === 'object' && item !== null && '@type' in item && (item as { '@type'?: string })['@type'] === 'BreadcrumbList');
    const routeSchemas = hasBreadcrumb ? jsonLd : [...jsonLd, routeBreadcrumb(path, title)];
    const script = document.createElement('script');
    script.id = 'route-json-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify([clinicSchema, ...physicians, ...routeSchemas]);
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, path, jsonLd]);
}
