import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contact, getWhatsAppHref } from '../content/contact';
import { doctorProfiles, serviceCategories } from '../content/site';
import { trackEvent } from '../motion/analytics';
import { useMagnetic } from '../motion/useMagnetic';
import brandLogo from '../assets/brand/ortho3trio-logo.png';
import Container from './Container';
import Icon from './Icon';
import PrimaryButton from './PrimaryButton';
import WhatsAppIcon from './WhatsAppIcon';

type DropdownKey = 'about' | 'services';
type NavItem = { number: string; label: string; to: string; dropdown?: DropdownKey };
type DropdownEntry = { key: string; number: string; label: string; detail: string; to: string };

const navItems: NavItem[] = [
  { number: '01', label: 'Home', to: '/' },
  { number: '02', label: 'About', to: '/about', dropdown: 'about' },
  { number: '03', label: 'Services', to: '/services', dropdown: 'services' },
  { number: '04', label: 'Contact', to: '/contact' },
];

const dropdownItems: Record<DropdownKey, DropdownEntry[]> = {
  about: doctorProfiles.map((doctor, index) => ({
    key: doctor.slug,
    number: `0${index + 1}`,
    label: doctor.name,
    detail: doctor.title,
    to: `/specialists/${doctor.slug}`,
  })),
  services: serviceCategories.flatMap((category) => category.procedures.map((service) => ({
    key: service.slug,
    label: service.name,
    detail: category.name,
    to: `/services/${service.slug}`,
  }))).map((service, index) => ({ ...service, number: `0${index + 1}` })),
};

export default function SiteHeader() {
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const appointmentRef = useMagnetic<HTMLAnchorElement>(0.12);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [scrollState, setScrollState] = useState<'top' | 'compact' | 'hidden'>('top');
  const lastInputRef = useRef<'keyboard' | 'pointer'>('pointer');
  const suppressFocusOpenRef = useRef(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Tab' || event.key.startsWith('Arrow')) lastInputRef.current = 'keyboard';
    };
    const onPointerDown = () => { lastInputRef.current = 'pointer'; };
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (event: PointerEvent) => {
      const dropdown = headerRef.current?.querySelector<HTMLElement>(`[data-dropdown="${openDropdown}"]`);
      if (dropdown && !dropdown.contains(event.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openDropdown]);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      setScrollState((current) => {
        if (y <= 8) return 'top';
        if (window.innerWidth <= 900) return 'compact';
        if (delta > 6) return 'hidden';
        if (delta < -6) return 'compact';
        return current === 'top' ? 'compact' : current;
      });
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const getFocusable = () => headerRef.current
      ? Array.from(headerRef.current.querySelectorAll<HTMLElement>('.menu-toggle, #primary-navigation a[href], #primary-navigation button:not(:disabled)'))
        .filter((element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden')
      : [];
    getFocusable()[0]?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      const focusable = getFocusable();
      if (event.key === 'Tab' && focusable.length) {
        if (event.shiftKey && document.activeElement === focusable[0]) {
          event.preventDefault();
          focusable[focusable.length - 1]?.focus();
        } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
          event.preventDefault();
          focusable[0]?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return <>
    <div className="utility-bar">
      <Container className="utility-bar__inner">
        <span>Mon–Sat 9:00 AM–8:00 PM</span>
        <span>Chromepet, Chennai</span>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer">
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </div>
      <header
      id="top"
      ref={headerRef}
      className={`site-header${mobileOpen ? ' menu-open' : ''}${scrollState === 'compact' ? ' is-compact' : ''}${scrollState === 'hidden' && !mobileOpen ? ' is-hidden' : ''}`}
        onPointerDownCapture={() => { lastInputRef.current = 'pointer'; }}
        onKeyDownCapture={(event) => { if (event.key === 'Tab' || event.key.startsWith('Arrow')) lastInputRef.current = 'keyboard'; }}
    >
      <Container className="header-inner">
        <Link className="wordmark" to="/" aria-label="Ortho3Trio home">
          <img className="wordmark-logo" src={brandLogo} alt="Ortho3Trio" width="1012" height="250" />
          <span className="wordmark-sub">Dr. Rela Institute &amp; Medical Centre</span>
        </Link>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-glyph" aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={`primary-nav${mobileOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          <div className="primary-nav__links">
            {navItems.map((item) => {
              const dropdownKey = item.dropdown;
              const isOpen = dropdownKey !== undefined && openDropdown === dropdownKey;
              const isAboutSection = dropdownKey === 'about' && location.pathname.startsWith('/specialists/');
              const navLink = <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive || isAboutSection ? ' is-active' : ''}`}
                aria-expanded={dropdownKey ? isOpen : undefined}
                aria-controls={dropdownKey ? `primary-navigation-${dropdownKey}-menu` : undefined}
                onClick={(event) => {
                  if (dropdownKey && window.matchMedia('(max-width: 900px)').matches && !isOpen) {
                    event.preventDefault();
                    setOpenDropdown(dropdownKey);
                    return;
                  }
                  setMobileOpen(false);
                  setOpenDropdown(null);
                }}
              >
                <span className="nav-index">{item.number}</span>{item.label}
              </NavLink>;

              if (!dropdownKey) return <span className="nav-top-link" key={item.to}>{navLink}</span>;

              const closeDropdown = () => setOpenDropdown((current) => current === dropdownKey ? null : current);
              const onDropdownKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
                if (event.key === 'Escape' && isOpen) {
                  event.preventDefault();
                  event.stopPropagation();
                  suppressFocusOpenRef.current = true;
                  setOpenDropdown(null);
                  document.getElementById(`nav-dropdown-${dropdownKey}-toggle`)?.focus();
                  window.requestAnimationFrame(() => { suppressFocusOpenRef.current = false; });
                } else if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  setOpenDropdown(dropdownKey);
                  window.requestAnimationFrame(() => {
                    headerRef.current?.querySelector<HTMLElement>(`[data-dropdown="${dropdownKey}"] .nav-dropdown__link`)?.focus();
                  });
                }
              };

              return <div
                key={item.to}
                className={`nav-dropdown nav-dropdown--${dropdownKey}${isOpen ? ' is-open' : ''}`}
                data-dropdown={dropdownKey}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpenDropdown(dropdownKey); }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) {
                    setOpenDropdown((current) => current === dropdownKey ? null : current);
                  }
                }}
                onFocusCapture={() => {
                  if (lastInputRef.current === 'keyboard' && !suppressFocusOpenRef.current) setOpenDropdown(dropdownKey);
                }}
                onBlurCapture={(event: FocusEvent<HTMLDivElement>) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setOpenDropdown((current) => current === dropdownKey ? null : current);
                  }
                }}
                onKeyDown={onDropdownKeyDown}
              >
                <div className="nav-dropdown__head">
                  {navLink}
                  <button
                    id={`nav-dropdown-${dropdownKey}-toggle`}
                    className="nav-dropdown__toggle"
                    type="button"
                    aria-label={`${isOpen ? 'Close' : 'Open'} ${item.label} menu`}
                    aria-expanded={isOpen}
                    aria-controls={`primary-navigation-${dropdownKey}-menu`}
                    onClick={closeDropdown}
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="m5 7.5 5 5 5-5" /></svg>
                  </button>
                </div>
                <div
                  id={`primary-navigation-${dropdownKey}-menu`}
                  className="nav-dropdown__menu"
                  aria-label={`${item.label} links`}
                  role="group"
                  aria-hidden={!isOpen}
                >
                  <ul className="nav-dropdown__list">
                    {dropdownItems[dropdownKey].map((entry) => (
                      <li key={entry.key}>
                        <NavLink
                          className={({ isActive }) => `nav-dropdown__link${isActive ? ' is-active' : ''}`}
                          to={entry.to}
                          onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}
                        >
                          <span className="nav-dropdown__number">{entry.number}</span>
                          <span className="nav-dropdown__copy">
                            <span className="nav-dropdown__label">{entry.label}</span>
                            <span className="nav-dropdown__detail">{entry.detail}</span>
                          </span>
                          <Icon name="chevronRight" className="nav-dropdown__arrow" />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>;
            })}
          </div>
          <div className="primary-nav__actions">
            <PrimaryButton ref={appointmentRef} size="compact" className="nav-appointment" to="/contact" onClick={() => setMobileOpen(false)}>
              Book Appointment
            </PrimaryButton>
            <a className="header-phone" href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'header' })}>
              <Icon name="phone" className="header-phone__icon" /><span>{contact.phone}</span>
            </a>
          </div>
          <div className="mobile-menu-actions">
            <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-menu' })}>
              Call
            </a>
            <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-menu' })}>
              <WhatsAppIcon className="whatsapp-mark" /> WhatsApp
            </a>
            <Link to="/#visit-us">Visit us</Link>
          </div>
        </nav>
      </Container>
    </header>
  </>;
}
