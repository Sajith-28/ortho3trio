import { Link } from 'react-router-dom';
import Container from './Container';
import SectionLink from './SectionLink';
import { contact } from '../content/contact';
import { doctorProfiles, serviceCategories } from '../content/site';
import { useReducedMotion } from '../motion/useReducedMotion';
import { trackEvent } from '../motion/analytics';
import brandLogo from '../assets/brand/ortho3trio-logo.png';

export default function SiteFooter() {
  const { reducedMotion, preferenceSource, setReducedMotion, useSystemPreference } = useReducedMotion();

  return <footer className="site-footer" data-header-theme="dark">
    <Container className="footer-top">
      <div className="footer-brand"><Link className="wordmark wordmark-light" to="/" aria-label="Ortho3Trio home"><img className="wordmark-logo" src={brandLogo} alt="Ortho3Trio" /><span className="wordmark-sub">Dr. Rela Institute &amp; Medical Centre</span></Link><p>Orthopaedic consultations in Chromepet, Chennai.</p></div>
      <nav className="footer-column" aria-label="Explore"><span className="footer-label">Explore</span><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of service</Link></nav>
      <nav className="footer-column" aria-label="Specialists"><span className="footer-label">Specialists</span>{doctorProfiles.map((doctor) => <Link key={doctor.slug} to={`/specialists/${doctor.slug}`}>{doctor.name}</Link>)}</nav>
      <nav className="footer-column" aria-label="Services"><span className="footer-label">Services</span>{serviceCategories.map((category) => <Link key={category.slug} to={`/services/${category.slug}`}>{category.name}</Link>)}</nav>
      <div className="footer-column footer-visit"><span className="footer-label">Visit</span><address>{contact.address}</address><span>Clinic hours / {contact.hours}</span><a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'footer' })}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><SectionLink to="/contact" section="clinic-location">View location</SectionLink></div>
    </Container>
    <Container className="footer-bottom">
      <span>Ortho3Trio · Chromepet, Chennai / © {new Date().getFullYear()}</span>
      <div className="footer-motion"><span className="footer-label">Accessibility</span><button className="motion-toggle" type="button" role="switch" aria-label="Reduce motion" aria-checked={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)}><span>Reduce motion</span><span className="motion-switch-track" aria-hidden="true"><span /></span></button><span className="motion-preference-state">{reducedMotion ? 'On' : 'Off'} · {preferenceSource === 'system' ? 'device setting' : 'your setting'}</span>{preferenceSource === 'manual' && <button className="system-motion-button" type="button" onClick={useSystemPreference}>Use device setting</button>}</div>
      <div className="footer-bottom__links"><Link to="/medical-disclaimer">Medical disclaimer</Link><a className="back-top" href="#top">Back to top ↑</a></div>
    </Container>
    <Container className="footer-disclaimer"><p>Information on this site is general and does not replace an examination by a qualified doctor. Outcomes vary by patient.</p></Container>
  </footer>;
}
