import { clinicCoordinates, contact } from './contact';
import { doctors } from './claims';

/**
 * The address search engines and ad platforms are told is the real one.
 * It must be a domain that resolves: set VITE_SITE_URL after connecting a custom domain.
 */
export const siteOrigin = (import.meta.env.VITE_SITE_URL || 'https://ortho3trio.vercel.app').replace(/\/+$/, '');
const basePath = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/+$/, '');
export const absolutePath = (path: string) => `${siteOrigin}${basePath}${path}`;

export type SEOProps = {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown[];
  /** Keeps error pages out of search results. */
  noindex?: boolean;
};

const clinicId = `${absolutePath('/')}#clinic`;
const [latitude, longitude] = clinicCoordinates.split(',').map(Number);
// Link previews do not document WebP support, so this one image is a JPEG.
const shareImage = { url: absolutePath('/images/share/ortho3trio-share.jpg'), width: '1200', height: '630' };

export const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  '@id': clinicId,
  name: 'Ortho3Trio',
  description: 'Orthopaedic consultations by three specialists at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.',
  url: absolutePath('/'),
  logo: absolutePath('/apple-touch-icon.png'),
  image: shareImage.url,
  telephone: contact.phoneHref,
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 7, CLC Works Road, Chromepet',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600044',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude, longitude },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '20:00',
  },
  medicalSpecialty: 'https://schema.org/Musculoskeletal',
};

function physicianSchema(name: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${absolutePath(`/specialists/${slug}`)}#physician`,
    name,
    description: `${name} consults at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.`,
    url: absolutePath(`/specialists/${slug}`),
    image: absolutePath(`/images/doctors/${slug}.webp`),
    telephone: contact.phoneHref,
    medicalSpecialty: 'https://schema.org/Musculoskeletal',
    parentOrganization: { '@id': clinicId },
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

/** Only the doctors a page is about: a profile lists one, the general pages list all three. */
function physiciansFor(path: string) {
  const profile = doctors.filter((doctor) => path === `/specialists/${doctor.slug}`);
  if (profile.length) return profile;
  return path === '/' || path === '/about' ? doctors : [];
}

export type HeadTag = { tag: 'meta' | 'link'; key: 'name' | 'property' | 'rel'; id: string; value: string };

/** One list drives both the pre-rendered HTML and client-side navigation, so the two always agree. */
export function headTags({ title, description, path, noindex }: SEOProps): HeadTag[] {
  const meta = (key: 'name' | 'property', id: string, value: string): HeadTag => ({ tag: 'meta', key, id, value });
  const url = absolutePath(path);
  return [
    meta('name', 'description', description),
    meta('name', 'robots', noindex ? 'noindex' : 'index, follow, max-image-preview:large'),
    ...(noindex ? [] : [{ tag: 'link', key: 'rel', id: 'canonical', value: url } as const]),
    meta('property', 'og:site_name', 'Ortho3Trio'),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', shareImage.url),
    meta('property', 'og:image:type', 'image/jpeg'),
    meta('property', 'og:image:width', shareImage.width),
    meta('property', 'og:image:height', shareImage.height),
    meta('property', 'og:image:alt', 'The Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre.'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', shareImage.url),
  ];
}

export function headSchemas({ path, jsonLd = [], noindex }: SEOProps): unknown[] {
  if (noindex) return [];
  return [clinicSchema, ...physiciansFor(path).map((doctor) => physicianSchema(doctor.name, doctor.slug)), ...jsonLd];
}
