import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import MobileActionBar from './components/MobileActionBar';
import SiteEffects from './components/SiteEffects';
import MotionTestPage from './pages/MotionTestPage';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import { AboutPage, LegalPage, NotFoundPage, ServiceDetailPage, ServicesPage, SpecialistPage } from './pages/ContentPages';
import { MotionRuntimeProvider } from './motion/MotionRuntimeProvider';
import { useMotionRuntime } from './motion/useMotionRuntime';
import { ReducedMotionProvider } from './motion/ReducedMotionProvider';
import PageTransition from './motion/PageTransition';

function AppRoutes() {
  const location = useLocation();
  const { scrollToTop } = useMotionRuntime();
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!location.hash) {
      scrollToTop();
      return;
    }
    const targetId = decodeURIComponent(location.hash.slice(1));
    let attempts = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(targetId);
      attempts += 1;
      if (target) {
        window.clearInterval(timer);
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else if (attempts >= 20) {
        window.clearInterval(timer);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [location.pathname, location.hash, scrollToTop]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('#main-content h1, [data-current-route] h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <main id="main-content" tabIndex={-1}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/specialists/:slug" element={<SpecialistPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/medical-disclaimer" element={<LegalPage kind="medical-disclaimer" />} />
        {import.meta.env.DEV && <Route path="/motion-test" element={<MotionTestPage />} />}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <VisitUsPlaceholder />
    </main>
  );
}

function VisitUsPlaceholder() {
  return null;
}

function AppShell() {
  return (
    <PageTransition>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <AppRoutes />
      <SiteFooter />
      <MobileActionBar />
      <SiteEffects />
    </PageTransition>
  );
}

function App() {
  return (
    <ReducedMotionProvider>
      <MotionRuntimeProvider>
        <AppShell />
      </MotionRuntimeProvider>
    </ReducedMotionProvider>
  );
}

export default App;
