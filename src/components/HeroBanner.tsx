import { useEffect, useState } from 'react';
import DesktopHeroBanner from './DesktopHeroBanner';
import MobileLandingHero from './MobileLandingHero';

export default function HeroBanner() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 760px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  return isMobile ? <MobileLandingHero /> : <DesktopHeroBanner />;
}
