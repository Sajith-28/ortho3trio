import { Link, type LinkProps } from 'react-router-dom';

/**
 * Links to a section of another page without a "#" in the address, so every URL a
 * visitor can copy, share or use in an ad is the plain page URL. App.tsx scrolls to
 * the section; PageTransition reads data-section when it takes over the navigation.
 */
export default function SectionLink({ section, ...props }: LinkProps & { section: string }) {
  return <Link {...props} state={{ section }} data-section={section} />;
}
