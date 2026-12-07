import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import { useReducedMotion } from '../motion/useReducedMotion';
import Icon from './Icon';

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
    <Link className={`floating-whatsapp${nearFooter ? ' is-hidden' : ''}`} to="/contact#appointment-form" aria-label="Request an appointment, then continue in WhatsApp" aria-hidden={nearFooter} tabIndex={nearFooter ? -1 : 0} onClick={() => trackEvent('whatsapp_tap', { placement: 'floating-entry' })}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-4a8.2 8.2 0 1 1 15.1-4.3Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .7.4.7 1 1.3 1.7 1.7.3.2.5.2.7 0l.7-.7c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-2 .6-1-.1-2.2-.6-3.4-1.7-1.5-1.3-2.4-3-2.5-4.1-.1-.8.2-1.3.6-1.7Z" fill="currentColor" />
      </svg>
      <span className="sr-only">WhatsApp appointment request</span>
    </Link>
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
