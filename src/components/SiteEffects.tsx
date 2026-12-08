import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { contact, getWhatsAppHref } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import { useReducedMotion } from '../motion/useReducedMotion';
import Icon from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

export default function SiteEffects() {
  const location = useLocation();
  const { reducedMotion } = useReducedMotion();
  const [nearFooter, setNearFooter] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        document.documentElement.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, progress))));
        setShowTop(window.scrollY > 600);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.visit-us, .site-footer, .appointment-section, #appointment-form'));
    if (!targets.length || !('IntersectionObserver' in window)) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setNearFooter(visible.size > 0);
    }, { rootMargin: '0px 0px 160px 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [location.pathname]);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return <>
    <div className="scroll-progress" aria-hidden="true" />
    <a className={`floating-whatsapp${nearFooter ? ' is-hidden' : ''}`} href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" aria-label="Message Ortho3Trio on WhatsApp" aria-hidden={nearFooter} tabIndex={nearFooter ? -1 : 0} onClick={() => trackEvent('whatsapp_tap', { placement: 'floating-entry' })}>
      <WhatsAppIcon className="whatsapp-mark" />
      <span className="sr-only">WhatsApp appointment request</span>
    </a>
    <button
      type="button"
      className={`back-to-top${showTop ? ' is-visible' : ''}`}
      aria-label="Back to top"
      aria-hidden={!showTop}
      tabIndex={showTop ? 0 : -1}
      onClick={backToTop}
    >
      <Icon name="arrowDown" className="back-to-top__icon" />
    </button>
    <span className="sr-only">Call Ortho3Trio at {contact.phone}.</span>
  </>;
}
