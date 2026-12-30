import type { SEOProps } from './seo';

/** Build-time only: how the page being pre-rendered hands its head data to entry-server. */
export const renderedHead: { current: SEOProps | null } = { current: null };
