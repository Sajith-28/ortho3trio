import { useEffect, useState } from 'react';
import DesktopHeroBanner from './DesktopHeroBanner';
import MobileLandingHero from './MobileLandingHero';

export default function HeroBanner() {
  const [isMobile, setIsMobile] = useState(() => !import.meta.env.SSR && window.matchMedia('(max-width: 760px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 760px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  // The pre-rendered page does not know the screen size: include both and let CSS show one.
  if (import.meta.env.SSR) {
    return <>
      <div className="prerender-mobile"><MobileLandingHero /></div>
      <div className="prerender-desktop"><DesktopHeroBanner /></div>
    </>;
  }

  return isMobile ? <MobileLandingHero /> : <DesktopHeroBanner />;
}
