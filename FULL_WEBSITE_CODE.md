# Ortho3Trio — Complete Website Source Code

This document contains the exact, complete source code and configuration of every code file in the Ortho3Trio website.

## Table of Contents (73 files)

- `.env.example`
- `.gitignore`
- `eslint.config.js`
- `index.html`
- `package.json`
- `postcss.config.js`
- `public/_redirects`
- `scripts/vite-runner.mjs`
- `src/App.tsx`
- `src/components/AppointmentCard.tsx`
- `src/components/ClinicMapDashboard.tsx`
- `src/components/Container.tsx`
- `src/components/CoordinatedTeam.tsx`
- `src/components/CountUp.tsx`
- `src/components/DoctorPortrait.tsx`
- `src/components/FaqSplit.tsx`
- `src/components/Icon.tsx`
- `src/components/MobileActionBar.tsx`
- `src/components/PatientVoices.tsx`
- `src/components/PracticeImageCarousel.tsx`
- `src/components/PracticeTeamImage.tsx`
- `src/components/PrimaryButton.tsx`
- `src/components/Reveal.tsx`
- `src/components/Section.tsx`
- `src/components/SectionHeader.tsx`
- `src/components/SEO.tsx`
- `src/components/ServiceCard.tsx`
- `src/components/SiteEffects.tsx`
- `src/components/SiteFooter.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/SpecialistGuide.tsx`
- `src/components/SymptomGuide.tsx`
- `src/components/Timeline.tsx`
- `src/components/TrustStrip.tsx`
- `src/components/VisitUsSection.tsx`
- `src/content/appointment.ts`
- `src/content/bodyAreas.ts`
- `src/content/claims.ts`
- `src/content/contact.ts`
- `src/content/patientVoices.ts`
- `src/content/site.ts`
- `src/design/tokens.css`
- `src/main.tsx`
- `src/motion/analytics.ts`
- `src/motion/index.ts`
- `src/motion/MotionRuntimeProvider.tsx`
- `src/motion/PageTransition.tsx`
- `src/motion/pageTransitionContext.ts`
- `src/motion/reducedMotionContext.ts`
- `src/motion/ReducedMotionProvider.tsx`
- `src/motion/runtimeContext.ts`
- `src/motion/tokens.ts`
- `src/motion/useInView.ts`
- `src/motion/useMagnetic.ts`
- `src/motion/useMotionRuntime.ts`
- `src/motion/usePageTransitionMode.ts`
- `src/motion/useReducedMotion.ts`
- `src/motion/useReveal.ts`
- `src/motion/useSplitLines.ts`
- `src/pages/ContactPage.tsx`
- `src/pages/ContentPages.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/HomeSections.tsx`
- `src/pages/MotionTestPage.tsx`
- `src/pages/RoutePlaceholder.tsx`
- `src/styles/home-v2.css`
- `src/styles.css`
- `src/vite-env.d.ts`
- `tailwind.config.js`
- `tools/prepare-brand-assets.py`
- `tools/prepare-landing-banners.py`
- `tsconfig.app.json`
- `tsconfig.json`

## Static & Media Assets (49 binary files, not embedded)

- `Askoh s gavaskar.jpeg`
- `logo rela.jpeg`
- `Modern Orthopaedic Joint Pain Banner.png`
- `Move Better, Live Healthier.png`
- `Ortho 3 Trio Hospital Poster.png`
- `Ortho 3 Trio Medical Team Poster.png`
- `Ortho Trio Hospital Banner.png`
- `Ortho3trio Medical Banner (1).png`
- `Orthopaedic Care and Joint Innovation-1.png`
- `Orthopaedic Knee Examination Banner.png`
- `Ortho³Trio Hospital Promotional Poster.png`
- `Parthasarathy.jpeg`
- `prakash ayyadurai image.png`
- `public/apple-touch-icon.png`
- `public/favicon.png`
- `public/images/doctors/ashok-s-gavaskar.webp`
- `public/images/doctors/parthasarathy-srinivasan.webp`
- `public/images/doctors/prakash-ayyadurai.webp`
- `public/images/landing/joint-pain-banner-1200.webp`
- `public/images/landing/joint-pain-banner-800.webp`
- `public/images/landing/joint-pain-banner.webp`
- `public/images/landing/knee-examination-banner-1200.webp`
- `public/images/landing/knee-examination-banner-800.webp`
- `public/images/landing/knee-examination-banner.webp`
- `public/images/landing/team-banner-1200.webp`
- `public/images/landing/team-banner-800.webp`
- `public/images/landing/team-banner.webp`
- `public/images/practice/ortho3trio-team-portrait-480.webp`
- `public/images/practice/ortho3trio-team-portrait-900.webp`
- `public/images/practice/ortho3trio-team-wide-1200.webp`
- `public/images/practice/ortho3trio-team-wide-640.webp`
- `public/images/services/complex-orthopaedics-800.webp`
- `public/images/services/complex-orthopaedics.webp`
- `public/images/services/joint-replacement-trauma-800.webp`
- `public/images/services/joint-replacement-trauma.webp`
- `public/images/services/minimally-invasive-spine-surgery-800.webp`
- `public/images/services/minimally-invasive-spine-surgery.webp`
- `public/images/services/orthopaedic-consultation-800.webp`
- `public/images/services/orthopaedic-consultation.webp`
- `public/images/services/spine-care-surgery-800.webp`
- `public/images/services/spine-care-surgery.webp`
- `public/images/services/sports-injury-arthroscopy-800.webp`
- `public/images/services/sports-injury-arthroscopy.webp`
- `public/images/services/synthetic-ligament-surgery-800.webp`
- `public/images/services/synthetic-ligament-surgery.webp`
- `Rela Institute Ortho3trio Medical Banner.png`
- `rela.jpeg`
- `src/assets/brand/ortho3trio-logo-on-dark.png`
- `src/assets/brand/ortho3trio-logo.png`

---

## `.env.example`

```dotenv
VITE_BASE_PATH=/
VITE_SITE_URL=https://ortho3trio.com
# Optional appointment and newsletter POST endpoint. Leave blank in local development.
VITE_FORM_ENDPOINT=
# Optional analytics measurement ID. No tracking is sent when unset.
VITE_ANALYTICS_ID=
```

## `.gitignore`

```text
node_modules/
dist/
.npm-cache/
*.tsbuildinfo
.DS_Store
```

## `eslint.config.js`

```js
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.es2020 } },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
);
```

## `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#EAF3EF" />
    <link rel="preload" as="image" href="%BASE_URL%images/landing/team-banner-800.webp" imagesrcset="%BASE_URL%images/landing/team-banner-800.webp 800w, %BASE_URL%images/landing/team-banner-1200.webp 1200w, %BASE_URL%images/landing/team-banner.webp 1600w" imagesizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 560px, 560px" fetchpriority="high" />
    <link rel="icon" type="image/png" sizes="128x128" href="%BASE_URL%favicon.png" />
    <link rel="apple-touch-icon" href="%BASE_URL%apple-touch-icon.png" />
    <meta name="description" content="Orthopaedic consultations with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai." />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Ortho3Trio | Orthopaedic care, Chromepet" />
    <meta property="og:description" content="Orthopaedic consultations with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai." />
    <meta property="og:image" content="%BASE_URL%images/practice/ortho3trio-team-wide-1200.webp" />
    <meta property="og:image:alt" content="The Ortho3Trio surgeons at Dr. Rela Institute &amp; Medical Centre." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Ortho3Trio | Orthopaedic care, Chromepet" />
    <meta name="twitter:description" content="Orthopaedic consultations with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai." />
    <title>Ortho3Trio | Orthopaedic care, Chromepet</title>
  </head>
  <body>
    <div id="root"></div>
    <script>
      try {
        var savedRoute = sessionStorage.getItem('ortho3trio:gh-pages-route');
        if (savedRoute) {
          sessionStorage.removeItem('ortho3trio:gh-pages-route');
          history.replaceState(null, '', savedRoute);
        }
      } catch (error) { /* Session storage may be disabled. */ }
    </script>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## `package.json`

```json
{
  "name": "ortho3trio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node scripts/vite-runner.mjs dev",
    "build": "tsc -b && node scripts/vite-runner.mjs build",
    "preview": "node scripts/vite-runner.mjs preview",
    "lint": "eslint ."
  },
  "dependencies": {
    "@fontsource/montserrat": "^5.3.0",
    "framer-motion": "^11.11.17",
    "gsap": "^3.12.5",
    "lenis": "^1.1.18",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.15.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.14",
    "globals": "^15.12.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "typescript": "~5.6.3",
    "typescript-eslint": "^8.16.0",
    "vite": "^5.4.11"
  }
}
```

## `postcss.config.js`

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## `public/_redirects`

```text
/* /index.html 200
```

## `scripts/vite-runner.mjs`

```js
import { build, loadEnv, preview } from 'vite';

function routeArtifacts(basePath, siteUrl) {
  const routes = [
    '/', '/about', '/services', '/contact',
    '/specialists/prakash-ayyadurai', '/specialists/parthasarathy-srinivasan', '/specialists/ashok-s-gavaskar',
    '/services/sports-injury-arthroscopy', '/services/synthetic-ligament-surgery',
    '/services/spine-care-surgery', '/services/minimally-invasive-spine-surgery',
    '/services/joint-replacement-trauma', '/services/complex-orthopaedics',
    '/privacy', '/terms', '/medical-disclaimer',
  ];
  const canonicalBase = `${siteUrl.replace(/\/+$/, '')}${basePath}`;

  return {
    name: 'ortho3trio-route-artifacts',
    apply: 'build',
    generateBundle() {
      const fallback = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ortho3Trio</title></head><body><script>try{var route=location.pathname+location.search+location.hash;var base=${JSON.stringify(basePath)};if(route.indexOf(base)===0&&route!==base){sessionStorage.setItem("ortho3trio:gh-pages-route",route)}location.replace(base)}catch(e){location.replace(${JSON.stringify(basePath)})}</script></body></html>`;
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((route) => `<url><loc>${canonicalBase}${route.replace(/^\//, '')}</loc></url>`).join('')}</urlset>`;
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl.replace(/\/+$/, '')}${basePath}sitemap.xml\n`;
      this.emitFile({ type: 'asset', fileName: '404.html', source: fallback });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
    },
  };
}

async function makeConfig(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const requestedBase = env.VITE_BASE_PATH?.trim() || '/';
  const base = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
  const siteUrl = env.VITE_SITE_URL?.trim() || 'https://ortho3trio.com';

  return {
    configFile: false,
    root: process.cwd(),
    mode,
    base,
    plugins: [routeArtifacts(base, siteUrl)],
  };
}

const command = process.argv[2] || 'dev';
const config = await makeConfig('production');

if (command === 'build') {
  await build(config);
} else if (command === 'preview') {
  const server = await preview(config);
  server.printUrls();
} else {
  await build(config);
  const server = await preview(config);
  server.printUrls();
}
```

## `src/App.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import MobileActionBar from './components/MobileActionBar';
import MotionTestPage from './pages/MotionTestPage';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import { AboutPage, LegalPage, NotFoundPage, ServiceDetailPage, ServicesPage, SpecialistPage } from './pages/ContentPages';
import SiteEffects from './components/SiteEffects';
import { MotionRuntimeProvider } from './motion/MotionRuntimeProvider';
import { useMotionRuntime } from './motion/useMotionRuntime';
import { ReducedMotionProvider } from './motion/ReducedMotionProvider';
import PageTransition from './motion/PageTransition';
import { usePageTransitionMode } from './motion/usePageTransitionMode';
import VisitUsSection from './components/VisitUsSection';

function AppRoutes() {
  const location = useLocation();
  const { reducedMotion } = useMotionRuntime();
  const { supportsViewTransitions } = usePageTransitionMode();
  const routeMotion = reducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.12 } }
    : supportsViewTransitions
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0 } }
      : { initial: { opacity: 0, y: 5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -3 }, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <main id="main-content" tabIndex={-1}>
      <AnimatePresence initial={false} mode="wait">
        <motion.div key={location.pathname} className="route-shell" data-current-route={location.pathname} {...routeMotion}>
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
        </motion.div>
      </AnimatePresence>
      <VisitUsSection />
    </main>
  );
}

function AppShell() {
  const location = useLocation();
  const { scrollToTop } = useMotionRuntime();
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    setMobileOpen(false);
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
      const heading = document.querySelector<HTMLElement>('.route-shell h1');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <PageTransition>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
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
```

## `src/components/AppointmentCard.tsx`

```tsx
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { appointmentTimeSlots, clinicOpeningStatus, isOpenDay, todayInKolkata } from '../content/appointment';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Container from './Container';
import Icon from './Icon';
import Section from './Section';

type FormErrors = { name?: string; phone?: string; concern?: string; date?: string; time?: string; consent?: string };
type FormStatus = 'idle' | 'sending' | 'success' | 'error';
const clean = (value: string, limit: number) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, limit);

export default function AppointmentCard() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const submitting = useRef(false);
  const [openStatus, setOpenStatus] = useState(() => clinicOpeningStatus());
  const minDate = todayInKolkata();

  useEffect(() => {
    const update = () => setOpenStatus(clinicOpeningStatus());
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get('website') ?? '').trim()) return;
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const digits = phone.replace(/\D/g, '');
    const concern = String(data.get('concern') ?? '').trim();
    const preferredDate = String(data.get('preferredDate') ?? '').trim();
    const preferredTime = String(data.get('preferredTime') ?? '').trim();
    const consent = data.get('consent') === 'yes';
    const nextErrors: FormErrors = {};
    if (name.length < 2) nextErrors.name = 'Enter your full name.';
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) nextErrors.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
    if (!concern) nextErrors.concern = 'Choose an area, or select “Not sure”.';
    if (preferredDate && (preferredDate < minDate || !isOpenDay(preferredDate))) nextErrors.date = 'Choose a current or future Monday–Saturday date.';
    if (preferredTime && !appointmentTimeSlots.includes(preferredTime as (typeof appointmentTimeSlots)[number])) nextErrors.time = 'Choose one of the listed clinic time slots.';
    if (!consent) nextErrors.consent = 'Please agree to be contacted about this enquiry.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const payload = { name: clean(name, 100), phone: clean(phone, 30), concern, preferredDate, preferredTime, consent };
    const message = [
      'Hello, I would like to request an appointment with Ortho3Trio.',
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Area of concern: ${concern}`,
      preferredDate ? `Preferred date: ${preferredDate}` : '',
      preferredTime ? `Preferred time: ${preferredTime}` : '',
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${contact.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setStatus('sending');
    submitting.current = true;
    setNotice('');
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Request failed');
        setStatus('success');
        setNotice('Thank you. The clinic team has received your request and will call you during working hours.');
      } else {
        setStatus('success');
        setNotice('Your appointment message is ready in WhatsApp. Review it there and press Send to contact the clinic.');
        window.open(url, '_blank', 'noopener,noreferrer');
        trackEvent('whatsapp_tap', { placement: 'quick-appointment' });
      }
      form.reset();
      trackEvent('form_submit', { status: endpoint ? 'success' : 'whatsapp' });
    } catch {
      setStatus('error');
      setNotice('We could not submit the request. You can still review and send the details in WhatsApp.');
      trackEvent('form_submit', { status: 'error' });
    } finally {
      submitting.current = false;
    }
  };

  return <Section spacing="standard" className="appointment-section" aria-labelledby="appointment-title" data-header-theme="dark">
    <Container>
      <div className="appointment-card">
        <div className="appointment-card__info">
          <p className="eyebrow">Appointments / Chromepet</p>
          <h2 id="appointment-title">Talk with the clinic team.</h2>
          <p className="appointment-card__intro">Call the clinic or send an appointment request. The team will call you to confirm during working hours.</p>
          <div className="appointment-card__contacts">
            <a href={`tel:${contact.phoneHref}`}><Icon name="phone" /><span><small>Call</small><strong>{contact.phone}</strong></span></a>
            <a href={`https://wa.me/${contact.phoneHref.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"><Icon name="message" /><span><small>WhatsApp</small><strong>Message the clinic</strong></span></a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer"><Icon name="pin" /><span><small>Visit</small><strong>No. 7, CLC Works Road</strong></span></a>
          </div>
          <div className="appointment-card__hours"><Icon name="clock" /><span>Mon–Sat / 9:00 AM–8:00 PM</span><span className={`appointment-card__open${openStatus.startsWith('Open') ? ' is-open' : ''}`}><i />{openStatus}<small>IST</small></span></div>
          <p className="appointment-card__note">We confirm appointment requests during working hours.</p>
        </div>
        <div className="appointment-card__form-wrap">
          <form className="quick-request" data-status={status} onSubmit={submit} noValidate>
            <div className="quick-request__heading"><p className="eyebrow">Quick request</p><p>Fields marked * are required.</p></div>
            <div className="quick-request__fields">
              <div className="quick-request__field"><label htmlFor="quick-name">Full name <b>*</b></label><input id="quick-name" name="name" autoComplete="name" maxLength={100} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'quick-name-error' : undefined} />{errors.name && <span className="quick-request__error" id="quick-name-error" role="alert">{errors.name}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-phone">Phone <b>*</b></label><input id="quick-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={16} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'quick-phone-error' : undefined} />{errors.phone && <span className="quick-request__error" id="quick-phone-error" role="alert">{errors.phone}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-concern">Area of concern <b>*</b></label><select id="quick-concern" name="concern" defaultValue="" required aria-invalid={Boolean(errors.concern)} aria-describedby={errors.concern ? 'quick-concern-error' : undefined}><option value="" disabled>Select an area</option><option>Spine</option><option>Shoulder</option><option>Hip</option><option>Knee</option><option>Ankle / foot</option><option>Not sure</option></select>{errors.concern && <span className="quick-request__error" id="quick-concern-error" role="alert">{errors.concern}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-date">Preferred date <small>Optional · Mon–Sat</small></label><input id="quick-date" name="preferredDate" type="date" min={minDate} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'quick-date-error' : undefined} />{errors.date && <span className="quick-request__error" id="quick-date-error" role="alert">{errors.date}</span>}</div>
              <div className="quick-request__field"><label htmlFor="quick-time">Preferred time <small>Optional</small></label><select id="quick-time" name="preferredTime" defaultValue="" aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'quick-time-error' : undefined}><option value="">Select a time slot</option>{appointmentTimeSlots.map((slot) => <option key={slot}>{slot}</option>)}</select>{errors.time && <span className="quick-request__error" id="quick-time-error" role="alert">{errors.time}</span>}</div>
            </div>
            <label className="honeypot" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            <label className="quick-request__consent"><input type="checkbox" name="consent" value="yes" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'quick-consent-error' : undefined} /><span>I agree to be contacted about this appointment enquiry. See the <Link to="/privacy">privacy policy</Link>.</span></label>
            {errors.consent && <span className="quick-request__error" id="quick-consent-error" role="alert">{errors.consent}</span>}
            {notice && <p className={`quick-request__status${status === 'error' ? ' is-error' : ''}`} role="status" aria-live="polite">{status === 'success' && <Icon name="check" />}{notice}</p>}
            {status === 'error' && whatsappUrl && <a className="quick-request__whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Continue in WhatsApp <Icon name="arrow" /></a>}
            <button className="quick-request__submit" type="submit" disabled={status === 'sending'} data-status={status}>
              <span className="quick-request__submit-label">{status === 'sending' ? 'Sending request…' : status === 'success' ? 'Send another request' : 'Request an appointment'}</span>
              <Icon name={status === 'sending' ? 'loader' : status === 'success' ? 'check' : 'arrow'} className={status === 'sending' ? 'is-spinning' : undefined} />
            </button>
            <p className="quick-request__full-link">Prefer the full form? <Link to="/contact#appointment-form">Open contact page</Link></p>
          </form>
        </div>
      </div>
    </Container>
  </Section>;
}
```

## `src/components/ClinicMapDashboard.tsx`

```tsx
import { contact } from '../content/contact';

const clinicName = 'Dr. Rela Institute & Medical Centre';
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(`${clinicName}, ${contact.address}`)}&z=15&output=embed`;
const mapTitle = `${clinicName}, ${contact.address} map`;

export default function ClinicMapDashboard() {
  return <div className="clinic-map-dashboard">
    <iframe
      className="clinic-map-dashboard__map"
      src={mapEmbed}
      title={mapTitle}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>;
}
```

## `src/components/Container.tsx`

```tsx
import type { ElementType, HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
};

export default function Container({ as: Tag = 'div', className = '', ...props }: Props) {
  return <Tag className={`container${className ? ` ${className}` : ''}`} {...props} />;
}
```

## `src/components/CoordinatedTeam.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorProfiles } from '../content/site';
import { useReducedMotion } from '../motion/useReducedMotion';
import Container from './Container';
import DoctorPortrait from './DoctorPortrait';
import Icon from './Icon';
import Section from './Section';

const steps = [
  { icon: 'care', title: 'Start with the concern', description: 'Start by understanding whether the concern relates to the spine, a ligament or a joint.' },
  { icon: 'joint', title: 'Meet the right surgeon', description: 'The clinic team can direct your enquiry to the relevant specialist.' },
  { icon: 'clipboard', title: 'Review together', description: 'When concerns overlap, the team can review a case together.' },
] as const;

export default function CoordinatedTeam() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const [diagramVisible, setDiagramVisible] = useState(false);
  const { reducedMotion } = useReducedMotion();

  useEffect(() => {
    const node = diagramRef.current;
    if (!node || reducedMotion || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setDiagramVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return <Section spacing="standard" className="coordinated-team" aria-labelledby="coordinated-team-title">
    <Container>
      <div className="coordinated-team__feature">
        <div className="coordinated-team__copy">
          <p className="eyebrow">One coordinated team</p>
          <h2 id="coordinated-team-title">One team.<br /><span>One plan.</span></h2>
          <p>Ortho3Trio brings together specialists in spine care, arthroscopy and sports medicine, and joint replacement and trauma. When a concern overlaps, the team can review the case together.</p>
          <Link className="text-link" to="/about">About the practice <span aria-hidden="true">↗</span></Link>
        </div>
        <div ref={diagramRef} className={`care-diagram${diagramVisible || reducedMotion ? ' is-visible' : ''}`} aria-label="Three orthopaedic specialists connected through a joint case review">
          <svg className="care-diagram__connections" viewBox="0 0 600 340" preserveAspectRatio="none" aria-hidden="true">
            <path d="M105 88 C118 159 215 186 300 228" />
            <path d="M300 88 L300 222" />
            <path d="M495 88 C482 159 385 186 300 228" />
          </svg>
          {doctorProfiles.map((doctor, index) => <div className={`care-diagram__doctor care-diagram__doctor--${index + 1}`} key={doctor.slug}>
            <DoctorPortrait className="care-diagram__portrait" doctor={doctor} />
            <span className="care-diagram__doctor-name">{doctor.name.replace('Dr. ', 'Dr. ')}</span>
            <span className="care-diagram__doctor-focus">{doctor.title}</span>
          </div>)}
          <div className="care-diagram__center"><Icon name="joint" /><strong>Joint case<br />review</strong><span>When concerns overlap</span></div>
        </div>
      </div>
      <ol className="coordinated-steps">
        {steps.map((step, index) => <li className="coordinated-steps__item" key={step.title}>
          <div className="coordinated-steps__marker"><Icon name={step.icon} /><span>0{index + 1}</span></div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>)}
      </ol>
    </Container>
  </Section>;
}
```

## `src/components/CountUp.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';

type Props = {
  value: string;
  duration?: number;
  className?: string;
};

/**
 * CountUp — animates the numeric part of a claim string ("7,000+", "35+").
 * Starts from a proportional non-zero baseline and renders the final figure
 * immediately for single-digit figures and reduced-motion users.
 */
export default function CountUp({ value, duration = 1.2, className }: Props) {
  const { reducedMotion } = useReducedMotion();
  const match = /^([±–—]?)([\d.,]+)(.*)$/.exec(value.trim());
  const prefix = match?.[1] ?? '';
  const rawNumber = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = Number(rawNumber.replace(/,/g, ''));
  const animatable = match !== null && Number.isFinite(target) && target >= 10;
  const baseline = animatable ? Math.max(1, Math.round(target * 0.7)) : target;
  const [display, setDisplay] = useState(rawNumber);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!animatable || reducedMotion) return;
    const startedAt = performance.now();
    const span = target - baseline;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(baseline + span * eased);
      setDisplay(progress >= 1 ? rawNumber : current.toLocaleString('en-IN'));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [animatable, baseline, duration, rawNumber, reducedMotion, target]);

  const activeNumber = !animatable || reducedMotion ? rawNumber : display;
  const shown = match !== null ? `${prefix}${activeNumber}${suffix}` : value;
  return <strong className={className}>{shown}</strong>;
}
```

## `src/components/DoctorPortrait.tsx`

```tsx
import type { doctorProfiles } from '../content/site';

type Doctor = (typeof doctorProfiles)[number];

type Props = {
  doctor: Doctor;
  className: string;
};

export default function DoctorPortrait({ doctor, className }: Props) {
  return (
    <figure className={className}>
      <img
        src={doctor.image}
        alt={doctor.imageAlt}
        width="900"
        height="1125"
        loading="lazy"
        decoding="async"
        style={{ objectPosition: doctor.imagePosition }}
      />
    </figure>
  );
}
```

## `src/components/FaqSplit.tsx`

```tsx
import { useState } from 'react';
import { faqs } from '../content/site';
import { contact } from '../content/contact';
import Container from './Container';
import Icon from './Icon';
import Section from './Section';

const whatsapp = 'https://wa.me/919444853737?text=Hello%2C%20I%27d%20like%20to%20ask%20a%20question%20about%20booking%20a%20consultation.';

export default function FaqSplit() {
  const [open, setOpen] = useState<number | null>(0);
  return <Section spacing="standard" className="faq-split" aria-labelledby="faq-split-title">
    <Container className="faq-split__layout">
      <div className="faq-split__intro">
        <p className="eyebrow">Common questions</p>
        <h2 id="faq-split-title">Before you book.</h2>
        <p>General information to help you prepare for a conversation with the clinic.</p>
        <aside className="faq-split__contact">
          <span className="faq-split__contact-icon"><Icon name="message" /></span>
          <div><strong>Still unsure?</strong><span>Call or WhatsApp the clinic.</span></div>
          <a href={`tel:${contact.phoneHref}`} aria-label={`Call ${contact.phone}`}><Icon name="phone" /><span>{contact.phone}</span></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="message" /><span>WhatsApp the clinic</span></a>
        </aside>
      </div>
      <div className="faq-split__list" data-count={faqs.length}>
        {faqs.map((faq, index) => <article
          className={`faq-split__item${open === index ? ' is-open' : ''}`}
          key={faq.question}
          style={{ transitionDelay: open === null || open === index ? '0ms' : undefined }}
        >
          <h3><button type="button" aria-expanded={open === index} aria-controls={`faq-split-answer-${index}`} id={`faq-split-question-${index}`} onClick={() => setOpen((current) => current === index ? null : index)}>
            <span className="faq-split__index">0{index + 1}</span><span>{faq.question}</span><i aria-hidden="true" />
          </button></h3>
          <div className="faq-split__answer" id={`faq-split-answer-${index}`} role="region" aria-labelledby={`faq-split-question-${index}`} aria-hidden={open !== index}><div><p>{faq.answer}</p></div></div>
        </article>)}
      </div>
    </Container>
  </Section>;
}
```

## `src/components/Icon.tsx`

```tsx
import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'arrow' | 'arrowDown' | 'chevronLeft' | 'chevronRight' | 'play' | 'pause'
  | 'phone' | 'message' | 'pin' | 'clock' | 'calendar'
  | 'spine' | 'shoulder' | 'hip' | 'knee' | 'ankle'
  | 'sport' | 'joint' | 'care' | 'clipboard' | 'scan' | 'recovery'
  | 'check' | 'loader';

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
  arrowDown: <><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></>,
  chevronLeft: <path d="m15 6-6 6 6 6"/>,
  chevronRight: <path d="m9 6 6 6-6 6"/>,
  play: <path d="M8 6v12l10-6-10-6Z" fill="currentColor" stroke="none"/>,
  pause: <><rect x="7" y="6" width="3.5" height="12" rx="0.5" fill="currentColor" stroke="none"/><rect x="13.5" y="6" width="3.5" height="12" rx="0.5" fill="currentColor" stroke="none"/></>,
  phone: <path d="M7 3h3l2 5-2 1.5a14 14 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z"/>,
  message: <><path d="M20 11.5a7.5 7.5 0 0 1-11 6.7L4 20l1.3-4A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .7.4.7 1 1.3 1.7 1.7.3.2.5.2.7 0l.7-.7c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-2 .6-1-.1-2.2-.6-3.4-1.7-1.5-1.3-2.4-3-2.5-4.1-.1-.8.2-1.3.6-1.7Z"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="1"/><path d="M8 3v4M16 3v4M4 9h16"/></>,
  spine: <><path d="M12 3v18"/><path d="M9 5h6M8 8h8M9 11h6M8 14h8M9 17h6M10 20h4"/><circle cx="12" cy="8" r="1"/><circle cx="12" cy="14" r="1"/></>,
  shoulder: <><path d="M5 18c1-5 2-9 6-11 2-1 4-1 6 0 2 1 3 3 3 5"/><circle cx="16" cy="13" r="3"/><path d="M7 17h4"/></>,
  hip: <><path d="M8 4c1 4 1 6-1 9-1 2 0 5 2 7M16 4c-1 4-1 6 1 9 1 2 0 5-2 7"/><circle cx="12" cy="13" r="3"/></>,
  knee: <><path d="M8 3c2 4 1 6-1 8s-2 5 0 10M16 3c-2 4-1 6 1 8s2 5 0 10"/><circle cx="12" cy="12" r="3"/></>,
  ankle: <><path d="M9 3v10c0 2 1 3 3 4l4 2h-9c-1 0-2-1-2-2v-1c0-1 1-2 2-2h2"/><circle cx="12" cy="14" r="2"/></>,
  sport: <><path d="M7 4h10l3 5-4 4v7H8v-7L4 9l3-5Z"/><path d="m9 9 3 2 3-2"/></>,
  joint: <><circle cx="12" cy="12" r="3"/><path d="M12 3v6m0 6v6m9-9h-6m-6 0H3"/><circle cx="12" cy="3" r="1"/><circle cx="21" cy="12" r="1"/><circle cx="12" cy="21" r="1"/><circle cx="3" cy="12" r="1"/></>,
  care: <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="M8 12h2l1.2-2.5 2 5 1.2-2.5H17"/></>,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="1"/><path d="M9 5V3h6v2M8 10h8M8 14h8M8 18h5"/></>,
  scan: <><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M7 12h10M9 9v6m6-6v6"/></>,
  recovery: <><path d="M4 13a8 8 0 0 0 14 4l2-2"/><path d="M20 9A8 8 0 0 0 6 5L4 7"/><path d="M16 15h4v4M4 5v4h4"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  loader: <><circle cx="12" cy="12" r="9" strokeDasharray="42 14"/><path d="M12 3a9 9 0 0 1 9 9"/></>,
};

type Props = SVGProps<SVGSVGElement> & { name: IconName };

export default function Icon({ name, ...props }: Props) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
```

## `src/components/MobileActionBar.tsx`

```tsx
import { Link } from 'react-router-dom';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import Icon from './Icon';

const whatsapp = 'https://wa.me/919444853737?text=Hello%2C%20I%27d%20like%20to%20book%20a%20consultation%20at%20Ortho3Trio.';

export default function MobileActionBar() {
  return <nav className="mobile-action-bar" aria-label="Quick contact actions">
    <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-bar' })}><Icon name="phone" />Call</a>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-bar' })}><Icon name="message" />WhatsApp</a>
    <Link to="/contact#appointment-form"><Icon name="calendar" />Book</Link>
  </nav>;
}
```

## `src/components/PatientVoices.tsx`

```tsx
import { patientVoices } from '../content/patientVoices';
import { claims } from '../content/claims';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function PatientVoices() {
  const approvedVoices = patientVoices.filter((voice) => voice.consentGiven && voice.clinicApproved && voice.reviewUrl && claims.some((claim) => claim.id === voice.claimId && claim.verified));
  if (!approvedVoices.length) return null;

  return <Section spacing="standard" className="patient-voices" aria-labelledby="patient-voices-title">
    <Container>
      <SectionHeader eyebrow="Patient voices" title="Experiences shared with permission." id="patient-voices-title" description="Individual experiences vary. Outcomes vary by patient." />
      <div className="patient-voices__list">{approvedVoices.map((voice) => <blockquote key={voice.claimId}>
        <p>“{voice.quote}”</p>
        <footer><cite>{voice.attribution}</cite><a href={voice.reviewUrl} target="_blank" rel="noopener noreferrer">View original review ↗</a></footer>
      </blockquote>)}</div>
    </Container>
  </Section>;
}
```

## `src/components/PracticeImageCarousel.tsx`

```tsx
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import Icon from './Icon';

const base = `${import.meta.env.BASE_URL}images/landing/`;
const slides = [
  { image: 'team-banner.webp', alt: 'The Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre.', imageClass: 'team' },
  { image: 'joint-pain-banner.webp', alt: 'A person holding their knee, with illustrations highlighting common joint and spine pain.', imageClass: 'joint-pain' },
  { image: 'knee-examination-banner.webp', alt: 'A clinician examining a patient’s knee, with joint illustrations alongside.', imageClass: 'knee-examination' },
] as const;

type Props = {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
  reducedMotion?: boolean;
};

type ControlsProps = Props & {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocusCapture: () => void;
  onBlurCapture: (event: FocusEvent<HTMLDivElement>) => void;
};

function PracticeCarouselControls({
  activeIndex,
  onActiveIndexChange,
  paused,
  onPausedChange,
  reducedMotion = false,
  onMouseEnter,
  onMouseLeave,
  onFocusCapture,
  onBlurCapture,
}: ControlsProps) {
  const show = (index: number) => onActiveIndexChange((index + slides.length) % slides.length);

  return (
    <div
      className="practice-carousel-controls"
      role="group"
      aria-label="Banner image controls"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onFocusCapture}
      onBlurCapture={onBlurCapture}
    >
      <button
        type="button"
        className="practice-carousel-controls__nav"
        onClick={() => show(activeIndex - 1)}
        aria-label="Previous banner image"
      >
        <Icon name="chevronLeft" className="practice-carousel-controls__icon" />
      </button>
      <div className="practice-carousel-controls__dots" role="group" aria-label="Choose a banner image">
        {slides.map((slide, index) => (
          <button
            type="button"
            className={activeIndex === index ? 'is-active' : undefined}
            key={slide.image}
            aria-label={`Show image ${index + 1} of ${slides.length}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => show(index)}
          />
        ))}
      </div>
      <button
        type="button"
        className="practice-carousel-controls__nav"
        onClick={() => show(activeIndex + 1)}
        aria-label="Next banner image"
      >
        <Icon name="chevronRight" className="practice-carousel-controls__icon" />
      </button>
      {!reducedMotion && (
        <button
          className="practice-carousel-controls__pause"
          type="button"
          onClick={() => onPausedChange(!paused)}
          aria-label={paused ? 'Resume automatic banner rotation' : 'Pause automatic banner rotation'}
          aria-pressed={paused}
          data-autoplay-running={!paused}
        >
          <Icon name={paused ? 'play' : 'pause'} className="practice-carousel-controls__icon" />
        </button>
      )}
      <span className="practice-carousel-controls__count" aria-live="polite">
        {`0${activeIndex + 1}`}
        <span aria-hidden="true"> / </span>
        {`0${slides.length}`}
      </span>
    </div>
  );
}

export default function PracticeImageCarousel({ activeIndex, onActiveIndexChange, paused, onPausedChange }: Props) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [stageHovered, setStageHovered] = useState(false);
  const [controlsHovered, setControlsHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const { reducedMotion } = useReducedMotion();

  const goTo = (index: number) => {
    const next = (index + slides.length) % slides.length;
    const delta = next - activeIndex;
    setDirection(delta === 0 ? 1 : ((delta + slides.length) % slides.length <= slides.length / 2 ? 1 : -1));
    onActiveIndexChange(next);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!carouselRef.current?.contains(event.relatedTarget as Node | null)) {
      setFocused(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activeIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activeIndex + 1); }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || reducedMotion) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
  };

  useEffect(() => {
    if (stageHovered || controlsHovered || focused || paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      onActiveIndexChange((activeIndex + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [activeIndex, stageHovered, controlsHovered, focused, onActiveIndexChange, paused, reducedMotion]);

  return (
    <div
      ref={carouselRef}
      className={`practice-carousel${reducedMotion ? ' is-reduced' : ''}`}
      data-direction={direction > 0 ? 'forward' : 'back'}
      aria-label="Ortho3Trio banner images"
      aria-roledescription="carousel"
      role="group"
    >
      <div
        className="home-hero__photo-area practice-carousel__stage"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onMouseEnter={() => setStageHovered(true)}
        onMouseLeave={() => setStageHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={handleBlur}
      >
        {slides.map((item, index) => (
          <div
            key={item.image}
            className={`practice-carousel__slide${index === activeIndex ? ' is-active' : ''}${index === (activeIndex + 1) % slides.length ? ' is-next' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={index !== activeIndex}
          >
            <img
              className={`practice-carousel__image practice-carousel__image--${item.imageClass}`}
              src={`${base}${item.image}`}
              srcSet={`${base}${item.image.replace('.webp', '-800.webp')} 800w, ${base}${item.image.replace('.webp', '-1200.webp')} 1200w, ${base}${item.image} 1600w`}
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 560px, 560px"
              alt={index === activeIndex ? item.alt : ''}
              width="1600"
              height="900"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>
      <PracticeCarouselControls
        activeIndex={activeIndex}
        onActiveIndexChange={goTo}
        paused={paused}
        onPausedChange={onPausedChange}
        reducedMotion={reducedMotion}
        onMouseEnter={() => setControlsHovered(true)}
        onMouseLeave={() => setControlsHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={handleBlur}
      />
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`Slide ${activeIndex + 1} of ${slides.length}: ${slides[activeIndex].alt}`}
      </p>
    </div>
  );
}
```

## `src/components/PracticeTeamImage.tsx`

```tsx
type Props = {
  alt: string;
  className?: string;
  priority?: boolean;
};

export default function PracticeTeamImage({ alt, className, priority = false }: Props) {
  const base = `${import.meta.env.BASE_URL}images/practice/`;
  const wide640 = `${base}ortho3trio-team-wide-640.webp`;
  const wide1200 = `${base}ortho3trio-team-wide-1200.webp`;
  const portrait480 = `${base}ortho3trio-team-portrait-480.webp`;
  const portrait900 = `${base}ortho3trio-team-portrait-900.webp`;

  return (
    <picture className={className}>
      <source
        media="(max-width: 900px)"
        type="image/webp"
        srcSet={`${portrait480} 480w, ${portrait900} 900w`}
        sizes="100vw"
      />
      <img
        src={wide1200}
        srcSet={`${wide640} 640w, ${wide1200} 1200w`}
        sizes="(max-width: 900px) 100vw, 50vw"
        width="1200"
        height="900"
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
```

## `src/components/PrimaryButton.tsx`

```tsx
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type BaseProps = {
  size?: 'compact' | 'regular';
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps & Omit<LinkProps, keyof BaseProps> & { href?: never };
type AnchorButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { to?: never; href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never };

export type PrimaryButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

export const PrimaryButton = forwardRef<HTMLElement, PrimaryButtonProps>(function PrimaryButton(
  { size = 'regular', className = '', children, ...rest },
  ref,
) {
  const classes = `btn-primary btn-primary--${size}${className ? ` ${className}` : ''}`;

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkProps } = rest;
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
});

export default PrimaryButton;
```

## `src/components/Reveal.tsx`

```tsx
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useInView } from '../motion/useInView';

type RevealVariant = 'up' | 'fade' | 'scale';

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
};

const hiddenTransforms: Record<RevealVariant, string> = {
  up: 'translate3d(0, 26px, 0)',
  fade: 'none',
  scale: 'translate3d(0, 12px, 0) scale(0.985)',
};

export default function Reveal({
  as: Tag = 'div',
  className = '',
  children,
  variant = 'up',
  delay = 0,
  duration = 0.7,
  style,
  ...rest
}: Props) {
  const { reducedMotion } = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>();
  const revealStyle: CSSProperties = reducedMotion
    ? (style ?? {})
    : {
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : hiddenTransforms[variant],
        transitionProperty: 'opacity, transform',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDuration: `${duration}s`,
        transitionDelay: inView ? `${delay}s` : '0s',
        // Release the compositing hint once the reveal has played.
        willChange: inView ? 'auto' : 'opacity, transform',
        ...style,
      };

  return (
    <Tag
      ref={ref}
      className={`reveal${inView || reducedMotion ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={revealStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}
```

## `src/components/Section.tsx`

```tsx
import type { HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  spacing?: 'standard' | 'compact' | 'none';
};

export default function Section({ spacing = 'standard', className = '', ...props }: Props) {
  return <section className={`section-shell section-shell--${spacing}${className ? ` ${className}` : ''}`} {...props} />;
}
```

## `src/components/SectionHeader.tsx`

```tsx
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
  cta?: { label: string; to: string };
  aside?: ReactNode;
};

export default function SectionHeader({ eyebrow, title, description, id, className = '', cta, aside }: Props) {
  return <header className={`section-heading${className ? ` ${className}` : ''}`}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id}>{title}</h2>
    {(description || cta || aside) && <div className="section-heading__aside">
      {description && <p>{description}</p>}
      {cta && <Link className="section-heading__link" to={cta.to}>{cta.label}<span aria-hidden="true">↗</span></Link>}
      {aside}
    </div>}
  </header>;
}
```

## `src/components/SEO.tsx`

```tsx
import { useEffect } from 'react';
import { doctors } from '../content/claims';

const siteOrigin = (import.meta.env.VITE_SITE_URL || 'https://ortho3trio.com').replace(/\/+$/, '');
const basePath = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/+$/, '');
const absolutePath = (path: string) => `${siteOrigin}${basePath}${path === '/' ? '' : path}`;

type SEOProps = {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown[];
};

export const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Ortho3Trio',
  description: 'Orthopaedic consultations by three specialists at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.',
  telephone: '+91 94448 53737',
  email: 'care@ortho3trio.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 7, CLC Works Road, Chromepet',
    addressLocality: 'Chennai',
    postalCode: '600044',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 09:00-20:00',
  medicalSpecialty: 'Orthopedic',
  url: siteOrigin,
  logo: absolutePath('/favicon.png'),
};

export function physicianSchema(name: string, slug: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name,
    description,
    url: absolutePath(`/specialists/${slug}`),
    worksFor: { '@type': 'MedicalClinic', name: 'Ortho3Trio' },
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

function routeBreadcrumb(path: string, title: string) {
  if (path === '/') return breadcrumbSchema([{ name: 'Home', path: '/' }]);
  const items = [{ name: 'Home', path: '/' }];
  if (path.startsWith('/specialists/')) items.push({ name: 'About', path: '/about' });
  if (path.startsWith('/services/')) items.push({ name: 'Services', path: '/services' });
  const label = title.split('|')[0]?.trim() || 'Page';
  items.push({ name: label, path });
  return breadcrumbSchema(items);
}

const physicians = doctors.map((doctor) => physicianSchema(
  doctor.name,
  doctor.slug,
  `${doctor.name} consults at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.`,
));

export function useSEO({ title, description, path, jsonLd = [] }: SEOProps) {
  useEffect(() => {
    document.title = title;
    const ensureMeta = (selector: string, create: () => HTMLMetaElement) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = create();
        document.head.appendChild(element);
      }
      return element;
    };
    const ensureLink = (selector: string) => {
      let element = document.head.querySelector<HTMLLinkElement>(selector);
      if (!element) {
        element = document.createElement('link');
        document.head.appendChild(element);
      }
      return element;
    };
    const canonical = absolutePath(path);
    ensureMeta('meta[name="description"]', () => {
      const meta = document.createElement('meta');
      meta.name = 'description';
      return meta;
    }).content = description;
    ensureMeta('meta[property="og:title"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      return meta;
    }).content = title;
    ensureMeta('meta[property="og:description"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:description');
      return meta;
    }).content = description;
    ensureMeta('meta[property="og:type"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:type');
      return meta;
    }).content = 'website';
    ensureMeta('meta[property="og:url"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      return meta;
    }).content = canonical;
    ensureMeta('meta[property="og:image"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:image');
      return meta;
    }).content = absolutePath('/images/practice/ortho3trio-team-wide-1200.webp');
    ensureMeta('meta[name="twitter:card"]', () => {
      const meta = document.createElement('meta');
      meta.name = 'twitter:card';
      return meta;
    }).content = 'summary_large_image';
    ensureLink('link[rel="canonical"]').href = canonical;

    const previous = document.getElementById('route-json-ld');
    previous?.remove();
    const hasBreadcrumb = jsonLd.some((item) => typeof item === 'object' && item !== null && '@type' in item && (item as { '@type'?: string })['@type'] === 'BreadcrumbList');
    const routeSchemas = hasBreadcrumb ? jsonLd : [...jsonLd, routeBreadcrumb(path, title)];
    const script = document.createElement('script');
    script.id = 'route-json-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify([clinicSchema, ...physicians, ...routeSchemas]);
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, path, jsonLd]);
}
```

## `src/components/ServiceCard.tsx`

```tsx
import { Link } from 'react-router-dom';
import type { IconName } from './Icon';
import Icon from './Icon';
import DoctorPortrait from './DoctorPortrait';
import type { doctorProfiles, serviceCategories } from '../content/site';

type Doctor = (typeof doctorProfiles)[number];
type Service = (typeof serviceCategories)[number];
const icons: Record<Service['slug'], IconName> = {
  'sports-injury-arthroscopy': 'knee',
  'spine-care-surgery': 'spine',
  'joint-replacement-trauma': 'joint',
};

export default function ServiceCard({ service }: { service: Service }) {
  const procedures = service.procedures.filter((procedure) => procedure.slug !== service.slug).slice(0, 2);
  return (
    <Link className="service-card" to={`/services/${service.slug}`} aria-label={`Explore ${service.name}`}>
      <figure className="service-card__media">
        <img
          src={service.image}
          srcSet={service.imageSrcSet}
          sizes="(max-width: 760px) calc(100vw - 64px), (max-width: 1024px) 44vw, 340px"
          alt={service.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="service-card__top">
        <span className="service-card__number">{service.number}</span>
        <Icon name={icons[service.slug]} />
      </div>
      <h3>{service.name}</h3>
      <div className="service-card__lead">
        <DoctorPortrait className="service-card__portrait" doctor={service.lead as Doctor} />
        <span>
          <small>Lead specialist</small>
          <strong>{service.lead.name}</strong>
        </span>
      </div>
      <div className="service-card__chips" aria-label="Related services">
        {procedures.map((procedure) => <span key={procedure.slug}>{procedure.name}</span>)}
      </div>
      <span className="service-card__link">
        Explore programme <Icon name="arrow" />
      </span>
    </Link>
  );
}
```

## `src/components/SiteEffects.tsx`

```tsx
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
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.visit-us, .site-footer, .appointment-section, .faq-split, .home-services, .home-specialists, #appointment-form'));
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
```

## `src/components/SiteFooter.tsx`

```tsx
import { Link } from 'react-router-dom';
import Container from './Container';
import { contact } from '../content/contact';
import { doctorProfiles, serviceCategories } from '../content/site';
import { useReducedMotion } from '../motion/useReducedMotion';
import { trackEvent } from '../motion/analytics';
import brandLogoOnDark from '../assets/brand/ortho3trio-logo-on-dark.png';

export default function SiteFooter() {
  const { reducedMotion, preferenceSource, setReducedMotion, useSystemPreference } = useReducedMotion();

  return <footer className="site-footer" data-header-theme="dark">
    <Container className="footer-top">
      <div className="footer-brand"><Link className="wordmark wordmark-light" to="/" aria-label="Ortho3Trio home"><img className="wordmark-logo" src={brandLogoOnDark} alt="Ortho3Trio" /><span className="wordmark-sub">Dr. Rela Institute &amp; Medical Centre</span></Link><p>Orthopaedic consultations in Chromepet, Chennai.</p></div>
      <nav className="footer-column" aria-label="Explore"><span className="footer-label">Explore</span><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of service</Link></nav>
      <nav className="footer-column" aria-label="Specialists"><span className="footer-label">Specialists</span>{doctorProfiles.map((doctor) => <Link key={doctor.slug} to={`/specialists/${doctor.slug}`}>{doctor.name}</Link>)}</nav>
      <nav className="footer-column" aria-label="Services"><span className="footer-label">Services</span>{serviceCategories.map((category) => <Link key={category.slug} to={`/services/${category.slug}`}>{category.name}</Link>)}</nav>
      <div className="footer-column footer-visit"><span className="footer-label">Visit</span><address>{contact.address}</address><span>Clinic hours / {contact.hours}</span><a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'footer' })}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><Link to="/#visit-us">View location</Link></div>
    </Container>
    <Container className="footer-bottom">
      <span>Ortho3Trio · Chromepet, Chennai / © {new Date().getFullYear()}</span>
      <div className="footer-motion"><span className="footer-label">Accessibility</span><button className="motion-toggle" type="button" role="switch" aria-label="Reduce motion" aria-checked={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)}><span>Reduce motion</span><span className="motion-switch-track" aria-hidden="true"><span /></span></button><span className="motion-preference-state">{reducedMotion ? 'On' : 'Off'} · {preferenceSource === 'system' ? 'device setting' : 'your setting'}</span>{preferenceSource === 'manual' && <button className="system-motion-button" type="button" onClick={useSystemPreference}>Use device setting</button>}</div>
      <div className="footer-bottom__links"><Link to="/medical-disclaimer">Medical disclaimer</Link><a className="back-top" href="#top">Back to top ↑</a></div>
    </Container>
    <Container className="footer-disclaimer"><p>Information on this site is general and does not replace an examination by a qualified doctor. Outcomes vary by patient.</p></Container>
  </footer>;
}
```

## `src/components/SiteHeader.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import { useMagnetic } from '../motion/useMagnetic';
import brandLogo from '../assets/brand/ortho3trio-logo.png';
import Container from './Container';
import Icon from './Icon';
import PrimaryButton from './PrimaryButton';

type Props = { mobileOpen: boolean; setMobileOpen: (open: boolean) => void };
const navItems = [{ number: '01', label: 'Home', to: '/' }, { number: '02', label: 'About', to: '/about' }, { number: '03', label: 'Services', to: '/services' }, { number: '04', label: 'Contact', to: '/contact' }];
const whatsapp = 'https://wa.me/919444853737?text=Hello%2C%20I%27d%20like%20to%20book%20a%20consultation%20at%20Ortho3Trio.';

export default function SiteHeader({ mobileOpen, setMobileOpen }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const appointmentRef = useMagnetic<HTMLAnchorElement>(0.12);
  const [scrollState, setScrollState] = useState<'top' | 'compact' | 'hidden'>('top');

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
    return () => { window.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const links = headerRef.current ? Array.from(headerRef.current.querySelectorAll<HTMLElement>('.menu-toggle, #primary-navigation a')) : [];
    links[0]?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileOpen(false); toggleRef.current?.focus(); }
      if (event.key === 'Tab' && links.length) {
        if (event.shiftKey && document.activeElement === links[0]) { event.preventDefault(); links[links.length - 1]?.focus(); }
        else if (!event.shiftKey && document.activeElement === links[links.length - 1]) { event.preventDefault(); links[0]?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', onKey); };
  }, [mobileOpen, setMobileOpen]);

  return <>
    <div className="utility-bar">
      <Container className="utility-bar__inner">
        <span>Mon–Sat 9:00 AM–8:00 PM</span>
        <span>Chromepet, Chennai</span>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
      </Container>
    </div>
    <header
      id="top"
      ref={headerRef}
      className={`site-header${mobileOpen ? ' menu-open' : ''}${scrollState === 'compact' ? ' is-compact' : ''}${scrollState === 'hidden' && !mobileOpen ? ' is-hidden' : ''}`}
    >
      <Container className="header-inner">
        <Link className="wordmark" to="/" aria-label="Ortho3Trio home" style={{ viewTransitionName: 'practice-brand' }}><img className="wordmark-logo" src={brandLogo} alt="Ortho3Trio" width="1012" height="250" /><span className="wordmark-sub">Dr. Rela Institute &amp; Medical Centre</span></Link>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation" onClick={() => setMobileOpen(!mobileOpen)}><span>{mobileOpen ? 'Close' : 'Menu'}</span><span className="menu-glyph" aria-hidden="true"><i /><i /></span></button>
        <nav id="primary-navigation" className={`primary-nav${mobileOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          <div className="primary-nav__links">
            {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`} onClick={() => setMobileOpen(false)}><span className="nav-index">{item.number}</span>{item.label}</NavLink>)}
          </div>
          <div className="primary-nav__actions">
            <PrimaryButton ref={appointmentRef} size="compact" className="nav-appointment" to="/contact" onClick={() => setMobileOpen(false)}>Book Appointment</PrimaryButton>
            <a className="header-phone" href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'header' })}><Icon name="phone" className="header-phone__icon" /><span>{contact.phone}</span></a>
          </div>
          <div className="mobile-menu-actions"><a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'mobile-menu' })}>Call</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_tap', { placement: 'mobile-menu' })}>WhatsApp</a><Link to="/#visit-us">Visit us</Link></div>
        </nav>
      </Container>
    </header>
  </>;
}
```

## `src/components/SpecialistGuide.tsx`

```tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorProfiles } from '../content/site';
import type { BodyArea } from '../content/bodyAreas';
import { trackEvent } from '../motion/analytics';
import Container from './Container';
import DoctorPortrait from './DoctorPortrait';
import Icon, { type IconName } from './Icon';
import Section from './Section';
import SectionHeader from './SectionHeader';

const areas: Record<BodyArea, { label: string; icon: IconName; slugs: readonly string[]; summary: string }> = {
  spine: { label: 'Back, neck and spine', icon: 'spine', slugs: ['parthasarathy-srinivasan'], summary: 'Choose a starting point for a spine consultation.' },
  shoulder: { label: 'Shoulder', icon: 'shoulder', slugs: ['prakash-ayyadurai', 'ashok-s-gavaskar'], summary: 'The clinic team can help direct a shoulder enquiry.' },
  hip: { label: 'Hip', icon: 'hip', slugs: ['ashok-s-gavaskar'], summary: 'Choose a starting point for a hip consultation.' },
  knee: { label: 'Knee', icon: 'knee', slugs: ['prakash-ayyadurai', 'ashok-s-gavaskar'], summary: 'The clinic team can help direct a knee enquiry.' },
  ankle: { label: 'Ankle and foot', icon: 'ankle', slugs: ['prakash-ayyadurai'], summary: 'Choose a starting point for an ankle or foot consultation.' },
};

export default function SpecialistGuide() {
  const [selected, setSelected] = useState<BodyArea | null>(null);
  const selectedDoctors = selected ? areas[selected].slugs.map((slug) => doctorProfiles.find((doctor) => doctor.slug === slug)).filter((doctor): doctor is (typeof doctorProfiles)[number] => Boolean(doctor)) : [];

  return <Section spacing="standard" className="specialist-guide" aria-labelledby="specialist-guide-title">
    <Container>
      <SectionHeader eyebrow="Specialist guide" title="Where would you like help?" id="specialist-guide-title" description="Choose an area to see a useful place to start. This guide is not a diagnosis; your surgeon will advise after assessment." />
      <div className="specialist-guide__layout">
        <div className="specialist-guide__areas" role="group" aria-label="Choose an area of concern">
          {(Object.keys(areas) as BodyArea[]).map((key, index) => <button type="button" className={`specialist-guide__area${selected === key ? ' is-selected' : ''}`} key={key} aria-pressed={selected === key} onClick={() => { setSelected(key); trackEvent('triage_use', { area: key }); }}>
            <span className="specialist-guide__area-index">0{index + 1}</span>
            <Icon name={areas[key].icon} />
            <span>{areas[key].label}</span>
            <span className="specialist-guide__area-arrow" aria-hidden="true">↗</span>
          </button>)}
        </div>
        <aside className="specialist-guide__panel" aria-live="polite" aria-labelledby="specialist-guide-panel-title">
          <p className="eyebrow">A useful place to start</p>
          {selected ? <>
            <h3 id="specialist-guide-panel-title">{areas[selected].label}</h3>
            <p>{areas[selected].summary}</p>
            <div className="specialist-guide__doctors">
              {selectedDoctors.map((doctor) => <article className="specialist-guide__doctor" key={doctor.slug}>
                <DoctorPortrait className="specialist-guide__portrait" doctor={doctor} />
                <div><strong>{doctor.name}</strong><span>{doctor.title}</span></div>
                <Link to={`/contact?doctor=${doctor.slug}&area=${selected}`}>Book with {doctor.name.split(' ')[1]} <span aria-hidden="true">↗</span></Link>
              </article>)}
            </div>
          </> : <>
            <h3 id="specialist-guide-panel-title">Not sure who to see?</h3>
            <p>Choose an area, or contact the clinic team and they can help direct your enquiry.</p>
            <div className="specialist-guide__team" aria-label="The three Ortho3Trio specialists">
              {doctorProfiles.map((doctor) => <span className="specialist-guide__team-doctor" key={doctor.slug}>
                <DoctorPortrait className="specialist-guide__team-portrait" doctor={doctor} />
                <span>{doctor.name}</span>
              </span>)}
            </div>
            <Link className="specialist-guide__contact" to="/contact">Contact the clinic <span aria-hidden="true">↗</span></Link>
          </>}
        </aside>
      </div>
    </Container>
  </Section>;
}
```

## `src/components/SymptomGuide.tsx`

```tsx
import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import type { IconName } from './Icon';
import Icon from './Icon';
import Container from './Container';
import Reveal from './Reveal';
import Section from './Section';
import SectionHeader from './SectionHeader';
import DoctorPortrait from './DoctorPortrait';
import { trackEvent } from '../motion/analytics';
import { doctorProfiles, serviceCategories } from '../content/site';

type Area = {
  key: string;
  label: string;
  icon: IconName;
  /** Index into doctorProfiles, or null to show the whole trio. */
  doctor: number | null;
  blurb: string;
};

const guide: Area[] = [
  { key: 'spine', label: 'Neck or back', icon: 'spine', doctor: 1, blurb: 'Disc pain, sciatica, spine deformity and fractures.' },
  { key: 'knee', label: 'Knee', icon: 'knee', doctor: 0, blurb: 'ACL or ligament injury, cartilage damage, sports injury.' },
  { key: 'shoulder', label: 'Shoulder', icon: 'shoulder', doctor: 0, blurb: 'Dislocations, rotator cuff tears and instability.' },
  { key: 'hip', label: 'Hip', icon: 'hip', doctor: 2, blurb: 'Hip pain, arthritis and replacement planning.' },
  { key: 'ankle', label: 'Ankle / foot', icon: 'ankle', doctor: 0, blurb: 'Sports injuries and ankle instability.' },
  { key: 'joint', label: 'Joint pain or a fall', icon: 'joint', doctor: 2, blurb: 'Worn joints, fractures and post-injury care.' },
  { key: 'unsure', label: 'Not sure', icon: 'care', doctor: null, blurb: 'Describe it in the request form — the team will direct you.' },
];

const activeClass = (selected: boolean) => (selected ? ' is-selected' : '');

export default function SymptomGuide() {
  const [areaKey, setAreaKey] = useState('knee');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const area = guide.find((item) => item.key === areaKey) ?? guide[0];
  const doctor = area.doctor === null ? null : doctorProfiles[area.doctor];
  const service = area.doctor === null ? null : serviceCategories[area.doctor];

  const pick = (key: string) => {
    setAreaKey(key);
    trackEvent('triage_use', { area: key });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % guide.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + guide.length) % guide.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = guide.length - 1;
    else return;

    event.preventDefault();
    const nextItem = guide[nextIndex];
    pick(nextItem.key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <Section spacing="standard" className="symptom-guide" aria-labelledby="symptom-guide-title">
      <Container>
        <SectionHeader
          eyebrow="Not sure where to start?"
          title="Where does it hurt?"
          id="symptom-guide-title"
          description="Pick the area that bothers you to see the relevant specialist. This guide is not a diagnosis; your surgeon will advise after assessment."
        />
        <div className="symptom-guide__layout">
          <Reveal className="symptom-guide__areas" role="tablist" aria-label="Body areas" variant="fade">
            {guide.map((item, index) => (
              <button
                ref={(el) => { tabRefs.current[index] = el; }}
                key={item.key}
                id={`symptom-tab-${item.key}`}
                type="button"
                role="tab"
                aria-selected={areaKey === item.key}
                aria-controls="symptom-guide-panel"
                tabIndex={areaKey === item.key ? 0 : -1}
                className={`symptom-guide__area${activeClass(areaKey === item.key)}`}
                onClick={() => pick(item.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="symptom-guide__area-index">{String(index + 1).padStart(2, '0')}</span>
                <Icon name={item.icon} />
                <span>{item.label}</span>
                <Icon name="chevronRight" className="symptom-guide__area-arrow" />
              </button>
            ))}
          </Reveal>
          <Reveal className="symptom-guide__panel-wrap" variant="up" delay={0.1}>
            <div
              id="symptom-guide-panel"
              key={area.key}
              className="symptom-guide__panel"
              role="tabpanel"
              aria-labelledby={`symptom-tab-${area.key}`}
              aria-live="polite"
            >
              <p className="eyebrow">{area.doctor === null ? 'The whole trio' : 'Your specialist'}</p>
              {doctor ? (
                <div className="symptom-guide__match">
                  <DoctorPortrait className="symptom-guide__portrait" doctor={doctor} />
                  <div className="symptom-guide__match-copy">
                    <h3>{doctor.name}</h3>
                    <p className="symptom-guide__match-title">{doctor.title}</p>
                    <p className="symptom-guide__match-blurb">{area.blurb}</p>
                    <p className="symptom-guide__match-hours"><strong>Consultation hours</strong><span>Mon–Sat / {doctor.hours}</span></p>
                    <div className="symptom-guide__match-actions">
                      <Link className="symptom-guide__cta" to={`/specialists/${doctor.slug}`}>View profile <span aria-hidden="true">↗</span></Link>
                      {service && <Link className="symptom-guide__cta symptom-guide__cta--ghost" to={`/services/${service.slug}`}>Explore programme <span aria-hidden="true">↗</span></Link>}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="symptom-guide__match">
                  <div className="symptom-guide__trio">
                    {doctorProfiles.map((profile) => (
                      <DoctorPortrait key={profile.slug} className="symptom-guide__trio-portrait" doctor={profile} />
                    ))}
                  </div>
                  <div className="symptom-guide__match-copy">
                    <h3>The Ortho3Trio team</h3>
                    <p className="symptom-guide__match-title">Spine, sports injury &amp; joint replacement</p>
                    <p className="symptom-guide__match-blurb">{area.blurb}</p>
                    <div className="symptom-guide__match-actions">
                      <Link className="symptom-guide__cta" to="/contact#appointment-form">Book an appointment <span aria-hidden="true">↗</span></Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
```

## `src/components/Timeline.tsx`

```tsx
import { useInView } from '../motion/useInView';
import { useReducedMotion } from '../motion/useReducedMotion';
import { patientJourney } from '../content/site';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

export default function Timeline() {
  const { reducedMotion } = useReducedMotion();
  const { ref, inView } = useInView<HTMLOListElement>();
  return <Section spacing="standard" className="visit-timeline" aria-labelledby="visit-timeline-title">
    <Container>
      <SectionHeader eyebrow="Your visit" title="A clear path through care." id="visit-timeline-title" description="The clinic journey can vary by concern. Your doctor will explain which steps are appropriate for you." />
      <ol className={`visit-timeline__steps${inView || reducedMotion ? ' is-visible' : ''}`} ref={ref}>
        {patientJourney.map((step, index) => (
          <li
            className="visit-timeline__step"
            key={step.number}
            style={reducedMotion ? undefined : {
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translate3d(0, 18px, 0)',
              transitionProperty: 'opacity, transform',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDuration: '600ms',
              transitionDelay: inView ? `${index * 90}ms` : '0ms',
            }}
          >
            <span className="visit-timeline__number" aria-label={`Step ${step.number}`}>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Container>
  </Section>;
}
```

## `src/components/TrustStrip.tsx`

```tsx
import Container from './Container';
import Icon from './Icon';

const trustItems = [
  { icon: 'care', heading: 'Three specialists', detail: 'Focused orthopaedic consultations' },
  { icon: 'pin', heading: 'One clinic', detail: 'Dr. Rela Institute, Chromepet' },
  { icon: 'clock', heading: 'Monday–Saturday', detail: 'Clinic hours, 9:00 AM–8:00 PM' },
] as const;

export default function TrustStrip() {
  return <section className="trust-strip" aria-label="Clinic information">
    <Container className="trust-strip__grid">
      {trustItems.map((item) => <div className="trust-strip__item" key={item.heading}>
        <Icon name={item.icon} className="trust-strip__icon" />
        <div><strong>{item.heading}</strong><span>{item.detail}</span></div>
      </div>)}
    </Container>
  </section>;
}
```

## `src/components/VisitUsSection.tsx`

```tsx
import { contact } from '../content/contact';
import { trackEvent } from '../motion/analytics';
import ClinicMapDashboard from './ClinicMapDashboard';
import Container from './Container';
import Section from './Section';
import SectionHeader from './SectionHeader';

const clinicName = 'Dr. Rela Institute & Medical Centre';
const coordinates = '12.9551015,80.1376539';
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinicName}, ${contact.address}`)}`;

export default function VisitUsSection() {
  return <Section spacing="standard" className="visit-us" id="visit-us" aria-labelledby="visit-us-title">
    <Container>
      <SectionHeader className="visit-us__heading" eyebrow="Visit us / Chromepet" title="Find the clinic." id="visit-us-title" description={`Ortho3Trio consultations take place at ${clinicName} in Chromepet, Chennai.`} />
      <div className="visit-us__layout">
        <ClinicMapDashboard />
        <aside className="visit-us__details" aria-label="Clinic address and hours">
          <p className="eyebrow">Clinic location</p>
          <h3>{clinicName}</h3>
          <address>{contact.address}</address>
          <dl className="visit-us__hours"><div><dt>Clinic open</dt><dd>{contact.hours}</dd></div></dl>
          <div className="visit-us__contact-links" aria-label="Clinic contact details">
            <a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'visit-us' })}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <a className="visit-us__directions" href={directions} target="_blank" rel="noopener noreferrer" aria-label={`View ${clinicName} in Google Maps, coordinates ${coordinates}`}>
            View in Google Maps <span aria-hidden="true">{'\u2197'}</span>
          </a>
        </aside>
      </div>
    </Container>
  </Section>;
}
```

## `src/content/appointment.ts`

```ts
const chennaiParts = (date: Date) => Object.fromEntries(new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
}).formatToParts(date).map((part) => [part.type, part.value]));

export function todayInKolkata(date = new Date()) {
  const parts = chennaiParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function isOpenDay(dateValue: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) return false;
  const [year, month, day] = dateValue.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() !== 0;
}

export const appointmentTimeSlots = [
  '9:00 AM–10:00 AM', '10:00 AM–11:00 AM', '11:00 AM–12:00 PM', '12:00 PM–1:00 PM',
  '1:00 PM–2:00 PM', '2:00 PM–3:00 PM', '3:00 PM–4:00 PM', '4:00 PM–5:00 PM',
  '5:00 PM–6:00 PM', '6:00 PM–7:00 PM', '7:00 PM–8:00 PM',
] as const;

export function clinicOpeningStatus(date = new Date()) {
  const parts = chennaiParts(date);
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const dayIndex = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day))).getUTCDay();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  if (dayIndex !== 0 && (hour > 9 || (hour === 9 && minute >= 0)) && hour < 20) return 'Open now · closes 8:00 PM';
  if (dayIndex !== 0 && hour < 9) return `Closed · opens ${days[dayIndex]} 9:00 AM`;
  const next = dayIndex === 6 ? 1 : dayIndex === 0 ? 1 : dayIndex + 1;
  return `Closed · opens ${days[next]} 9:00 AM`;
}
```

## `src/content/bodyAreas.ts`

```ts
export type BodyArea = 'spine' | 'shoulder' | 'hip' | 'knee' | 'ankle';
```

## `src/content/claims.ts`

```ts
export type Claim = {
  id: string;
  group: string;
  text: string;
  verified: boolean;
  note?: string;
};

/** Content supplied in the project brief. `verified` tracks whether the clinic has confirmed it. */
export const claims: Claim[] = [
  { id: 'brand', group: 'Practice', text: 'Ortho3Trio', verified: true },
  { id: 'institution', group: 'Practice', text: 'Dr. Rela Institute & Medical Centre, Chromepet, Chennai', verified: true },
  { id: 'clinic-address', group: 'Contact', text: 'No. 7, CLC Works Road, Chromepet, Chennai 600044', verified: true },
  { id: 'clinic-phone', group: 'Contact', text: '+91 94448 53737', verified: true },
  { id: 'clinic-email', group: 'Contact', text: 'care@ortho3trio.com', verified: true },
  { id: 'clinic-hours', group: 'Contact', text: 'Monday-Saturday, 9:00 AM-8:00 PM', verified: true },
  { id: 'combined-experience', group: 'Practice metrics', text: '35+ years of combined surgical experience', verified: false },
  { id: 'surgery-volume', group: 'Practice metrics', text: '7,000+ successful surgeries', verified: false },
  { id: 'specialist-count', group: 'Practice metrics', text: '3 orthopaedic specialists', verified: false },
  { id: 'clinic-count', group: 'Practice metrics', text: '1 clinic in the Rela Hospital ecosystem', verified: false },
  { id: 'review-rating', group: 'Practice metrics', text: '4.9/5 from 500+ reviews on Google and Practo', verified: false },
  { id: 'patient-satisfaction', group: 'Practice metrics', text: '98% patient satisfaction', verified: false },
  { id: 'prakash-hours', group: 'Appointments', text: 'Dr. Prakash Ayyadurai: Mon-Sat, 9:30 AM-4:00 PM', verified: true },
  { id: 'parthasarathy-hours', group: 'Appointments', text: 'Dr. Parthasarathy Srinivasan: Mon-Sat, 9:00 AM-4:00 PM', verified: true },
  { id: 'gavaskar-hours', group: 'Appointments', text: 'Dr. Ashok S. Gavaskar: Mon-Sat, 10:00 AM-4:00 PM', verified: true },
  { id: 'prakash-profile', group: 'Specialist profile', text: 'Dr. Prakash Ayyadurai: credentials, clinical role, visiting professorship, focus areas, registry role, procedural counts, athletic background and techniques listed on the profile.', verified: false },
  { id: 'parthasarathy-profile', group: 'Specialist profile', text: 'Dr. Parthasarathy Srinivasan: credentials, 12+ years focused experience, 1,500+ spine surgeries, focus areas, fellowship, Total Spine founding and computer-navigation experience.', verified: false },
  { id: 'gavaskar-profile', group: 'Specialist profile', text: 'Dr. Ashok S. Gavaskar: credentials, clinical role, 20+ years practice, focus areas, Expertscape rankings, 2022 award, AO Trauma membership and surgical techniques.', verified: false },
  { id: 'sports-programmes', group: 'Services', text: 'Sports injury and arthroscopy procedures and synthetic ligament service details.', verified: false },
  { id: 'synthetic-ligament-claim', group: 'Services', text: 'Jewel ACL(TM) and InternalBrace were pioneered by Dr. Prakash in India and are reported to offer a faster recovery timeline for active patients.', verified: false },
  { id: 'spine-programmes', group: 'Services', text: 'Spine care, minimally invasive surgery, endoscopic surgery, day surgery, computer-navigation and length-of-stay claims.', verified: false },
  { id: 'joint-programmes', group: 'Services', text: 'Joint replacement, outpatient anterior-approach hip replacement, trauma, limb lengthening and computer-assisted hip replacement details.', verified: false },
  { id: 'patient-story-draft-1', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
  { id: 'patient-story-draft-2', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
  { id: 'patient-story-draft-3', group: 'Patient stories', text: 'Unpublished patient testimonial awaiting verification.', verified: false, note: 'Do not publish without a source link, patient consent and clinic approval.' },
];

export const verifiedClaims = claims.filter((claim) => claim.verified);
export const reviewClaims = claims.filter((claim) => !claim.verified);

export const doctors = [
  { name: 'Dr. Prakash Ayyadurai', slug: 'prakash-ayyadurai', hours: '9:30 AM-4:00 PM' },
  { name: 'Dr. Parthasarathy Srinivasan', slug: 'parthasarathy-srinivasan', hours: '9:00 AM-4:00 PM' },
  { name: 'Dr. Ashok S. Gavaskar', slug: 'ashok-s-gavaskar', hours: '10:00 AM-4:00 PM' },
] as const;

export const services = [
  { number: '01', name: 'Sports Injury & Arthroscopy', group: 'Sports Injury & Arthroscopy', slug: 'sports-injury-arthroscopy' },
  { number: '02', name: 'Synthetic Ligament Surgery', group: 'Sports Injury & Arthroscopy', slug: 'synthetic-ligament-surgery' },
  { number: '03', name: 'Spine Care & Spine Surgery', group: 'Spine Care & Surgery', slug: 'spine-care-surgery' },
  { number: '04', name: 'Minimally Invasive Spine Surgery', group: 'Spine Care & Surgery', slug: 'minimally-invasive-spine-surgery' },
  { number: '05', name: 'Joint Replacement & Trauma', group: 'Joint Replacement & Trauma', slug: 'joint-replacement-trauma' },
  { number: '06', name: 'Complex Orthopaedics', group: 'Joint Replacement & Trauma', slug: 'complex-orthopaedics' },
] as const;
```

## `src/content/contact.ts`

```ts
export const contact = {
  address: 'No. 7, CLC Works Road, Chromepet, Chennai 600044',
  phone: '+91 94448 53737',
  phoneHref: '+919444853737',
  email: 'care@ortho3trio.com',
  hours: 'Monday–Saturday, 9:00 AM–8:00 PM',
} as const;
```

## `src/content/patientVoices.ts`

```ts
export type PatientVoice = {
  quote: string;
  attribution: string;
  reviewUrl: string;
  claimId: string;
  consentGiven: boolean;
  clinicApproved: boolean;
};

// Keep empty until the clinic supplies a real review link and records consent and approval.
export const patientVoices: readonly PatientVoice[] = [];
```

## `src/content/site.ts`

```ts
import { doctors, services } from './claims';

export const locations = [{
  name: 'Dr. Rela Institute & Medical Centre',
  address: 'No. 7, CLC Works Road, Chromepet, Chennai 600044',
  hours: 'Monday-Saturday, 9:00 AM-8:00 PM',
}] as const;

export const socials: { name: string; url: string }[] = [];

// TODO: Replace the supplied studio, candid and outdoor images with matched professional headshots.
export const doctorProfiles = [
  {
    ...doctors[0],
    image: `${import.meta.env.BASE_URL}images/doctors/prakash-ayyadurai.webp`,
    imageAlt: 'Portrait of Dr. Prakash Ayyadurai',
    imagePosition: 'center 22%',
    title: 'Arthroscopy & Sports Medicine',
    role: 'Clinical Lead of Arthroscopy & Sports Medicine at Dr. Rela Institute & Medical Centre; Visiting Professor at Sri Ramachandra Centre for Sports Science.',
    credentials: ['MS (Orth)', 'Fellowship in Arthroscopy & Sports Medicine (Germany & USA)'],
    focus: 'Knee, shoulder, ankle, wrist and hip arthroscopy and ligament reconstruction; personalised ACL/PCL reconstruction; shoulder arthroscopy and instability repair.',
    achievements: ['Co-convener of the Indian Ligament Registry', '4,000+ ACL reconstructions and 2,000+ shoulder dislocation repairs', 'State-level field hockey and marathons', 'Work with synthetic ligament surgery and InSpace balloon implants'],
  },
  {
    ...doctors[1],
    image: `${import.meta.env.BASE_URL}images/doctors/parthasarathy-srinivasan.webp`,
    imageAlt: 'Portrait of Dr. Parthasarathy Srinivasan',
    imagePosition: 'center 20%',
    title: 'Spine Surgery',
    role: 'Spine surgeon focused on minimally invasive and endoscopic methods where appropriate.',
    credentials: ['D.Ortho', 'DNB (Ortho)', 'FNB (Spine Surgery)', 'MNAMS'],
    focus: 'Minimally invasive and endoscopic spine surgery; spinal deformity.',
    achievements: ['12+ years of focused experience; 1,500+ spine surgeries', '2009 APOA DePuy Spine Travelling Fellowship', 'Founded Total Spine', 'Experience with computer-navigated procedures'],
  },
  {
    ...doctors[2],
    image: `${import.meta.env.BASE_URL}images/doctors/ashok-s-gavaskar.webp`,
    imageAlt: 'Portrait of Dr. Ashok S. Gavaskar',
    imagePosition: 'center 18%',
    title: 'Joint Replacement & Trauma',
    role: 'Clinical Lead of the Institute of Orthopaedics and Trauma at Rela Hospital; highlights revision joint replacements and complex pelvic trauma.',
    credentials: ['MS (Orth)', 'FRCS (Glasg)', 'FACS'],
    focus: 'Hip, knee and shoulder replacement; trauma care and hip trauma reconstruction.',
    achievements: ['20+ years of practice', 'Expertscape rankings', '2022 Economic Times Healthcare Award for National Orthopedic Surgeon of the Year', 'Member of the AO Trauma Asia-Pacific Expert Group', 'Expertise in minimally invasive anterior-approach hip replacement'],
  },
] as const;

const serviceImagesBase = `${import.meta.env.BASE_URL}images/services/`;

export const serviceCategories = [
  {
    number: '01',
    slug: 'sports-injury-arthroscopy',
    name: 'Sports Injury & Arthroscopy',
    image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
    imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
    imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
    lead: doctorProfiles[0],
    regions: ['shoulder', 'knee', 'ankle'] as const,
    procedures: [
      {
        name: 'Sports Injury & Arthroscopy',
        detail: 'ACL/PCL and multi-ligament reconstruction; shoulder arthroscopy and rotator cuff repair; cartilage restoration and sports rehabilitation.',
        slug: 'sports-injury-arthroscopy',
        region: 'knee' as const,
        image: `${serviceImagesBase}sports-injury-arthroscopy.webp`,
        imageSrcSet: `${serviceImagesBase}sports-injury-arthroscopy-800.webp 800w, ${serviceImagesBase}sports-injury-arthroscopy.webp 1200w`,
        imageAlt: 'Orthopaedic clinician examining an active adult patient’s knee joint stability in a daylight clinic room.',
      },
      {
        name: 'Synthetic Ligament Surgery',
        detail: 'Jewel ACL(TM) and InternalBrace. The site says this approach was pioneered by Dr. Prakash in India and is reported to offer a faster recovery timeline for active patients.',
        slug: 'synthetic-ligament-surgery',
        region: 'knee' as const,
        image: `${serviceImagesBase}synthetic-ligament-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}synthetic-ligament-surgery-800.webp 800w, ${serviceImagesBase}synthetic-ligament-surgery.webp 1200w`,
        imageAlt: 'Athletic patient wearing a hinged knee brace performing a guided ligament rehabilitation exercise with a physiotherapist.',
      },
    ],
  },
  {
    number: '02',
    slug: 'spine-care-surgery',
    name: 'Spine Care & Surgery',
    image: `${serviceImagesBase}spine-care-surgery.webp`,
    imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
    imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
    lead: doctorProfiles[1],
    regions: ['spine'] as const,
    procedures: [
      {
        name: 'Spine Care & Spine Surgery',
        detail: 'Disc surgery and replacement; minimally invasive and endoscopic surgery; spinal fracture and deformity correction.',
        slug: 'spine-care-surgery',
        region: 'spine' as const,
        image: `${serviceImagesBase}spine-care-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}spine-care-surgery-800.webp 800w, ${serviceImagesBase}spine-care-surgery.webp 1200w`,
        imageAlt: 'Spine specialist reviewing a sagittal spinal MRI alongside an anatomical spine model in a hospital consultation room.',
      },
      {
        name: 'Minimally Invasive Spine Surgery',
        detail: 'Smaller incisions and less muscle damage; day surgery or a 24-hour stay; computer-navigated surgery; used where clinically appropriate.',
        slug: 'minimally-invasive-spine-surgery',
        region: 'spine' as const,
        image: `${serviceImagesBase}minimally-invasive-spine-surgery.webp`,
        imageSrcSet: `${serviceImagesBase}minimally-invasive-spine-surgery-800.webp 800w, ${serviceImagesBase}minimally-invasive-spine-surgery.webp 1200w`,
        imageAlt: 'Spine surgeon reviewing multi-planar and 3D computer-navigated spine imaging on a surgical planning monitor.',
      },
    ],
  },
  {
    number: '03',
    slug: 'joint-replacement-trauma',
    name: 'Joint Replacement & Trauma',
    image: `${serviceImagesBase}joint-replacement-trauma.webp`,
    imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
    imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
    lead: doctorProfiles[2],
    regions: ['hip', 'knee', 'shoulder'] as const,
    procedures: [
      {
        name: 'Joint Replacement & Trauma',
        detail: 'Total and revision hip, knee and shoulder replacement; outpatient anterior-approach hip replacement; trauma and fracture reconstruction.',
        slug: 'joint-replacement-trauma',
        region: 'hip' as const,
        image: `${serviceImagesBase}joint-replacement-trauma.webp`,
        imageSrcSet: `${serviceImagesBase}joint-replacement-trauma-800.webp 800w, ${serviceImagesBase}joint-replacement-trauma.webp 1200w`,
        imageAlt: 'Older adult patient walking steadily during post-operative physiotherapy rehabilitation alongside a clinician.',
      },
      {
        name: 'Complex Orthopaedics',
        detail: 'Limb lengthening and deformity correction; computer-assisted hip replacement; complex cases referred from elsewhere.',
        slug: 'complex-orthopaedics',
        region: 'hip' as const,
        image: `${serviceImagesBase}complex-orthopaedics.webp`,
        imageSrcSet: `${serviceImagesBase}complex-orthopaedics-800.webp 800w, ${serviceImagesBase}complex-orthopaedics.webp 1200w`,
        imageAlt: 'Senior orthopaedic surgeon reviewing a pelvic and hip alignment radiograph with an adult patient.',
      },
    ],
  },
] as const;

export const patientJourney = [
  { number: '01', title: 'Consult', text: 'Specialist assessment' },
  { number: '02', title: 'Diagnose', text: 'Imaging and biomechanical analysis' },
  { number: '03', title: 'Plan', text: 'A tailored treatment roadmap' },
  { number: '04', title: 'Treat', text: 'Evidence-based intervention' },
  { number: '05', title: 'Recover', text: 'Guided physiotherapy' },
] as const;

// Keep unpublished until the clinic supplies real source links and records consent and approval.
export const patientStories: readonly { name: string; detail?: string; source: string; quote: string; claimId: string }[] = [];

export const faqs = [
  { question: 'Do I need surgery?', answer: 'Not every orthopaedic concern needs surgery. A qualified doctor can assess your symptoms, examination and any relevant investigations, then discuss suitable options. Your surgeon will advise after assessment.' },
  { question: 'How do I know which surgeon to see?', answer: 'The practice brings together specialists in spine care, sports injury and arthroscopy, and joint replacement and trauma. If you are unsure, choose “Not Sure - Help Me Choose” on the appointment form and the team can help direct your enquiry.' },
  { question: 'What should I bring to my first visit?', answer: 'Bring previous scans and reports, a current medication list and identification. You can also note the questions you want to discuss.' },
  { question: 'How long is recovery after ACL reconstruction, knee replacement or disc surgery?', answer: 'Recovery varies by patient and procedure. The expected plan and timing can be discussed at consultation; your surgeon will advise after assessment. Outcomes vary.' },
  { question: 'Can I get a second opinion?', answer: 'Yes. The team welcomes second-opinion enquiries. Bring your previous reports and imaging so the doctor can review them with you.' },
  { question: 'How do I book?', answer: 'Call +91 94448 53737 or send an appointment request through the contact page. The team will call you to confirm your appointment during working hours.' },
  { question: 'Where is the clinic?', answer: 'Ortho3Trio consults at Dr. Rela Institute & Medical Centre, No. 7, CLC Works Road, Chromepet, Chennai 600044.' },
] as const;

export const trustMetrics = [
  { value: '35+', label: 'years of combined surgical experience', claimId: 'combined-experience' },
  { value: '7,000+', label: 'successful surgeries', claimId: 'surgery-volume' },
  { value: '98%', label: 'patient satisfaction', claimId: 'patient-satisfaction' },
  { value: '4.9/5', label: 'from 500+ reviews', claimId: 'review-rating' },
] as const;

export const serviceList = services;
```

## `src/design/tokens.css`

```css
:root {
  color-scheme: light;
  --ink: #123B3B;
  --ink-2: #2B4B48;
  --bone: #EAF3EF;
  --paper: #FFFFFF;
  --line: #CFDAD5;
  --signal: #C3604B;
  --signal-ink: #954533;
  --signal-on-dark: #F0B0A0;
  --clinical: #007878;
  --clinical-hover: #005E5E;
  --night: #092F32;
  --night-2: #0C3237;
  --mint: #A8DADD;

  --font-display: 'Montserrat', 'Noto Sans Tamil', Arial, sans-serif;
  --font-body: 'Montserrat', 'Noto Sans Tamil', Arial, sans-serif;
  --font-label: 'Montserrat', 'Noto Sans Tamil', Arial, sans-serif;

  --ease-precise: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-draw: cubic-bezier(0.45, 0, 0.15, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);

  --duration-micro: 150ms;
  --duration-fast: 200ms;
  --duration-ui: 280ms;
  --duration-reveal: 800ms;
  --duration-section: 1100ms;
  --duration-hero: 1600ms;
  --stagger-lines: 80ms;
  --stagger-list: 60ms;
  --stagger-images: 120ms;

  --radius-small: 2px;
  --radius-control: 4px;
  --radius-card: 6px;
  --content-width: 1200px;
  --gutter: clamp(16px, 4vw, 48px);
  --page-gutter: var(--gutter);
  --section-space: clamp(56px, 7vw, 96px);
  --type-h1: clamp(2.5rem, 1.6rem + 3.2vw, 4rem);
  --type-h2: clamp(1.875rem, 1.4rem + 1.6vw, 2.75rem);
  --type-h3: clamp(1.25rem, 1.1rem + 0.5vw, 1.625rem);
  --type-body: clamp(17px, 1.1vw, 18px);
  --type-small: 14px;
  --type-eyebrow: 12px;
  --header-height: 76px;

  --shadow-soft: 0 6px 18px rgba(16, 42, 67, 0.06);
  --shadow-card: 0 1px 2px rgba(16, 42, 67, 0.05), 0 10px 26px rgba(16, 42, 67, 0.07);
  --shadow-lift: 0 14px 34px rgba(16, 42, 67, 0.12);
  --shadow-header: 0 10px 24px rgba(9, 47, 50, 0.08);
  --focus-ring: 0 0 0 3px rgba(195, 96, 75, 0.26);
}

@media (max-width: 640px) {
  :root {
    --header-height: 72px;
  }
}
```

## `src/main.tsx`

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-600-italic.css';
import montserratRegular from '@fontsource/montserrat/files/montserrat-latin-400-normal.woff2?url';
import './design/tokens.css';
import App from './App';
import './styles.css';
import './styles/home-v2.css';

for (const href of [montserratRegular]) {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'font';
  preload.type = 'font/woff2';
  preload.crossOrigin = 'anonymous';
  preload.href = href;
  document.head.appendChild(preload);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
```

## `src/motion/analytics.ts`

```ts
export type AnalyticsEvent = 'call_tap' | 'whatsapp_tap' | 'form_submit' | 'triage_use';

export function trackEvent(event: AnalyticsEvent, details?: Record<string, string>) {
  const measurementId = import.meta.env.VITE_ANALYTICS_ID;
  if (!measurementId || typeof window === 'undefined') return;
  const dataLayer = (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer;
  dataLayer?.push({ event, ...details });
}
```

## `src/motion/index.ts`

```ts
export { MotionRuntimeProvider } from './MotionRuntimeProvider';
export { useMotionRuntime } from './useMotionRuntime';
export { ReducedMotionProvider } from './ReducedMotionProvider';
export { useReducedMotion } from './useReducedMotion';
export { default as PageTransition } from './PageTransition';
export { usePageTransitionMode } from './usePageTransitionMode';
export { useMagnetic } from './useMagnetic';
export { useReveal } from './useReveal';
export { useSplitLines } from './useSplitLines';
export { motionTokens, reducedMotionQuery } from './tokens';
```

## `src/motion/MotionRuntimeProvider.tsx`

```tsx
import { useCallback, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { RuntimeContext, type MotionRuntime, type RuntimeContextValue } from './runtimeContext';

type LenisInstance = InstanceType<typeof import('lenis').default>;

export function MotionRuntimeProvider({ children }: PropsWithChildren) {
  const { reducedMotion } = useReducedMotion();
  const [runtime, setRuntime] = useState<MotionRuntime | null>(null);
  const lenisRef = useRef<LenisInstance | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setRuntime(null);
      return;
    }

    let disposed = false;
    let lenis: LenisInstance | null = null;
    let gsapTicker: ((time: number) => void) | null = null;
    let gsapRuntime: typeof import('gsap').gsap | null = null;
    let scrollTriggerRuntime: typeof import('gsap/ScrollTrigger').ScrollTrigger | null = null;
    setRuntime(null);

    void Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/Flip'),
      import('lenis'),
    ]).then(([gsapModule, scrollModule, flipModule, lenisModule]) => {
      if (disposed) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      const Flip = flipModule.Flip;
      gsap.registerPlugin(ScrollTrigger, Flip);
      gsapRuntime = gsap;
      scrollTriggerRuntime = ScrollTrigger;

      lenis = new lenisModule.default({ autoRaf: false, smoothWheel: true, lerp: 0.12, syncTouch: false });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsapTicker = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(gsapTicker);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add('js-motion');
      ScrollTrigger.refresh();
      setRuntime({ gsap, ScrollTrigger, Flip });
    }).catch(() => {
      // Motion is an enhancement; route content stays available if a chunk fails.
      document.documentElement.classList.remove('js-motion');
    });

    return () => {
      disposed = true;
      if (gsapTicker && gsapRuntime) gsapRuntime.ticker.remove(gsapTicker);
      lenis?.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
      scrollTriggerRuntime?.getAll().forEach((trigger) => trigger.kill());
      document.documentElement.classList.remove('js-motion');
    };
  }, [reducedMotion]);

  const scrollToTop = useCallback(() => {
    if (reducedMotion || !lenisRef.current) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    lenisRef.current.scrollTo(0, { immediate: true });
  }, [reducedMotion]);

  const value = useMemo<RuntimeContextValue>(() => ({
    runtime: reducedMotion ? null : runtime,
    ready: !reducedMotion && runtime !== null,
    reducedMotion,
    scrollToTop,
  }), [reducedMotion, runtime, scrollToTop]);

  return <RuntimeContext.Provider value={value}>{children}</RuntimeContext.Provider>;
}
```

## `src/motion/PageTransition.tsx`

```tsx
import { useEffect, useRef, useState, type MouseEvent, type PropsWithChildren } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from './useReducedMotion';
import { PageTransitionContext } from './pageTransitionContext';

export default function PageTransition({ children }: PropsWithChildren) {
  const location = useLocation();
  const navigate = useNavigate();
  const { reducedMotion } = useReducedMotion();
  const previousPath = useRef(location.pathname);
  const [announcement, setAnnouncement] = useState('');
  const supportsViewTransitions = typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    const timer = window.setTimeout(() => {
      const routeContainer = Array.from(document.querySelectorAll<HTMLElement>('[data-current-route]'))
        .find((element) => element.dataset.currentRoute === location.pathname);
      const heading = routeContainer?.querySelector<HTMLElement>('h1');
      const pageName = heading?.textContent?.replace(/\s+/g, ' ').trim() || 'Page';
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      setAnnouncement(`${pageName} page loaded`);
    }, reducedMotion ? 120 : 230);
    return () => window.clearTimeout(timer);
  }, [location.pathname, reducedMotion]);

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === location.pathname && destination.search === location.search) return;
    if (reducedMotion || !supportsViewTransitions) return;
    event.preventDefault();
    const next = `${destination.pathname}${destination.search}${destination.hash}`;
    document.startViewTransition?.(() => navigate(next));
  };

  return <PageTransitionContext.Provider value={{ supportsViewTransitions }}>
    <div className="app-shell" onClickCapture={handleClickCapture}>
      {children}
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  </PageTransitionContext.Provider>;
}
```

## `src/motion/pageTransitionContext.ts`

```ts
import { createContext } from 'react';

export type PageTransitionMode = { supportsViewTransitions: boolean };

export const PageTransitionContext = createContext<PageTransitionMode>({ supportsViewTransitions: false });
```

## `src/motion/reducedMotionContext.ts`

```ts
import { createContext } from 'react';

export type ReducedMotionContextValue = {
  reducedMotion: boolean;
  preferenceSource: 'system' | 'manual';
  setReducedMotion: (reduced: boolean) => void;
  useSystemPreference: () => void;
};

export const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(null);
```

## `src/motion/ReducedMotionProvider.tsx`

```tsx
import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { reducedMotionQuery } from './tokens';
import { ReducedMotionContext, type ReducedMotionContextValue } from './reducedMotionContext';

const STORAGE_KEY = 'ortho3trio:reduced-motion';

function readStoredPreference(): boolean | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
  return null;
}

export function ReducedMotionProvider({ children }: PropsWithChildren) {
  const [systemPreference, setSystemPreference] = useState(
    () => window.matchMedia(reducedMotionQuery).matches,
  );
  const [override, setOverride] = useState<boolean | null>(readStoredPreference);

  useEffect(() => {
    const media = window.matchMedia(reducedMotionQuery);
    const syncPreference = () => setSystemPreference(media.matches);
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  const setReducedMotion = useCallback((reduced: boolean) => {
    setOverride(reduced);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(reduced));
    } catch {
      // The in-memory preference still applies if persistence is unavailable.
    }
  }, []);

  const useSystemPreference = useCallback(() => {
    setOverride(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The in-memory preference still applies if persistence is unavailable.
    }
  }, []);

  const reducedMotion = override ?? systemPreference;
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [reducedMotion]);

  const value = useMemo<ReducedMotionContextValue>(() => ({
    reducedMotion,
    preferenceSource: override === null ? 'system' : 'manual',
    setReducedMotion,
    useSystemPreference,
  }), [override, reducedMotion, setReducedMotion, useSystemPreference]);

  return <ReducedMotionContext.Provider value={value}>{children}</ReducedMotionContext.Provider>;
}
```

## `src/motion/runtimeContext.ts`

```ts
import { createContext } from 'react';

export type MotionRuntime = {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  Flip: typeof import('gsap/Flip').Flip;
};

export type RuntimeContextValue = {
  runtime: MotionRuntime | null;
  ready: boolean;
  reducedMotion: boolean;
  scrollToTop: () => void;
};

export const RuntimeContext = createContext<RuntimeContextValue | null>(null);
```

## `src/motion/tokens.ts`

```ts
export const motionTokens = {
  easePrecise: 'cubic-bezier(0.22, 1, 0.36, 1)',
  easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  easeDraw: 'cubic-bezier(0.45, 0, 0.15, 1)',
  durationMicro: 0.15,
  durationUI: 0.28,
  durationReveal: 0.8,
  durationSection: 1.1,
  durationHero: 1.6,
  staggerLines: 0.08,
  staggerList: 0.06,
  staggerImages: 0.12,
  revealOffset: 14,
} as const;

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
```

## `src/motion/useInView.ts`

```ts
import { useEffect, useRef, useState } from 'react';

/**
 * Observes an element and reports when it first enters the viewport.
 * Detaches after the first intersection so scroll performance stays cheap.
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  options: Pick<IntersectionObserverInit, 'rootMargin' | 'threshold'> = {},
  enabled = true,
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  );

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: options.rootMargin ?? '0px 0px -12% 0px', threshold: options.threshold ?? 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, options.rootMargin, options.threshold]);

  return { ref, inView } as const;
}
```

## `src/motion/useMagnetic.ts`

```ts
import { useEffect, useRef, type RefObject } from 'react';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';

export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.18): RefObject<T> {
  const ref = useRef<T>(null);
  const { runtime, ready, reducedMotion } = useMotionRuntime();

  useEffect(() => {
    const element = ref.current;
    if (!ready || reducedMotion || !runtime || !element || !window.matchMedia('(pointer: fine)').matches) return;

    const moveX = runtime.gsap.quickTo(element, 'x', { duration: 0.34, ease: motionTokens.easePrecise });
    const moveY = runtime.gsap.quickTo(element, 'y', { duration: 0.34, ease: motionTokens.easePrecise });
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || event.buttons > 0) return;
      const bounds = element.getBoundingClientRect();
      moveX(Math.max(-8, Math.min(8, (event.clientX - bounds.left - bounds.width / 2) * strength)));
      moveY(Math.max(-8, Math.min(8, (event.clientY - bounds.top - bounds.height / 2) * strength)));
    };
    const reset = () => {
      moveX(0);
      moveY(0);
    };

    element.addEventListener('pointermove', handleMove);
    element.addEventListener('pointerleave', reset);
    return () => {
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', reset);
      runtime.gsap.killTweensOf(element);
      runtime.gsap.set(element, { clearProps: 'transform' });
    };
  }, [ready, reducedMotion, runtime, strength]);

  return ref;
}
```

## `src/motion/useMotionRuntime.ts`

```ts
import { useContext } from 'react';
import { RuntimeContext } from './runtimeContext';

export function useMotionRuntime() {
  const context = useContext(RuntimeContext);
  if (!context) throw new Error('useMotionRuntime must be used inside MotionRuntimeProvider');
  return context;
}
```

## `src/motion/usePageTransitionMode.ts`

```ts
import { useContext } from 'react';
import { PageTransitionContext } from './pageTransitionContext';

export function usePageTransitionMode() {
  return useContext(PageTransitionContext);
}
```

## `src/motion/useReducedMotion.ts`

```ts
import { useContext } from 'react';
import { ReducedMotionContext } from './reducedMotionContext';

export function useReducedMotion() {
  const context = useContext(ReducedMotionContext);
  if (!context) throw new Error('useReducedMotion must be used inside ReducedMotionProvider');
  return context;
}
```

## `src/motion/useReveal.ts`

```ts
import { useEffect, useRef, type RefObject } from 'react';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';

type RevealOptions = {
  offset?: number;
  duration?: number;
  start?: string;
};

export function useReveal<T extends HTMLElement = HTMLElement>(options: RevealOptions = {}): RefObject<T> {
  const ref = useRef<T>(null);
  const { runtime, ready, reducedMotion } = useMotionRuntime();
  const { offset = motionTokens.revealOffset, duration = motionTokens.durationReveal, start = 'top 88%' } = options;

  useEffect(() => {
    const element = ref.current;
    if (!ready || reducedMotion || !runtime || !element) return;

    const animation = runtime.gsap.fromTo(
      element,
      { opacity: 0, y: offset },
      { opacity: 1, y: 0, duration, ease: motionTokens.easePrecise, paused: true },
    );
    const trigger = runtime.ScrollTrigger.create({
      trigger: element,
      start,
      once: true,
      onEnter: () => animation.play(),
    });

    return () => {
      trigger.kill();
      animation.kill();
      runtime.gsap.set(element, { clearProps: 'opacity,transform' });
    };
  }, [duration, offset, ready, reducedMotion, runtime, start]);

  return ref;
}
```

## `src/motion/useSplitLines.ts`

```ts
import { useEffect, useRef, type RefObject } from 'react';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';

export function useSplitLines<T extends HTMLElement = HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);
  const { runtime, ready, reducedMotion } = useMotionRuntime();

  useEffect(() => {
    const element = ref.current;
    if (!ready || reducedMotion || !runtime || !element) return;

    const originalNodes = Array.from(element.childNodes, (node) => node.cloneNode(true));
    const originalLabel = element.getAttribute('aria-label');
    const fullText = element.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    if (!fullText) return;

    element.setAttribute('aria-label', fullText);
    const runs = fullText.match(/\S+\s*/g) ?? [fullText];
    const wordElements = runs.map((run) => {
      const word = document.createElement('span');
      word.className = 'split-word';
      word.textContent = run;
      return word;
    });
    let animation: { kill: () => void; play: () => unknown } | null = null;
    let trigger: { kill: () => void } | null = null;
    let didReveal = false;
    let frame = 0;

    const buildLines = () => {
      animation?.kill();
      trigger?.kill();
      element.replaceChildren(...wordElements);

      const groups: HTMLElement[][] = [];
      let lastTop = Number.NaN;
      for (const word of wordElements) {
        const top = word.offsetTop;
        if (groups.length === 0 || top !== lastTop) groups.push([]);
        groups[groups.length - 1].push(word);
        lastTop = top;
      }

      const lineContents = groups.map((words) => {
        const inner = document.createElement('span');
        inner.className = 'split-line-inner';
        inner.append(...words);
        return inner;
      });
      const lines = groups.map((_, index) => {
        const line = document.createElement('span');
        line.className = 'split-line';
        line.append(lineContents[index]);
        return line;
      });
      element.replaceChildren(...lines);

      if (didReveal) {
        runtime.gsap.set(lineContents, { clearProps: 'opacity,transform' });
        return;
      }

      animation = runtime.gsap.fromTo(
        lineContents,
        { yPercent: 105, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.58, stagger: 0.075, ease: motionTokens.easePrecise, paused: true },
      );
      trigger = runtime.ScrollTrigger.create({
        trigger: element,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          didReveal = true;
          animation?.play();
        },
      });
    };

    const scheduleBuild = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(buildLines);
    };

    buildLines();
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleBuild);
    resizeObserver?.observe(element);
    if (!resizeObserver) window.addEventListener('resize', scheduleBuild);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', scheduleBuild);
      trigger?.kill();
      animation?.kill();
      element.replaceChildren(...originalNodes);
      if (originalLabel === null) element.removeAttribute('aria-label');
      else element.setAttribute('aria-label', originalLabel);
    };
  }, [ready, reducedMotion, runtime]);

  return ref;
}
```

## `src/pages/ContactPage.tsx`

```tsx
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { BodyArea } from '../content/bodyAreas';
import { doctors } from '../content/claims';
import { contact } from '../content/contact';
import { appointmentTimeSlots, clinicOpeningStatus, isOpenDay, todayInKolkata } from '../content/appointment';
import { useSEO, breadcrumbSchema } from '../components/SEO';
import { trackEvent } from '../motion/analytics';
import Container from '../components/Container';
import Section from '../components/Section';

const doctorNames = Object.fromEntries(doctors.map((doctor) => [doctor.slug, doctor.name])) as Record<string, string>;
const regions: Record<BodyArea, string> = { spine: 'Back / spine / neck', shoulder: 'Shoulder', hip: 'Hip', knee: 'Knee', ankle: 'Ankle / foot' };
type Fields = { name: string; age: string; phone: string; email: string; doctor: string; location: string; date: string; time: string; message: string; consent: string };
type Errors = Partial<Record<keyof Fields, string>>;

function cleanMessageValue(value: string, maxLength = 500) {
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, maxLength);
}

export default function ContactPage() {
  const [params, setParams] = useSearchParams();
  const doctorSlug = params.get('doctor') ?? '';
  const area = params.get('area') as BodyArea | null;
  const validArea = area && Object.prototype.hasOwnProperty.call(regions, area) ? area : null;
  const [clinicState, setClinicState] = useState(() => clinicOpeningStatus());
  const isOpen = clinicState.startsWith('Open');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [message, setMessage] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');
  const [submissionChannel, setSubmissionChannel] = useState<'endpoint' | 'whatsapp' | 'fallback' | null>(null);
  const submitting = useRef(false);

  useEffect(() => {
    const sync = () => setClinicState(clinicOpeningStatus());
    sync(); const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useSEO({ title: 'Contact Ortho3Trio | Appointments in Chromepet', description: 'Request an orthopaedic consultation or second opinion with Ortho3Trio at Dr. Rela Institute & Medical Centre, Chromepet, Chennai.', path: '/contact', jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])] });

  const validate = (data: FormData): Errors => {
    const next: Errors = {};
    const name = String(data.get('name') ?? '').trim();
    const age = Number(data.get('age'));
    const phoneValue = String(data.get('phone') ?? '').trim();
    const phone = phoneValue.replace(/\D/g, '');
    const email = String(data.get('email') ?? '').trim();
    if (!name) next.name = 'Enter your full name.';
    if (!Number.isInteger(age) || age < 1 || age > 120) next.age = 'Enter an age between 1 and 120.';
    if (!(phone.length === 10 || (phone.length === 12 && phone.startsWith('91')))) next.phone = 'Enter a 10-digit Indian mobile number, with or without +91.';
    const preferredDate = String(data.get('date') ?? '').trim();
    const preferredTime = String(data.get('time') ?? '').trim();
    if (preferredDate && (preferredDate < todayInKolkata() || !isOpenDay(preferredDate))) next.date = 'Choose a current or future Monday–Saturday date.';
    if (preferredTime && !appointmentTimeSlots.includes(preferredTime as (typeof appointmentTimeSlots)[number])) next.time = 'Choose one of the listed clinic time slots.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address or leave this field blank.';
    if (!data.get('consent')) next.consent = 'Please agree to be contacted about this appointment enquiry.';
    return next;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get('website') ?? '').trim()) { setStatus('success'); return; }
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('idle');
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const payload = {
      name: cleanMessageValue(String(data.get('name') ?? ''), 100),
      age: Number(data.get('age')),
      phone: cleanMessageValue(String(data.get('phone') ?? ''), 30),
      email: cleanMessageValue(String(data.get('email') ?? ''), 120),
      doctor: String(data.get('doctor') ?? 'not-sure'),
      location: cleanMessageValue(String(data.get('location') ?? ''), 120),
      date: String(data.get('date') ?? ''),
      time: String(data.get('time') ?? ''),
      area: validArea ? regions[validArea] : '',
      message: cleanMessageValue(String(data.get('message') ?? ''), 500),
      consent: Boolean(data.get('consent')),
    };
    const doctor = doctorNames[payload.doctor] ?? 'Not sure - please help me choose';
    const template = [
      "Hello, I'd like to request an appointment at Ortho3Trio.",
      `Name: ${cleanMessageValue(payload.name, 100)}`,
      `Age: ${payload.age}`,
      `Phone: ${cleanMessageValue(payload.phone, 30)}`,
      payload.email ? `Email: ${cleanMessageValue(payload.email, 120)}` : '',
      `Preferred doctor: ${doctor}`,
      payload.location ? `Preferred location: ${cleanMessageValue(payload.location, 120)}` : '',
      payload.date ? `Preferred date: ${payload.date}` : '',
      payload.time ? `Preferred time: ${payload.time}` : '',
      payload.area ? `Area of concern: ${payload.area}` : '',
      payload.message ? `Message: ${cleanMessageValue(payload.message)}` : '',
    ].filter(Boolean).join('\n');
    const waNumber = contact.phoneHref.replace(/\D/g, '');
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(template)}`;
    setWhatsappLink(waUrl);

    // Open the tab during the form's user gesture so browsers do not block the redirect after the request returns.
    const whatsappWindow = window.open('about:blank', '_blank');
    if (whatsappWindow) whatsappWindow.opener = null;
    const openWhatsApp = () => {
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.location.replace(waUrl);
      trackEvent('whatsapp_tap', { placement: 'appointment-form' });
    };

    submitting.current = true;
    setStatus('sending'); setMessage('');
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (!endpoint) {
        if (import.meta.env.DEV) {
          console.info('[Ortho3Trio appointment request: development only]', payload);
        }
        setSubmissionChannel('whatsapp');
        setStatus('success');
        openWhatsApp();
      } else {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Request failed');
        setSubmissionChannel('endpoint');
        setStatus('success');
        openWhatsApp();
      }
      trackEvent('form_submit', { status: endpoint ? 'success' : 'whatsapp' });
    } catch {
      setSubmissionChannel('fallback');
      setStatus('success');
      setMessage('The website form could not confirm receipt. Your message is ready in WhatsApp; review and send it there to contact the clinic.');
      openWhatsApp();
      trackEvent('form_submit', { status: 'whatsapp_fallback' });
    } finally {
      submitting.current = false;
    }
  };

  const clearArea = () => { params.delete('area'); setParams(params, { replace: true }); };
  if (status === 'success') return <section className="contact-success" aria-labelledby="contact-success-title"><p className="eyebrow">Appointment request / ready</p><h1 id="contact-success-title">{submissionChannel === 'endpoint' ? 'Thank you. The clinic team has your request.' : 'Your appointment message is ready.'}</h1><p>{submissionChannel === 'endpoint' ? 'Our team will call you to confirm your appointment during working hours. WhatsApp also opened with the same details prefilled; review and send that message if you want to continue there.' : message || 'Review the prefilled message in WhatsApp and press Send there to share it with the clinic.'}</p><a className="button-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">Continue in WhatsApp <span aria-hidden="true">↗</span></a><a className="text-link" href={`tel:${contact.phoneHref}`}>Call {contact.phone}</a></section>;

  return <Section spacing="standard" className="contact-page" aria-labelledby="contact-page-title">
    <Container className="contact-page__container">
    <header className="contact-page__heading"><p className="eyebrow">Contact and appointments</p><h1 id="contact-page-title">Start a conversation.</h1><p>The team welcomes second opinions, sports injury assessments and surgical consultations.</p></header>
    <div className="contact-page__layout"><form id="appointment-form" className="contact-page__form" onSubmit={submit} noValidate>
      <div className="contact-page__form-heading"><p className="eyebrow">Appointment request</p><p><span aria-hidden="true">*</span> Required</p></div>
      {validArea && <div className="contact-page__prefill" role="status"><span>Area selected</span><strong>{regions[validArea]}</strong><button type="button" onClick={clearArea}>Remove</button></div>}
      {doctorNames[doctorSlug] && <div className="contact-page__prefill" role="status"><span>Preferred doctor</span><strong>{doctorNames[doctorSlug]}</strong><button type="button" onClick={() => { params.delete('doctor'); setParams(params, { replace: true }); }}>Remove</button></div>}
      <div className="contact-page__fields">
        <Field name="name" label="Full name" required error={errors.name}><input id="name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} /></Field>
        <Field name="age" label="Age" required error={errors.age}><input id="age" name="age" type="number" inputMode="numeric" min="1" max="120" aria-invalid={Boolean(errors.age)} aria-describedby={errors.age ? 'age-error' : undefined} /></Field>
        <Field name="phone" label="Phone number" required error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} /></Field>
        <Field name="email" label="Email" optional error={errors.email}><input id="email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} /></Field>
        <Field name="doctor" label="Preferred doctor"><select id="doctor" name="doctor" defaultValue={doctorNames[doctorSlug] ? doctorSlug : 'not-sure'}><option value="not-sure">Not Sure - Help Me Choose</option>{doctors.map((doctor) => <option key={doctor.slug} value={doctor.slug}>{doctor.name}</option>)}</select></Field>
        <Field name="location" label="Preferred location" optional><select id="location" name="location" defaultValue=""><option value="">Select a location (optional)</option><option value="Dr. Rela Institute & Medical Centre">Dr. Rela Institute &amp; Medical Centre</option></select></Field>
        <Field name="date" label="Preferred date" optional error={errors.date}><input id="date" name="date" type="date" min={todayInKolkata()} aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? 'date-error' : undefined} /></Field>
        <Field name="time" label="Preferred time" optional error={errors.time}><select id="time" name="time" defaultValue="" aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'time-error' : undefined}><option value="">Select a time slot</option>{appointmentTimeSlots.map((slot) => <option key={slot}>{slot}</option>)}</select></Field>
        <Field name="message" label="Message / condition" optional wide><textarea id="message" name="message" rows={4} /></Field>
      </div>
      <label className="honeypot" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent-field"><input name="consent" type="checkbox" value="yes" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} /><span>I agree to be contacted by the clinic about this appointment enquiry.</span></label>
      {errors.consent && <p className="field-error" id="consent-error" role="alert">{errors.consent}</p>}
      <p className="contact-page__privacy-note">Your details are used to respond to this enquiry. Read the <Link to="/privacy">privacy policy</Link>.</p>
      {status === 'sending' && <p className="contact-page__draft-status" role="status" aria-live="polite">Submitting your request…</p>}
      <button className="contact-page__submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request...' : 'Send Appointment Request'} <span aria-hidden="true">↗</span></button>
      <p className="contact-page__form-note">After you submit, WhatsApp opens with your details prefilled. The website also sends the form to the clinic if an appointment endpoint is configured. Review the WhatsApp draft and press Send there to share it.</p>
    </form>
    <aside className="contact-page__details" aria-label="Clinic contact details"><p className="eyebrow">Clinic details</p><div className={`open-chip${isOpen ? ' is-open' : ''}`}><span aria-hidden="true" />{clinicState} <span>IST / Mon-Sat, 9 AM-8 PM</span></div><address>Dr. Rela Institute &amp; Medical Centre<br />No. 7, CLC Works Road<br />Chromepet, Chennai - 600044</address><a href={`tel:${contact.phoneHref}`} onClick={() => trackEvent('call_tap', { placement: 'contact-card' })}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><Link className="directions-link" to="/#visit-us">View clinic location <span aria-hidden="true">↗</span></Link><p className="contact-page__hours">Clinic open / Monday-Saturday, 9:00 AM-8:00 PM</p>
      <div className="contact-page__specialist-hours"><p className="contact-page__details-label">Doctor consultation hours / Mon-Sat</p>{doctors.map((doctor) => <div className="contact-page__hours-row" key={doctor.slug}><span>{doctor.name}</span><span>{doctor.hours}</span></div>)}</div>
      <div className="what-to-bring"><p className="contact-page__details-label">What to bring</p><ul><li>Previous scans and reports</li><li>Medication list</li><li>Identification</li></ul></div>
    </aside></div>
    </Container>
  </Section>;
}

function Field({ name, label, required, optional, error, wide, children }: { name: string; label: string; required?: boolean; optional?: boolean; error?: string; wide?: boolean; children: React.ReactNode }) {
  return <div className={`contact-page__field${wide ? ' contact-page__field--wide' : ''}`}><label htmlFor={name}><span>{label} {required && <b aria-hidden="true">*</b>} {optional && <small>Optional</small>}</span></label>{children}{error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}</div>;
}
```

## `src/pages/ContentPages.tsx`

```tsx
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PracticeTeamImage from '../components/PracticeTeamImage';
import DoctorPortrait from '../components/DoctorPortrait';
import Container from '../components/Container';
import Section from '../components/Section';
import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';

type IntroMedia = {
  src: string;
  srcSet?: string;
  alt: string;
};

function PageIntro({ eyebrow, title, summary, media }: { eyebrow: string; title: string; summary: string; media?: IntroMedia }) {
  return (
    <header className={`editorial-intro${media ? ' editorial-intro--split' : ''}`}>
      <div className="editorial-intro__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{summary}</p>
      </div>
      {media && (
        <figure className="editorial-intro__media">
          <img
            src={media.src}
            srcSet={media.srcSet}
            sizes="(max-width: 900px) calc(100vw - 32px), 540px"
            alt={media.alt}
            width={1200}
            height={750}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      )}
    </header>
  );
}

export function AboutPage() {
  const differentiators = [
    'True sub-specialisation.',
    'Cross-consultation.',
    'Coordinated imaging, anaesthesia, physiotherapy and inpatient care at Rela Hospital, Chromepet.',
    'Evidence-first medicine.',
    'Plans explained in plain language.',
  ];
  useSEO({
    title: 'About Ortho3Trio | Orthopaedic specialists in Chromepet',
    description: 'Meet the three orthopaedic surgeons and learn how Ortho3Trio coordinates specialist care at Dr. Rela Institute & Medical Centre in Chromepet.',
    path: '/about',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
  });
  return (
    <Container className="editorial-page about-page">
      <PageIntro eyebrow="About Ortho3Trio" title="Orthopaedic care from three focused specialists." summary="Three senior surgeons formed Ortho3Trio at Dr. Rela Institute & Medical Centre. Each focuses on a defined area, with cross-consultation for cases that overlap." />
      <section className="about-statement dark-panel" aria-labelledby="about-statement-title" data-header-theme="dark">
        <p className="eyebrow">Our philosophy</p>
        <h2 id="about-statement-title">Care should fit the life you want to return to.</h2>
        <p>Orthopaedic care should not feel like a conveyor belt. Treatment should fit the patient's life and be delivered by the specialist best suited to the case.</p>
      </section>
      <section className="editorial-section" aria-labelledby="about-model-title">
        <div className="editorial-section__label"><p className="eyebrow">The model</p><h2 id="about-model-title">A shared care setting.</h2></div>
        <ol className="numbered-list">
          {differentiators.map((item, index) => <li key={item}><span>{`0${index + 1}`}</span><p>{item}</p></li>)}
        </ol>
      </section>
      <figure className="about-team-visual">
        <PracticeTeamImage className="about-team-visual__picture" alt="The three Ortho3Trio surgeons in blue scrubs with Dr. Rela Institute & Medical Centre behind them." />
        <figcaption>
          <span className="eyebrow">CHROMEPET / DR. RELA INSTITUTE &amp; MEDICAL CENTRE</span>
          <span>Three orthopaedic specialists working in one hospital setting.</span>
        </figcaption>
      </figure>
      <section className="editorial-section team-list" aria-labelledby="about-team-title">
        <div className="editorial-section__label"><p className="eyebrow">The specialists</p><h2 id="about-team-title">Different disciplines, one place to begin.</h2></div>
        {doctorProfiles.map((doctor, index) => (
          <article className={`team-feature team-feature--${index + 1}`} key={doctor.slug}>
            <div className="team-feature__index" aria-hidden="true"><span>{`0${index + 1}`}</span><small>{doctor.title}</small></div>
            <DoctorPortrait className="profile-portrait team-feature__portrait" doctor={doctor} />
            <div className="team-feature__copy">
              <h3>{doctor.name}</h3><p>{doctor.focus}</p>
              <div className="credential-list">{doctor.credentials.map((credential) => <span key={credential}>{credential}</span>)}</div>
              <p className="team-feature__hours">Mon-Sat / {doctor.hours}</p>
              <Link className="text-link" to={`/specialists/${doctor.slug}`}>View profile <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </section>
    </Container>
  );
}

export function SpecialistPage() {
  const { slug = '' } = useParams();
  const doctor = doctorProfiles.find((profile) => profile.slug === slug);
  useSEO({
    title: doctor ? `${doctor.name} | Ortho3Trio ${doctor.title}` : 'Specialist profile | Ortho3Trio',
    description: doctor ? `${doctor.name} sees patients at Dr. Rela Institute & Medical Centre, Chromepet. Read about areas of focus and consultation hours.` : 'This specialist profile is not available.',
    path: doctor ? `/specialists/${doctor.slug}` : '/specialists',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, ...(doctor ? [{ name: doctor.name, path: `/specialists/${doctor.slug}` }] : [])])],
  });
  if (!doctor) return <NotFoundPage />;
  return (
    <Container as="article" className="editorial-page specialist-page">
      <PageIntro eyebrow="Specialist profile" title={doctor.name} summary={doctor.title} />
      <div className="specialist-profile-layout">
        <aside className="specialist-profile-layout__schedule"><DoctorPortrait className="profile-portrait specialist-profile-layout__photo" doctor={doctor} /><p className="eyebrow">Consultation hours</p><strong>Monday–Saturday</strong><span>{doctor.hours}</span><p>Dr. Rela Institute &amp; Medical Centre<br />Chromepet, Chennai</p></aside>
        <div className="specialist-profile-layout__body">
          <section><p className="eyebrow">Credentials</p><ul className="credential-list credential-list--large">{doctor.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul></section>
          <section><p className="eyebrow">Role</p><p>{doctor.role}</p></section>
          <section><p className="eyebrow">Areas of focus</p><p>{doctor.focus}</p></section>
          <section><p className="eyebrow">Experience and achievements</p><ul className="profile-achievements">{doctor.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul><p className="claim-note">Profile details are presented as supplied by the practice and require clinic confirmation.</p></section>
          <Link className="button-primary" to={`/contact?doctor=${doctor.slug}`}>Book with {doctor.name} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </Container>
  );
}

export function ServicesPage() {
  const [active, setActive] = useState(0);
  const sectionIds = useMemo(() => serviceCategories.map((item) => `service-category-${item.number}`), []);
  useEffect(() => {
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter((node): node is HTMLElement => !!node);
    if (!('IntersectionObserver' in window) || nodes.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Math.max(0, sectionIds.indexOf(visible.target.id)));
    }, { rootMargin: '-28% 0px -44% 0px', threshold: [0.05, 0.25, 0.5] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionIds]);
  useSEO({
    title: 'Orthopaedic Services | Ortho3Trio Chromepet',
    description: 'Explore sports injury and arthroscopy, spine care and surgery, and joint replacement and trauma services at Ortho3Trio in Chromepet.',
    path: '/services',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])],
  });
  const servicesHeroImageBase = `${import.meta.env.BASE_URL}images/services/orthopaedic-consultation`;
  return (
    <Container className="editorial-page services-page">
      <PageIntro
        eyebrow="Services"
        title="Specialist programmes across three disciplines."
        summary="Orthopaedic consultations across sports injury, spine care, joint replacement and trauma at one clinic."
        media={{
          src: `${servicesHeroImageBase}.webp`,
          srcSet: `${servicesHeroImageBase}-800.webp 800w, ${servicesHeroImageBase}.webp 1200w`,
          alt: 'Orthopaedic specialist discussing a joint treatment plan with a patient in a bright consultation room.',
        }}
      />
      <div className="services-layout">
        <aside className="services-sidebar" aria-label="Service categories"><p className="eyebrow">SERVICE AREAS</p>{serviceCategories.map((category, index) => <a href={`#service-category-${category.number}`} className={active === index ? 'is-active' : ''} key={category.number} aria-current={active === index ? 'location' : undefined}><span>{category.number}</span>{category.name}</a>)}<p>Each enquiry is matched with the relevant specialist for assessment.</p></aside>
        <div className="services-categories">
          {serviceCategories.map((category, categoryIndex) => (
            <section className="service-category" id={sectionIds[categoryIndex]} key={category.number} onMouseEnter={() => setActive(categoryIndex)} aria-labelledby={`service-title-${category.number}`}>
              <p className="eyebrow">{category.number} / {category.name}</p><h2 id={`service-title-${category.number}`}>{category.name}</h2>
              <p className="service-category__lead">Lead surgeon / <Link to={`/specialists/${category.lead.slug}`}>{category.lead.name}</Link></p>
              <ol className="procedure-list">
                {category.procedures.map((procedure, index) => (
                  <li key={procedure.slug} onMouseEnter={() => setActive(categoryIndex)}>
                    <Link className="procedure-list__media" to={`/services/${procedure.slug}`} aria-label={`View ${procedure.name}`}>
                      <img
                        src={procedure.image}
                        srcSet={procedure.imageSrcSet}
                        sizes="(max-width: 700px) calc(100vw - 32px), 240px"
                        alt={procedure.imageAlt}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="procedure-list__body">
                      <div className="procedure-list__meta">
                        <span className="procedure-list__number">{category.number}.{index + 1}</span>
                        <span className="procedure-list__region">{procedure.region}</span>
                      </div>
                      <h3><Link to={`/services/${procedure.slug}`}>{procedure.name}</Link></h3>
                      <p>{procedure.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link className="text-link" to={`/contact?doctor=${category.lead.slug}`}>Book with {category.lead.name} <span aria-hidden="true">↗</span></Link>
            </section>
          ))}
        </div>
      </div>
      <section className="cross-specialty dark-panel" data-header-theme="dark"><p className="eyebrow">Across specialties</p><h2>Injury crossing specialties?</h2><p>Your case is reviewed jointly, in one facility, with one unified plan.</p><Link className="button-light" to="/contact">Not sure which service you need? <span aria-hidden="true">↗</span></Link></section>
    </Container>
  );
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = serviceCategories.flatMap((category) => category.procedures.map((procedure) => ({ ...procedure, category, lead: category.lead }))).find((item) => item.slug === slug);
  useSEO({ title: service ? `${service.name} | Ortho3Trio` : 'Service | Ortho3Trio', description: service ? `${service.name} consultations at Ortho3Trio, Dr. Rela Institute & Medical Centre, Chromepet.` : 'This service page is not available.', path: service ? `/services/${slug}` : '/services', jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, ...(service ? [{ name: service.name, path: `/services/${slug}` }] : [])])] });
  if (!service) return <NotFoundPage />;
  return <Container as="article" className="editorial-page service-detail-page"><PageIntro eyebrow={service.category.name} title={service.name} summary={service.detail} /><div className="service-detail-layout"><figure className="service-detail-media"><img src={service.image} srcSet={service.imageSrcSet} sizes="(max-width: 900px) calc(100vw - 32px), 520px" alt={service.imageAlt} width={1200} height={750} loading="eager" decoding="async" /></figure><div className="service-detail-specialist"><p className="eyebrow">Lead surgeon</p><h2>{service.lead.name}</h2><p>{service.lead.focus}</p><Link className="text-link" to={`/specialists/${service.lead.slug}`}>Read specialist profile <span aria-hidden="true">↗</span></Link><div className="service-detail-note"><strong>Clinical assessment</strong><p>The appropriate options depend on an individual assessment. Your surgeon will discuss what may be suitable for you.</p></div><Link className="button-primary" to={`/contact?doctor=${service.lead.slug}`}>Book with {service.lead.name} <span aria-hidden="true">↗</span></Link></div></div><Link className="text-link" to="/services">← Back to all services</Link></Container>;
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' | 'medical-disclaimer' }) {
  const data = {
    privacy: { title: 'Privacy Policy', description: 'How appointment enquiry information is handled on this Ortho3Trio website.' },
    terms: { title: 'Terms of Service', description: 'Draft terms for use of the Ortho3Trio website.' },
    'medical-disclaimer': { title: 'Medical Disclaimer', description: 'General information and limitations of the information on this website.' },
  }[kind];
  useSEO({ title: `${data.title} | Ortho3Trio`, description: data.description, path: `/${kind}` });
  return <Container as="article" className="editorial-page legal-page"><PageIntro eyebrow="Clinic information" title={data.title} summary="Draft: to be reviewed by the clinic." /><p className="draft-note">Draft: to be reviewed by the clinic.</p>
    {kind === 'privacy' && <><h2>Information you choose to send</h2><p>Appointment enquiry details may include your name, age, phone number, email address, preferred doctor, location and a description of your concern. If configured, the website sends the form to the clinic's appointment endpoint. After submission, WhatsApp opens with those details prefilled in a message to the clinic. The message is not sent until you press Send in WhatsApp. If no endpoint is configured, WhatsApp is the available contact path.</p><h2>Use and sharing</h2><p>Information is intended to help the clinic respond to your enquiry. Do not include urgent or highly sensitive information in a website form. Contact the clinic directly by phone for time-sensitive matters. The clinic should confirm its retention, access and deletion practices before this draft is published.</p><h2>Cookies and analytics</h2><p>This site stores your reduced-motion preference in local storage. Optional analytics are disabled unless a measurement ID is configured.</p></>}
    {kind === 'terms' && <><h2>Website information</h2><p>This website provides general information about Ortho3Trio and its services. Use of the website does not establish a doctor-patient relationship. Appointment availability and service details are subject to confirmation by the clinic.</p><h2>Acceptable use</h2><p>Use the website lawfully and do not rely on it as a substitute for a medical examination or urgent care. Contact the clinic if you need help arranging an appointment.</p><h2>Updates</h2><p>The clinic should review and approve these draft terms, including governing law and contact information, before publication.</p></>}
    {kind === 'medical-disclaimer' && <><h2>General information</h2><p>Information on this site is general and does not replace an examination by a qualified doctor. Outcomes vary by patient.</p><p>Only a qualified clinician who has assessed you can advise on a diagnosis, treatment options and expected recovery. Seek urgent medical attention for emergencies.</p></>}
  </Container>;
}

export function NotFoundPage() {
  useSEO({ title: 'Page not found | Ortho3Trio', description: 'This page is not available. Return to Ortho3Trio home or contact the clinic.', path: '/404' });
  return <Section spacing="none" className="not-found-section"><Container className="not-found-page"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn't available.</h1><p>Return to the Ortho3Trio home page or contact the clinic for help.</p><Link className="button-primary" to="/">Return home <span aria-hidden="true">↗</span></Link></Container></Section>;
}
```

## `src/pages/HomePage.tsx`

```tsx
import { useCallback, useState } from 'react';
import Container from '../components/Container';
import CountUp from '../components/CountUp';
import Icon from '../components/Icon';
import PracticeImageCarousel from '../components/PracticeImageCarousel';
import PrimaryButton from '../components/PrimaryButton';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import { claims } from '../content/claims';
import HomeSections from './HomeSections';

const practiceFactIds = ['combined-experience', 'surgery-volume', 'specialist-count', 'clinic-count'];
const practiceFacts = practiceFactIds.flatMap((id) => {
  const claim = claims.find((item) => item.id === id);
  if (!claim) return [];
  const splitAt = claim.text.indexOf(' ');
  return [{ value: claim.text.slice(0, splitAt), label: claim.text.slice(splitAt + 1) }];
});

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const changeSlide = useCallback((index: number) => setActiveSlide(index), []);

  return <>
    <Section spacing="none" className="home-hero" aria-labelledby="home-hero-title">
      <Container className="home-hero__container">
        <div className="home-hero__copy">
          <Reveal as="p" className="eyebrow home-hero__eyebrow" variant="fade" duration={0.6}>Orthopaedics / Chromepet, Chennai</Reveal>
          <h1 id="home-hero-title" className="home-hero__title">
            <span className="home-hero__title-line"><span>Three Specialists.</span></span>
            <span className="home-hero__title-line"><span>One <em>Spine-to-Sole</em></span></span>
            <span className="home-hero__title-line"><span>Promise.</span></span>
          </h1>
          <Reveal as="p" className="home-hero__intro" delay={0.42} duration={0.7}>
            Ortho3Trio brings together three of Chennai’s orthopaedic surgeons: one roof, every joint, no guesswork.
          </Reveal>
          <Reveal className="home-hero__actions" delay={0.56} duration={0.7}>
            <PrimaryButton size="regular" className="home-hero__primary" to="/contact">
              <span>Book an appointment</span>
              <Icon name="arrow" className="cta-icon" />
            </PrimaryButton>
            <a className="home-hero__secondary" href="#home-specialists-title">
              <span className="home-hero__secondary-inner">
                <span>Meet the specialists</span>
                <Icon name="arrowDown" className="cta-icon" />
              </span>
            </a>
          </Reveal>
        </div>
        <PracticeImageCarousel activeIndex={activeSlide} onActiveIndexChange={changeSlide} paused={carouselPaused} onPausedChange={setCarouselPaused} />
      </Container>
    </Section>
    <section className="home-hero__metrics" aria-label="Practice facts">
      <Container className="home-hero__fact-strip">
        {practiceFacts.map((fact) => (
          <div className="home-hero__fact" key={fact.label}>
            <CountUp value={fact.value} />
            <span>{fact.label}</span>
          </div>
        ))}
      </Container>
    </section>
    <HomeSections />
  </>;
}
```

## `src/pages/HomeSections.tsx`

```tsx
import { Link } from 'react-router-dom';
import { doctorProfiles, serviceCategories } from '../content/site';
import { breadcrumbSchema, useSEO } from '../components/SEO';
import AppointmentCard from '../components/AppointmentCard';
import Container from '../components/Container';
import DoctorPortrait from '../components/DoctorPortrait';
import FaqSplit from '../components/FaqSplit';
import PatientVoices from '../components/PatientVoices';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import SymptomGuide from '../components/SymptomGuide';
import Timeline from '../components/Timeline';

function SpecialistProfiles() {
  return <Section spacing="standard" className="home-specialists" aria-labelledby="home-specialists-title">
    <Container>
      <SectionHeader eyebrow="The specialists" title="Three specialists, distinct areas of focus." id="home-specialists-title" description="Meet the surgeons at Dr. Rela Institute &amp; Medical Centre, Chromepet." />
      <div className="home-specialists__list">
        {doctorProfiles.map((doctor, index) => <Reveal key={doctor.slug} className="home-specialists__cell" delay={index * 0.08} duration={0.65}>
          <Link className={`home-doctor home-doctor--${index + 1}`} to={`/specialists/${doctor.slug}`} aria-label={`View ${doctor.name}, ${doctor.title}`}>
            <DoctorPortrait className="home-doctor__portrait" doctor={doctor} />
            <div className="home-doctor__content">
              <p className="eyebrow">{doctor.title}</p>
              <h3 className="home-doctor__name">{doctor.name}</h3>
              <p className="home-doctor__bio">{doctor.focus}</p>
              <div className="home-doctor__footer">
                <span className="home-doctor__hours"><strong>Consultation hours</strong><span>Mon–Sat / {doctor.hours}</span></span>
                <span className="home-doctor__profile-link">View profile <span aria-hidden="true">↗</span></span>
              </div>
            </div>
          </Link>
        </Reveal>)}
      </div>
    </Container>
  </Section>;
}

function ServicesOverview() {
  return <Section spacing="standard" className="home-services" aria-labelledby="home-services-title">
    <Container>
      <SectionHeader eyebrow="Services" title="Specialist programmes across three disciplines." id="home-services-title" description="Explore the services listed by the practice, or contact the clinic if you are unsure where to begin." cta={{ label: 'View all services', to: '/services' }} />
      <div className="home-services__grid">
        {serviceCategories.map((service, index) => (
          <Reveal key={service.number} className="home-services__cell" delay={index * 0.08} duration={0.65}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </Container>
  </Section>;
}

export default function HomeSections() {
  useSEO({
    title: 'Ortho3Trio | Three Specialists. One Spine-to-Sole Promise.',
    description: 'Meet three orthopaedic specialists at Dr. Rela Institute & Medical Centre, Chromepet, Chennai. Explore spine, sports injury, joint replacement and trauma services.',
    path: '/',
    jsonLd: [breadcrumbSchema([{ name: 'Home', path: '/' }])],
  });
  return <>
    <SpecialistProfiles />
    <ServicesOverview />
    <SymptomGuide />
    <Timeline />
    <PatientVoices />
    <FaqSplit />
    <AppointmentCard />
  </>;
}
```

## `src/pages/MotionTestPage.tsx`

```tsx
import { Link } from 'react-router-dom';
import { useMotionRuntime } from '../motion/useMotionRuntime';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useMagnetic } from '../motion/useMagnetic';
import { useReveal } from '../motion/useReveal';
import { useSplitLines } from '../motion/useSplitLines';

export default function MotionTestPage() {
  const splitTitle = useSplitLines<HTMLHeadingElement>();
  const revealPanel = useReveal<HTMLElement>();
  const magneticButton = useMagnetic<HTMLAnchorElement>(0.22);
  const { ready, reducedMotion } = useMotionRuntime();
  const { preferenceSource } = useReducedMotion();

  return (
    <section className="motion-test" aria-labelledby="motion-test-title">
      <p className="eyebrow">Development route · motion systems</p>
      <h1 id="motion-test-title" ref={splitTitle} className="motion-test-title" style={{ viewTransitionName: 'route-heading' }}>
        Motion, with a clear off switch.
      </h1>
      <p className="motion-test-intro">
        This route exercises the scroll reveal, magnetic link, split line heading, route curtain and shared title transition.
      </p>

      <div className={`motion-runtime-status${reducedMotion ? ' is-reduced' : ''}`} role="status" aria-live="polite">
        <span className="motion-status-dot" aria-hidden="true" />
        <span>
          Reduced motion is <strong>{reducedMotion ? 'on' : 'off'}</strong>. Scroll smoothing and reveal motion are {reducedMotion ? 'disabled' : ready ? 'ready' : 'loading'}.
          {' '}Preference: {preferenceSource}.
        </span>
      </div>

      <section ref={revealPanel} className="motion-reveal-panel" aria-labelledby="reveal-heading">
        <span className="motion-demo-index">01 / REVEAL</span>
        <h2 id="reveal-heading">Scroll into view</h2>
        <p>This block reveals once as it enters the viewport when reduced motion is off. The text remains visible when motion is reduced.</p>
      </section>

      <div className="motion-demo-actions">
        <a ref={magneticButton} className="motion-magnetic-link" href="/about">
          <span>Magnetic link · open About</span><span aria-hidden="true">↗</span>
        </a>
        <Link className="motion-route-link" to="/services">Open Services to check the page transition <span aria-hidden="true">↗</span></Link>
      </div>
      <p className="motion-test-note">Use the Reduce motion switch in the footer to confirm that Lenis, reveals and magnetic movement stop. The system preference can be restored there.</p>
    </section>
  );
}
```

## `src/pages/RoutePlaceholder.tsx`

```tsx
import { useLocation, useParams } from 'react-router-dom';

type Props = { label: string };

export default function RoutePlaceholder({ label }: Props) {
  const location = useLocation();
  const params = useParams();
  const routeName = params.slug ? `${label} · ${params.slug}` : label;

  return (
    <section className="route-placeholder" aria-labelledby="placeholder-title">
      <p className="eyebrow">Project scaffold · {routeName}</p>
      <h1 id="placeholder-title" style={{ viewTransitionName: 'route-heading' }}>{label}</h1>
      <p className="placeholder-note">Page content will be added in a later step.</p>
      <span className="placeholder-path">{location.pathname}</span>
    </section>
  );
}
```

## `src/styles/home-v2.css`

```css
/* ==========================================================================
   Ortho3Trio home-v2 — motion, polish and rhythm layer. Loaded AFTER
   styles.css. Organized by concern; every animation has a reduced-motion
   fallback honored via media query AND the site's manual toggle
   (html[data-reduced-motion="true"]).
   ========================================================================== */

/* ---------- §1 Blank-space cleanup: content-driven heights, tighter rhythm ---------- */
main,
.route-shell { min-height: 42vh; }

.home-hero__container {
  min-height: 0;
  padding-block: clamp(20px, 3vw, 44px);
}

.home-hero__fact { min-height: 76px; }

.home-hero__copy > .eyebrow { margin: 0 0 12px; }

.home-doctor__bio { min-height: 0; margin: 10px 0 16px; }
.home-doctor__name,
.home-doctor__content h3 { min-height: 0; }
.service-card h3 { min-height: 0; margin: 18px 0 14px; }
.service-card__chips { min-height: 0; margin-top: 12px; }

.section-heading { margin-bottom: clamp(24px, 3.5vw, 40px); }

/* Section rhythm: override styles.css --section-space re-declaration cleanly. */
.section-shell--standard { padding-block: clamp(56px, 7vw, 96px); }

/* ---------- §2 Reveal primitive states ---------- */
.reveal { contain: paint; }
.reveal.is-revealed { transform: none; }
html[data-reduced-motion="true"] .reveal {
  opacity: 1;
  transform: none;
  transition: none;
}

/* ---------- §3 Hero choreography (first paint) + title line masks ---------- */
.home-hero__title-line { display: block; overflow: hidden; }
.home-hero__title-line > span { display: block; }

@media (prefers-reduced-motion: no-preference) {
  html:not([data-reduced-motion="true"]) .home-hero__title-line > span {
    animation: heroLineRise 0.9s var(--ease-out) both;
  }
  .home-hero__title-line:nth-child(1) > span { animation-delay: 0.08s; }
  .home-hero__title-line:nth-child(2) > span { animation-delay: 0.18s; }
  .home-hero__title-line:nth-child(3) > span { animation-delay: 0.28s; }
  .home-hero__eyebrow { animation: heroFade 0.6s ease-out both; }
  .home-hero__photo-area.practice-carousel__stage {
    animation: heroFrame 1s var(--ease-out) 0.1s both;
  }
}

@keyframes heroLineRise {
  from { transform: translate3d(0, 110%, 0); }
  to   { transform: translate3d(0, 0, 0); }
}
@keyframes heroFade {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes heroFrame {
  from { opacity: 0; transform: scale(0.965); }
  to   { opacity: 1; transform: scale(1); }
}

/* Eyebrow marker: short signal dash before eyebrows outside the hero */
.eyebrow:not(.home-hero__eyebrow)::before {
  content: '';
  width: 22px;
  height: 1.5px;
  margin-right: 10px;
  background: var(--signal);
  display: inline-block;
  vertical-align: middle;
}

/* ---------- §4 Header: scroll-reactive, frosted compact mode, hide-on-scroll ---------- */
.site-header {
  transition: transform 380ms var(--ease-precise), background-color var(--duration-ui) ease,
    border-color var(--duration-ui) ease, box-shadow var(--duration-ui) ease,
    height var(--duration-ui) var(--ease-precise);
}

.site-header.is-compact {
  height: calc(var(--header-height) - 14px);
  background: rgba(234, 243, 239, 0.88);
  backdrop-filter: blur(12px) saturate(1.1);
  -webkit-backdrop-filter: blur(12px) saturate(1.1);
  box-shadow: var(--shadow-header);
}

.site-header.is-compact .header-inner { height: calc(var(--header-height) - 14px); }
.site-header.is-compact .wordmark-logo { height: 34px; }
.site-header.is-compact .wordmark-sub { opacity: 0.72; }

.site-header.is-hidden:not(.menu-open) {
  transform: translate3d(0, -100%, 0);
}

@media (max-width: 900px) {
  .primary-nav.is-open .nav-link {
    animation: menuLinkIn 0.5s var(--ease-out) both;
  }
  .primary-nav.is-open .nav-link:nth-child(1) { animation-delay: 0.05s; }
  .primary-nav.is-open .nav-link:nth-child(2) { animation-delay: 0.11s; }
  .primary-nav.is-open .nav-link:nth-child(3) { animation-delay: 0.17s; }
  .primary-nav.is-open .nav-link:nth-child(4) { animation-delay: 0.23s; }
  .primary-nav.is-open .primary-nav__actions {
    animation: menuLinkIn 0.5s var(--ease-out) 0.3s both;
  }
  .primary-nav {
    transition: opacity var(--duration-ui) ease, visibility var(--duration-ui) ease,
      transform var(--duration-ui) var(--ease-out);
    transform: translateY(-8px);
  }
  .primary-nav.is-open { transform: translateY(0); }
}

@keyframes menuLinkIn {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

/* ---------- §5 Hero carousel: ken-burns, direction-aware slides, autoplay progress ---------- */
.practice-carousel__slide { z-index: 1; }
.practice-carousel__slide.is-active { z-index: 2; }
.practice-carousel__slide.is-next { z-index: 1; }

.practice-carousel[data-direction="forward"] .practice-carousel__slide:not(.is-active) .practice-carousel__image {
  transform: translate3d(12px, 0, 0) scale(1);
}
.practice-carousel[data-direction="back"] .practice-carousel__slide:not(.is-active) .practice-carousel__image {
  transform: translate3d(-12px, 0, 0) scale(1);
}

.practice-carousel__image {
  transition: transform 600ms var(--ease-out), opacity 500ms var(--ease-precise);
}

html:not([data-reduced-motion="true"]) .practice-carousel__slide.is-active .practice-carousel__image {
  animation: kenBurns 7.5s var(--ease-in-out) both;
}

@keyframes kenBurns {
  from { transform: scale(1); }
  to   { transform: scale(1.055); }
}

.practice-carousel-controls__pause { position: relative; overflow: hidden; }
html:not([data-reduced-motion="true"]) .practice-carousel-controls__pause[data-autoplay-running="true"]::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(var(--clinical) var(--autoplay-progress, 0%), transparent 0);
  opacity: 0.14;
  animation: autoplayReset 6s linear;
}
@keyframes autoplayReset { from { --autoplay-progress: 0%; } to { --autoplay-progress: 100%; } }
@property --autoplay-progress { syntax: '<percentage>'; inherits: false; initial-value: 0%; }

.practice-carousel__stage:focus-visible {
  outline: 2px solid var(--clinical);
  outline-offset: 4px;
}

/* ---------- §6 Cards: lift + focus parity, portrait zoom, gradient veil ---------- */
.home-doctor,
.service-card {
  box-shadow: var(--shadow-card);
}

.home-doctor:hover,
.home-doctor:focus-visible,
.service-card:hover,
.service-card:focus-visible {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lift);
}

html[data-reduced-motion="true"] .home-doctor:hover,
html[data-reduced-motion="true"] .home-doctor:focus-visible,
html[data-reduced-motion="true"] .service-card:hover,
html[data-reduced-motion="true"] .service-card:focus-visible {
  transform: none;
}

.home-doctor__portrait img,
.service-card__media img {
  transition: transform var(--duration-ui) var(--ease-precise), filter var(--duration-ui) ease;
}

.home-doctor:hover .home-doctor__portrait img,
.home-doctor:focus-visible .home-doctor__portrait img,
.service-card:hover .service-card__media img,
.service-card:focus-visible .service-card__media img {
  transform: scale(1.04);
}

.service-card__media { position: relative; }
.service-card__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgba(9, 47, 50, 0.38));
  opacity: 0;
  transition: opacity var(--duration-ui) ease;
  pointer-events: none;
}
.service-card:hover .service-card__media::after,
.service-card:focus-visible .service-card__media::after { opacity: 1; }

.service-card { position: relative; overflow: hidden; height: 100%; }
.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--clinical), var(--mint));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 420ms var(--ease-draw);
}
.service-card:hover::before,
.service-card:focus-visible::before { transform: scaleX(1); }

.home-doctor__profile-link span,
.service-card__link svg {
  transition: transform var(--duration-ui) var(--ease-precise);
}
.home-doctor:hover .home-doctor__profile-link span,
.home-doctor:focus-visible .home-doctor__profile-link span,
.service-card:hover .service-card__link svg,
.service-card:focus-visible .service-card__link svg {
  transform: translate(2px, -2px);
}

/* Reveal wrappers inside 3-column home grids preserve equal height & tablet spanning */
.home-specialists__cell,
.home-services__cell { display: grid; }
.home-specialists__cell > .home-doctor,
.home-services__cell > .service-card { grid-area: 1 / 1; height: 100%; }
.home-specialists__cell.is-revealed,
.home-services__cell.is-revealed { transform: none; }

@media (max-width: 1020px) {
  .home-specialists__cell:last-child { grid-column: 1 / -1; }
  .home-specialists__cell:last-child .home-doctor__portrait { height: clamp(210px, 30vw, 300px); }
}
@media (max-width: 760px) {
  .home-specialists__cell:last-child { grid-column: auto; }
}

/* ---------- §7 Scroll progress bar: gradient ---------- */
.scroll-progress {
  background: linear-gradient(90deg, var(--clinical), var(--signal));
  box-shadow: 0 1px 6px rgba(0, 120, 120, 0.35);
  height: 3px;
}

/* ---------- §8 Timeline draw ---------- */
.visit-timeline__steps::after {
  width: 100%;
  left: 0;
  right: 0;
  top: 22px;
  transform: scaleX(0);
  transform-origin: left center;
  background: linear-gradient(90deg, var(--clinical), var(--mint));
  transition: transform 1100ms var(--ease-draw) 150ms;
}
.visit-timeline__steps.is-visible::after { transform: scaleX(1); }

@media (max-width: 760px) {
  .visit-timeline__steps::after {
    top: 22px;
    bottom: 22px;
    left: 37px;
    right: auto;
    width: 1px;
    height: auto;
    transform: scaleY(0);
    transform-origin: top center;
  }
  .visit-timeline__steps.is-visible::after { transform: scaleY(1); }
}

.visit-timeline__number {
  transition: transform 500ms var(--ease-spring) 100ms, box-shadow 500ms ease;
}
.visit-timeline__steps.is-visible .visit-timeline__number {
  animation: nodePop 0.55s var(--ease-spring) both;
}
.visit-timeline__steps.is-visible .visit-timeline__step:nth-child(1) .visit-timeline__number { animation-delay: 0.1s; }
.visit-timeline__steps.is-visible .visit-timeline__step:nth-child(2) .visit-timeline__number { animation-delay: 0.2s; }
.visit-timeline__steps.is-visible .visit-timeline__step:nth-child(3) .visit-timeline__number { animation-delay: 0.3s; }
.visit-timeline__steps.is-visible .visit-timeline__step:nth-child(4) .visit-timeline__number { animation-delay: 0.4s; }
.visit-timeline__steps.is-visible .visit-timeline__step:nth-child(5) .visit-timeline__number { animation-delay: 0.5s; }

@keyframes nodePop {
  from { transform: scale(0.75); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}

/* ---------- §9 Appointment form: tactile submit, status animation ---------- */
.quick-request__submit { position: relative; overflow: hidden; }
.quick-request__submit:not(:disabled)::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 45%;
  left: -60%;
  background: linear-gradient(100deg, transparent, rgba(234, 243, 239, 0.32), transparent);
  transform: skewX(-18deg);
  pointer-events: none;
}
.quick-request__submit:not(:disabled):hover::after {
  animation: sheen 0.8s var(--ease-in-out);
}
@keyframes sheen {
  from { left: -60%; }
  to   { left: 120%; }
}

.quick-request__submit[data-status="success"] {
  background: #164E40;
  border-color: #164E40;
}

.quick-request[data-status="sending"] .quick-request__submit-label { opacity: 0.75; }

svg.is-spinning { animation: spin 900ms linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.quick-request__status {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  animation: noticeIn 0.45s var(--ease-out) both;
}
.quick-request__status svg { width: 16px; height: 16px; flex: 0 0 16px; margin-top: 1px; }
@keyframes noticeIn {
  from { opacity: 0; transform: translate3d(0, -6px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

.quick-request__field input:focus,
.quick-request__field select:focus {
  box-shadow: var(--focus-ring);
}

/* ---------- §10 Floating actions: pulse ring + back-to-top ---------- */
.floating-whatsapp::before {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid rgba(149, 69, 51, 0.4);
  animation: pulseRing 2.8s ease-out infinite;
  pointer-events: none;
  opacity: 0;
}
.floating-whatsapp { transition: transform var(--duration-fast) var(--ease-spring), background-color var(--duration-micro) ease, opacity 150ms ease, visibility 150ms ease; }
.floating-whatsapp:hover { transform: translateY(-2px) scale(1.05); }

@keyframes pulseRing {
  0%   { transform: scale(0.85); opacity: 0; }
  40%  { opacity: 0.7; }
  100% { transform: scale(1.35); opacity: 0; }
}

.back-to-top {
  position: fixed;
  z-index: 120;
  right: max(18px, env(safe-area-inset-right));
  bottom: calc(86px + env(safe-area-inset-bottom));
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  color: var(--paper);
  background: var(--night);
  border: 1px solid rgba(234, 243, 239, 0.28);
  border-radius: 50%;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity var(--duration-ui) ease, visibility var(--duration-ui) ease,
    transform var(--duration-ui) var(--ease-spring), background-color var(--duration-micro) ease;
}
.back-to-top.is-visible { opacity: 1; visibility: visible; transform: translateY(0); }
.back-to-top:hover { background: var(--clinical); }
.back-to-top__icon { width: 18px; height: 18px; transform: rotate(180deg); }
.back-to-top:focus-visible { outline: 2px solid var(--signal-ink); outline-offset: 3px; }

@media (max-width: 760px) {
  .back-to-top { display: none; }
}

/* ---------- §11 Symptom guide (interactive triage) ---------- */
.symptom-guide { background: var(--paper); }
.symptom-guide__layout {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(20px, 3vw, 44px);
  align-items: stretch;
}

.symptom-guide__areas {
  min-width: 0;
  border-top: 1px solid var(--line);
}
.symptom-guide__area {
  width: 100%;
  min-height: 60px;
  display: grid;
  grid-template-columns: 34px 26px minmax(0, 1fr) 22px;
  align-items: center;
  gap: 12px;
  padding: 6px 10px 6px 2px;
  color: var(--ink);
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  text-align: left;
  cursor: pointer;
  font-size: 15.5px;
  transition: color 180ms ease, background-color 180ms ease, padding-left 180ms var(--ease-precise);
}
.symptom-guide__area:hover,
.symptom-guide__area:focus-visible,
.symptom-guide__area.is-selected {
  color: var(--signal-ink);
  background: #E4EFEA;
  padding-left: 8px;
}
.symptom-guide__area-index {
  color: var(--signal-ink);
  font: 12px var(--font-label);
}
.symptom-guide__area > svg { width: 22px; height: 22px; color: var(--clinical); }
.symptom-guide__area-arrow { width: 16px; height: 16px; justify-self: end; transition: transform 180ms var(--ease-precise); }
.symptom-guide__area:hover .symptom-guide__area-arrow,
.symptom-guide__area.is-selected .symptom-guide__area-arrow { transform: translateX(3px); }

.symptom-guide__panel-wrap { display: grid; min-width: 0; }
.symptom-guide__panel {
  grid-area: 1 / 1;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: clamp(22px, 3vw, 40px);
  background: var(--bone);
  border: 1px solid var(--line);
  border-top: 3px solid var(--signal);
  border-radius: 3px;
  box-shadow: var(--shadow-soft);
  animation: panelSwap 420ms var(--ease-out);
}
.symptom-guide__panel > .eyebrow { margin: 0; color: var(--signal-ink); }
@keyframes panelSwap {
  from { opacity: 0; transform: translate3d(10px, 0, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

.symptom-guide__match { display: grid; grid-template-columns: 108px minmax(0, 1fr); gap: 20px; align-items: center; }
.symptom-guide__match-copy { min-width: 0; display: grid; align-content: center; gap: 4px; }
.symptom-guide__portrait { width: 108px; height: 136px; margin: 0; overflow: hidden; background: var(--paper); border: 1px solid var(--line); border-radius: 3px; }
.symptom-guide__portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center 22%; }
.symptom-guide__match h3 { margin: 0; font-size: clamp(20px, 2vw, 26px); font-weight: 600; letter-spacing: -.03em; }
.symptom-guide__match-title { margin: 2px 0 0; color: var(--signal-ink); font-size: 13px; font-weight: 600; }
.symptom-guide__match-blurb { max-width: 46ch; margin: 10px 0 0; color: var(--ink-2); font-size: 15px; line-height: 1.55; }
.symptom-guide__match-hours { display: flex; flex-wrap: wrap; gap: 4px 10px; margin: 14px 0 0; font-size: 13px; }
.symptom-guide__match-hours strong { color: var(--ink-2); font-weight: 500; }
.symptom-guide__match-hours span { font-weight: 600; }
.symptom-guide__match-actions { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 16px; }
.symptom-guide__cta {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 0 20px;
  color: var(--paper);
  background: var(--clinical);
  border-radius: var(--radius-control);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color var(--duration-micro) ease, transform var(--duration-fast) var(--ease-spring);
}
.symptom-guide__cta:hover { background: var(--clinical-hover); transform: translateY(-1px); }
.symptom-guide__cta--ghost {
  color: var(--signal-ink);
  background: transparent;
  border: 1px solid var(--signal-ink);
}
.symptom-guide__cta--ghost:hover { background: rgba(149, 69, 51, 0.06); }

.symptom-guide__trio { display: grid; gap: 10px; }
.symptom-guide__trio-portrait { width: 108px; height: 76px; margin: 0; overflow: hidden; background: var(--paper); border: 1px solid var(--line); border-radius: 3px; }
.symptom-guide__trio-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center 22%; }

@media (max-width: 900px) {
  .symptom-guide__layout { grid-template-columns: minmax(0, 1fr); }
  .symptom-guide__panel { min-height: 0; }
}
@media (max-width: 640px) {
  .symptom-guide__match { grid-template-columns: 88px minmax(0, 1fr); gap: 14px; }
  .symptom-guide__portrait { width: 88px; height: 112px; }
  .symptom-guide__trio-portrait { width: 88px; height: 62px; }
}

/* ---------- §12 Hero facts: tabular numerals + count highlight ---------- */
.home-hero__fact strong {
  font-variant-numeric: tabular-nums;
  color: var(--ink);
}
.home-hero__fact:hover strong { color: var(--clinical); }
.home-hero__fact { transition: background-color var(--duration-ui) ease; }
.home-hero__fact:hover { background: rgba(234, 243, 239, 0.7); }

/* ---------- §13 Reduced motion: consolidated guards ---------- */
@media (prefers-reduced-motion: reduce) {
  .home-hero__title-line > span,
  .home-hero__eyebrow,
  .home-hero__photo-area.practice-carousel__stage,
  .practice-carousel__image,
  .practice-carousel__slide,
  .visit-timeline__steps.is-visible .visit-timeline__number,
  .primary-nav.is-open .nav-link,
  .primary-nav.is-open .primary-nav__actions,
  .quick-request__status,
  .symptom-guide__panel,
  .floating-whatsapp::before,
  .quick-request__submit:not(:disabled)::after {
    animation: none;
    transition-duration: 150ms;
  }
  .site-header,
  .site-header.is-compact { height: var(--header-height); transition: none; }
  .back-to-top { transition: opacity 150ms ease, visibility 150ms ease; transform: none; }
  .scroll-progress { height: 2px; }
}

html[data-reduced-motion="true"] {
  --duration-hero: 0ms;
  --duration-section: 0ms;
}
html[data-reduced-motion="true"] .home-hero__title-line > span,
html[data-reduced-motion="true"] .home-hero__eyebrow,
html[data-reduced-motion="true"] .home-hero__photo-area.practice-carousel__stage,
html[data-reduced-motion="true"] .practice-carousel__image,
html[data-reduced-motion="true"] .practice-carousel__slide,
html[data-reduced-motion="true"] .visit-timeline__steps.is-visible .visit-timeline__number,
html[data-reduced-motion="true"] .primary-nav.is-open .nav-link,
html[data-reduced-motion="true"] .primary-nav.is-open .primary-nav__actions,
html[data-reduced-motion="true"] .quick-request__status,
html[data-reduced-motion="true"] .symptom-guide__panel,
html[data-reduced-motion="true"] .floating-whatsapp::before,
html[data-reduced-motion="true"] .quick-request__submit:not(:disabled)::after {
  animation: none;
  transition-duration: 150ms;
}
html[data-reduced-motion="true"] .back-to-top,
html[data-reduced-motion="true"] .floating-whatsapp { transition: opacity 150ms ease, visibility 150ms ease; }
html[data-reduced-motion="true"] .site-header,
html[data-reduced-motion="true"] .site-header.is-compact { height: var(--header-height); transition: none; }

/* ---------- §14 Print: strip interactive chrome ---------- */
@media print {
  .scroll-progress,
  .floating-whatsapp,
  .back-to-top,
  .mobile-action-bar,
  .utility-bar { display: none; }
  .reveal { opacity: 1; transform: none; }
}
```

## `src/styles.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: var(--font-body);
  color: var(--ink);
  background: var(--bone);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-optical-sizing: auto;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  scroll-behavior: auto;
  scroll-padding-top: calc(var(--header-height) + 20px);
}

body {
  min-width: 320px;
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  background: var(--bone);
}

body, button, a {
  font-family: var(--font-body);
}

button, a {
  color: inherit;
}

a {
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

button {
  font: inherit;
}

:focus-visible {
  outline: 2px solid var(--signal);
  outline-offset: 3px;
}

::selection {
  color: var(--paper);
  background: var(--signal-ink);
}

.skip-link {
  position: fixed;
  z-index: 1000;
  top: 8px;
  left: 8px;
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  padding: 0 16px;
  color: var(--paper);
  background: var(--ink);
  transform: translateY(-150%);
}

.skip-link:focus {
  transform: translateY(0);
}

.site-header {
  position: sticky;
  z-index: 100;
  top: 0;
  height: var(--header-height);
  color: var(--ink);
  background: var(--bone);
  border-bottom: 1px solid var(--line);
  transform: translateY(0);
  transition: transform var(--duration-ui) var(--ease-precise), color var(--duration-ui) ease, background-color var(--duration-ui) ease;
}

.site-header.is-hidden:not(.menu-open) {
  transform: translateY(-101%);
}

.site-header.is-inverted,
.site-header.menu-open {
  color: var(--bone);
  background: var(--night);
  border-color: rgba(234, 243, 239, 0.2);
}

.header-inner {
  width: min(100%, var(--content-width));
  height: 100%;
  margin: 0 auto;
  padding: 0 var(--page-gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.wordmark {
  display: inline-flex;
  flex-direction: column;
  gap: 1px;
  flex: 0 0 auto;
  color: inherit;
  text-decoration: none;
}

.wordmark-logo {
  display: block;
  width: clamp(146px, 15vw, 190px);
  height: auto;
  padding: 0;
  background: transparent;
  border-radius: 0;
}

.wordmark-name {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1;
  letter-spacing: -0.055em;
}

.wordmark-name > span {
  padding: 0 1px;
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 0.76em;
  letter-spacing: -0.1em;
}

.wordmark-sub {
  color: currentColor;
  font-family: var(--font-label);
  font-size: 9px;
  letter-spacing: 0.015em;
  opacity: 0.76;
}

.primary-nav {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.5vw, 34px);
}

.nav-link {
  position: relative;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  font-size: 14px;
  text-decoration: none;
}

.nav-index {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 9px;
}

.is-inverted .nav-index,
.menu-open .nav-index {
  color: var(--signal-on-dark);
}

.nav-link::after {
  position: absolute;
  right: 0;
  bottom: 4px;
  left: 0;
  height: 1px;
  content: '';
  background: var(--signal);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--duration-micro) var(--ease-precise);
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

.nav-appointment {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0 16px;
  color: var(--ink);
  background: transparent;
  border: 1px solid var(--clinical);
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .01em;
  text-decoration: none;
  transition: color var(--duration-micro) ease, background-color var(--duration-micro) ease, border-color var(--duration-micro) ease;
}

.nav-appointment:hover {
  color: var(--paper);
  background: var(--clinical);
  border-color: var(--clinical);
}
.nav-appointment > span { display: none; }
.site-header.is-inverted .nav-appointment,
.site-header.menu-open .nav-appointment { color: var(--bone); border-color: rgba(234, 243, 239, .55); }
.site-header.is-inverted .nav-appointment:hover,
.site-header.menu-open .nav-appointment:hover { color: var(--paper); background: var(--clinical); border-color: var(--clinical); }

.menu-toggle,
.mobile-menu-phone {
  display: none;
}

main {
  min-height: 58vh;
}

.route-shell {
  min-height: 58vh;
}

.route-placeholder {
  width: min(100%, var(--content-width));
  min-height: 58vh;
  margin: 0 auto;
  padding: clamp(88px, 15vh, 180px) var(--page-gutter);
}

.route-placeholder h1 {
  max-width: 13ch;
  margin: 22px 0 16px;
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 96px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.eyebrow,
.placeholder-path {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.placeholder-note {
  max-width: 44ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 17px;
}

.placeholder-path {
  display: inline-block;
  margin-top: 34px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
  color: var(--ink-2);
}

.site-footer {
  padding: 68px var(--page-gutter) 22px;
  color: var(--bone);
  background: var(--night);
}

.footer-top,
.footer-bottom {
  width: min(100%, var(--content-width));
  margin: 0 auto;
}

.footer-top {
  display: grid;
  grid-template-columns: minmax(220px, 1.3fr) repeat(3, minmax(150px, 1fr));
  gap: 44px;
  padding-bottom: 54px;
}

.footer-brand p {
  max-width: 30ch;
  margin: 22px 0 0;
  color: rgba(234, 243, 239, 0.72);
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  color: rgba(234, 243, 239, 0.82);
  font-size: 14px;
}

.footer-column address {
  max-width: 30ch;
  font-style: normal;
}

.footer-column a,
.footer-links a,
.back-top {
  color: inherit;
  text-decoration-color: rgba(234, 243, 239, 0.42);
}

.footer-label {
  margin-bottom: 6px;
  color: var(--signal-on-dark);
  font-family: var(--font-label);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.footer-motion {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.motion-toggle {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 0;
  color: var(--bone);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 14px;
}

.motion-switch-track {
  width: 42px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  background: var(--ink-2);
  border: 1px solid rgba(234, 243, 239, 0.55);
  border-radius: 4px;
  transition: background-color var(--duration-micro) ease;
}

.motion-switch-track > span {
  width: 14px;
  height: 14px;
  display: block;
  background: var(--bone);
  border-radius: 3px;
  transform: translateX(0);
  transition: transform var(--duration-micro) var(--ease-precise);
}

.motion-toggle[aria-checked="true"] .motion-switch-track {
  background: var(--clinical);
}

.motion-toggle[aria-checked="true"] .motion-switch-track > span {
  transform: translateX(18px);
}

.motion-preference-state {
  color: rgba(234, 243, 239, 0.68);
  font-family: var(--font-label);
  font-size: 10px;
}

.system-motion-button {
  min-height: 40px;
  padding: 0;
  color: var(--bone);
  background: transparent;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  font-size: 12px;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 18px;
  border-top: 1px solid rgba(234, 243, 239, 0.22);
  color: rgba(234, 243, 239, 0.68);
  font-size: 12px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.mobile-action-bar {
  display: none;
}

.mobile-nav-open .mobile-action-bar {
  display: none;
}

.page-curtain {
  position: fixed;
  z-index: 300;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  padding: clamp(30px, 8vw, 112px);
  overflow: hidden;
  color: var(--bone);
  background: var(--ink);
  pointer-events: none;
}

.page-curtain-index {
  position: absolute;
  top: clamp(30px, 8vw, 112px);
  right: clamp(30px, 8vw, 112px);
  color: var(--signal-on-dark);
  font-family: var(--font-label);
  font-size: 12px;
  letter-spacing: 0.08em;
}

.page-curtain-name {
  max-width: 12ch;
  font-family: var(--font-display);
  font-size: clamp(52px, 11vw, 144px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.95;
}

.page-curtain-rule {
  width: min(100%, 520px);
  height: 1px;
  margin-top: 30px;
  background: rgba(234, 243, 239, 0.42);
}

.motion-test {
  width: min(100%, var(--content-width));
  min-height: 70vh;
  margin: 0 auto;
  padding: clamp(72px, 11vh, 128px) var(--page-gutter) 96px;
}

.motion-test-title {
  max-width: 14ch;
  margin: 22px 0 18px;
  font-family: var(--font-display);
  font-size: clamp(50px, 8vw, 104px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.motion-test-intro,
.motion-test-note {
  max-width: 55ch;
  color: var(--ink-2);
  font-size: 16px;
}

.motion-runtime-status {
  max-width: 680px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 34px 0 70px;
  padding: 14px 16px;
  border: 1px solid var(--line);
  color: var(--ink-2);
  font-size: 14px;
}

.motion-runtime-status.is-reduced {
  border-color: var(--clinical);
}

.motion-status-dot {
  width: 8px;
  height: 8px;
  flex: 0 0 auto;
  margin-top: 7px;
  background: var(--clinical);
  border-radius: 50%;
}

.motion-runtime-status.is-reduced .motion-status-dot {
  background: var(--signal-ink);
}

.motion-reveal-panel {
  max-width: 760px;
  min-height: 270px;
  margin: 0 0 38px auto;
  padding: 28px 0 30px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.motion-demo-index {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 10px;
  letter-spacing: 0.08em;
}

.motion-reveal-panel h2 {
  margin: 32px 0 12px;
  font-family: var(--font-display);
  font-size: clamp(32px, 5vw, 58px);
  font-weight: 400;
  letter-spacing: -0.04em;
}

.motion-reveal-panel p {
  max-width: 52ch;
  margin: 0;
  color: var(--ink-2);
}

.motion-demo-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px 34px;
  padding: 26px 0;
  border-bottom: 1px solid var(--line);
}

.motion-magnetic-link {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  padding: 0 15px;
  color: var(--paper);
  background: var(--signal-ink);
  border-radius: var(--radius-control);
  text-decoration: none;
}

.motion-route-link {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.split-word {
  display: inline-block;
  white-space: pre;
}

.split-line {
  display: block;
  overflow: hidden;
}

.split-line-inner {
  display: inline-block;
}

.ortho-figure {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  color: var(--ink);
}

.ortho-figure path {
  stroke-dasharray: 1;
  stroke-dashoffset: var(--figure-dash-offset, 0);
  transition: stroke-dashoffset 420ms var(--ease-precise), stroke 180ms ease, opacity 180ms ease;
}

.ortho-figure__region {
  transition: opacity 180ms ease, color 180ms ease;
}

.ortho-figure__region.is-highlighted {
  color: var(--signal-ink);
}

.ortho-figure__region.is-dimmed {
  opacity: 0.22;
}

.figure-test {
  width: min(100%, var(--content-width));
  margin: 0 auto;
  padding: clamp(64px, 10vh, 112px) var(--page-gutter) 100px;
}

.figure-test__heading {
  max-width: 750px;
  margin-bottom: clamp(38px, 7vw, 80px);
}

.figure-test__heading h1 {
  max-width: 12ch;
  margin: 20px 0 18px;
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 96px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.figure-test__heading > p:last-child {
  max-width: 48ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 16px;
}

.figure-test__workspace {
  display: grid;
  grid-template-columns: minmax(280px, 1fr) minmax(250px, 0.72fr);
  gap: clamp(32px, 7vw, 100px);
  align-items: start;
  padding: 24px 0 48px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.figure-test__drawing {
  position: relative;
  min-height: 590px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--paper);
}

.figure-test__drawing::before,
.figure-test__drawing::after {
  position: absolute;
  left: 50%;
  width: 1px;
  content: '';
  background: var(--line);
  opacity: 0.55;
}

.figure-test__drawing::before {
  top: 54px;
  bottom: 54px;
}

.figure-test__drawing::after {
  top: 50%;
  width: calc(100% - 70px);
  height: 1px;
  transform: translate(-50%, -50%);
}

.figure-test__drawing-index,
.figure-test__scale {
  position: absolute;
  z-index: 1;
  left: 20px;
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 9px;
  letter-spacing: 0.07em;
}

.figure-test__drawing-index { top: 18px; }
.figure-test__scale { bottom: 18px; }

.figure-test__full-figure {
  position: relative;
  z-index: 1;
  width: min(76%, 335px);
  max-height: 570px;
}

.figure-test__controls {
  padding-top: 18px;
}

.figure-test__control-group {
  padding: 0 0 25px;
  margin: 0 0 25px;
  border-bottom: 1px solid var(--line);
}

.figure-test__label {
  margin: 0 0 14px;
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 10px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.figure-test__region-controls {
  display: grid;
}

.figure-test__region-button {
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  text-align: left;
}

.figure-test__region-marker {
  width: 8px;
  height: 8px;
  border: 1px solid var(--ink-2);
  transform: rotate(45deg);
  transition: background-color 150ms ease, border-color 150ms ease;
}

.figure-test__region-button[aria-pressed="true"] .figure-test__region-marker {
  background: var(--signal);
  border-color: var(--signal);
}

.figure-test__control-note {
  margin: 12px 0 0;
  color: var(--ink-2);
  font-size: 12px;
}

.figure-test__dim-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.figure-test__dim-button {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 0 10px;
  color: var(--ink-2);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: var(--radius-control);
  cursor: pointer;
  font-size: 12px;
}

.figure-test__dim-button[aria-pressed="true"] {
  color: var(--ink);
  background: #E5F0EC;
  border-color: var(--ink-2);
}

.figure-test__dim-button span {
  font-family: var(--font-label);
}

.figure-test__draw-control input {
  width: 100%;
  accent-color: var(--signal-ink);
}

.figure-test__range-meta {
  display: flex;
  justify-content: space-between;
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 10px;
}

.figure-test__closeups {
  padding-top: clamp(48px, 8vw, 88px);
}

.figure-test__closeups-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}

.figure-test__closeups-heading h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(30px, 5vw, 50px);
  font-weight: 400;
  letter-spacing: -0.04em;
}

.figure-test__closeup-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.figure-test__closeup {
  min-width: 0;
  margin: 0;
  border-bottom: 1px solid var(--line);
}

.figure-test__closeup-art {
  height: 230px;
  display: grid;
  place-items: center;
  padding: 22px;
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.48);
}

.figure-test__closeup-art .ortho-figure {
  width: min(100%, 218px);
  height: 100%;
}

.figure-test__closeup:nth-child(2) .ortho-figure {
  width: min(100%, 198px);
}

.figure-test__closeup figcaption {
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.figure-test__closeup figcaption span {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 10px;
}

html.js-motion {
  scroll-behavior: auto;
}

html[data-reduced-motion="true"] *,
html[data-reduced-motion="true"] *::before,
html[data-reduced-motion="true"] *::after {
  scroll-behavior: auto !important;
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.12s !important;
}

::view-transition-group(practice-brand) {
  animation-duration: 0.52s;
  animation-timing-function: var(--ease-precise);
}

::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.28s;
  animation-timing-function: var(--ease-precise);
}

@media (max-width: 820px) {
  .header-inner {
    gap: 16px;
  }

  .menu-toggle {
    z-index: 2;
    min-width: 72px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 0 8px;
    color: inherit;
    background: transparent;
    border: 1px solid currentColor;
    border-radius: var(--radius-control);
    font-size: 13px;
    cursor: pointer;
  }

  .menu-glyph {
    width: 15px;
    display: grid;
    gap: 4px;
  }

  .menu-glyph i {
    height: 1px;
    display: block;
    background: currentColor;
  }

  .primary-nav {
    position: fixed;
    z-index: 1;
    inset: var(--header-height) 0 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: 28px var(--page-gutter) 110px;
    overflow-y: auto;
    color: var(--bone);
    background: var(--night);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity var(--duration-micro) ease, visibility var(--duration-micro) ease;
  }

  .primary-nav.is-open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .nav-link {
    min-height: 64px;
    gap: 14px;
    border-bottom: 1px solid rgba(234, 243, 239, 0.2);
    font-family: var(--font-display);
    font-size: clamp(30px, 8vw, 48px);
    letter-spacing: -0.035em;
  }

  .nav-index {
    color: var(--signal-on-dark);
    font-family: var(--font-label);
    font-size: 11px;
  }

  .nav-link::after {
    display: none;
  }

  .nav-appointment {
    min-height: 52px;
    justify-content: space-between;
    margin-top: 24px;
  }

  .mobile-menu-phone {
    min-height: 48px;
    display: inline-flex;
    align-items: center;
    margin-top: 14px;
    color: var(--bone);
    text-decoration-color: rgba(234, 243, 239, 0.5);
  }

  .footer-top {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .figure-test__workspace {
    grid-template-columns: minmax(250px, 0.9fr) minmax(230px, 1fr);
    gap: 28px;
  }

  .figure-test__drawing {
    min-height: 540px;
  }
}

@media (max-width: 640px) {
  body {
    padding-bottom: calc(56px + env(safe-area-inset-bottom));
  }

  .wordmark-logo {
    width: clamp(128px, 39vw, 152px);
  }

  .wordmark-name {
    font-size: 20px;
  }

  .wordmark-sub {
    max-width: 230px;
    overflow: hidden;
    font-size: 8px;
    white-space: nowrap;
  }

  .route-placeholder {
    min-height: 55vh;
    padding-top: 72px;
    padding-bottom: 80px;
  }

  .route-placeholder h1 {
    font-size: clamp(46px, 14vw, 68px);
  }

  .figure-test {
    padding-top: 66px;
    padding-bottom: 72px;
  }

  .figure-test__heading {
    margin-bottom: 38px;
  }

  .figure-test__heading h1 {
    font-size: clamp(46px, 13vw, 68px);
  }

  .figure-test__workspace {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-top: 18px;
  }

  .figure-test__drawing {
    min-height: 500px;
  }

  .figure-test__full-figure {
    width: min(72%, 290px);
    max-height: 470px;
  }

  .figure-test__controls {
    padding-top: 0;
  }

  .figure-test__closeups-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .figure-test__closeup-list {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .figure-test__closeup {
    display: grid;
    grid-template-columns: minmax(130px, 0.8fr) 1fr;
    align-items: center;
    gap: 16px;
  }

  .figure-test__closeup-art {
    height: 170px;
    border-bottom: 0;
  }

  .site-footer {
    padding: 52px var(--page-gutter) 18px;
  }

  .footer-top {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-bottom: 38px;
  }

  .footer-brand {
    grid-column: auto;
  }

  .mobile-action-bar {
    position: fixed;
    z-index: 120;
    right: 0;
    bottom: 0;
    left: 0;
    min-height: calc(56px + env(safe-area-inset-bottom));
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: 0 4px env(safe-area-inset-bottom);
    color: var(--bone);
    background: var(--ink);
    border-top: 1px solid rgba(234, 243, 239, 0.26);
  }

  .mobile-action-bar a {
    min-width: 44px;
    min-height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    font-size: 12px;
    text-align: center;
    text-decoration: none;
  }

  .mobile-action-bar a:last-child {
    color: var(--paper);
    background: var(--signal-ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  html:not([data-reduced-motion="false"]) {
    scroll-behavior: auto;
  }

  html:not([data-reduced-motion="false"]) *,
  html:not([data-reduced-motion="false"]) *::before,
  html:not([data-reduced-motion="false"]) *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.12s !important;
  }
}

@media (forced-colors: active) {
  :focus-visible {
    outline: 2px solid CanvasText;
  }
}

/* Home introduction: the real page is painted before this session-only layer appears. */
.home-preloader {
  position: fixed;
  z-index: 500;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  padding: clamp(28px, 7vw, 88px);
  color: var(--bone);
  background: var(--ink);
  animation: home-preloader-enter 420ms var(--ease-precise) both;
}

.home-preloader.is-leaving {
  transform: translateY(-100%);
  transition: transform 380ms var(--ease-precise);
}

.home-preloader__index,
.home-preloader__skip {
  font-family: var(--font-label);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.home-preloader__index {
  position: absolute;
  top: clamp(28px, 7vw, 88px);
  left: clamp(28px, 7vw, 88px);
  color: var(--signal-on-dark);
}

.home-preloader__name {
  max-width: 13ch;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(42px, 9vw, 112px);
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.home-preloader__rule {
  width: min(100%, 440px);
  height: 1px;
  margin: 26px 0 14px;
  background: rgba(234, 243, 239, 0.45);
}

.home-preloader__skip {
  min-height: 44px;
  padding: 0;
  color: var(--bone);
  background: transparent;
  border: 0;
  cursor: pointer;
  text-transform: none;
  letter-spacing: 0;
}

@keyframes home-preloader-enter {
  from { clip-path: inset(100% 0 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

.home-hero {
  width: min(100%, var(--content-width));
  min-height: 690px;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(340px, 1.1fr);
  grid-template-rows: minmax(530px, 1fr) auto;
  column-gap: clamp(30px, 6vw, 86px);
  margin: 0 auto;
  padding: 36px var(--page-gutter) 0;
}

.home-hero__copy {
  align-self: center;
  padding: 44px 0 60px;
}

.home-hero__title {
  max-width: 11ch;
  margin: 22px 0 20px;
  font-family: var(--font-display);
  font-size: clamp(52px, 7.5vw, 94px);
  font-weight: 400;
  letter-spacing: -0.06em;
  line-height: 0.96;
}

.home-hero__mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}

.home-hero__mask > span {
  display: block;
  transform: translateY(0);
  transition: transform 820ms var(--ease-precise);
}

html.js-motion .home-hero__mask > span {
  transform: translateY(112%);
}

html.js-motion .home-hero.is-revealed .home-hero__mask > span {
  transform: translateY(0);
}

.home-hero__mask:nth-child(2) > span {
  transition-delay: 100ms;
}

.home-hero__intro {
  max-width: 43ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 17px;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 25px;
  margin-top: 31px;
}

.home-hero__primary,
.home-hero__secondary,
.home-contact__cta {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  text-decoration: none;
}

.home-hero__primary,
.home-contact__cta {
  padding: 0 15px;
  color: var(--paper);
  background: var(--signal-ink);
  border-radius: var(--radius-control);
  font-size: 14px;
}

.home-hero__primary:hover,
.home-contact__cta:hover {
  background: var(--ink-2);
}

.home-hero__secondary {
  gap: 14px;
  font-size: 14px;
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: 4px;
}

.home-hero__figure-area {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 44px 0 46px;
}

.home-hero__figure-frame {
  position: relative;
  min-height: 510px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--paper);
}

.home-hero__figure-frame::before,
.home-hero__figure-frame::after {
  position: absolute;
  z-index: 0;
  content: '';
  background: var(--line);
  opacity: 0.6;
}

.home-hero__figure-frame::before {
  top: 32px;
  bottom: 32px;
  left: 50%;
  width: 1px;
}

.home-hero__figure-frame::after {
  top: 50%;
  left: 24px;
  right: 100px;
  height: 1px;
}

.home-hero__figure-label,
.home-hero__figure-foot {
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.home-hero__figure-label {
  position: absolute;
  z-index: 1;
  top: 18px;
  left: 20px;
}

.home-hero__figure-foot {
  position: absolute;
  bottom: 60px;
  left: 20px;
}

.home-hero__figure {
  position: relative;
  z-index: 1;
  width: min(64%, 310px);
  max-height: 485px;
  overflow: visible;
  animation: home-figure-breathe 6.6s ease-in-out infinite;
  transform-origin: 50% 55%;
}

.home-hero__figure .ortho-figure__draw-mask {
  transition: height 1400ms var(--ease-draw);
}

.home-hero__figure .ortho-figure__region {
  animation: home-region-pulse 5.8s ease-in-out infinite;
}

.home-hero__figure .ortho-figure__region[data-region="shoulder"] { animation-delay: 900ms; }
.home-hero__figure .ortho-figure__region[data-region="hip"] { animation-delay: 1800ms; }
.home-hero__figure .ortho-figure__region[data-region="knee"] { animation-delay: 2700ms; }
.home-hero__figure .ortho-figure__region[data-region="ankle"] { animation-delay: 3600ms; }

.home-hero__figure-marker {
  position: absolute;
  z-index: 2;
  width: 11px;
  height: 1px;
  background: var(--signal);
  opacity: 0.78;
}

.home-hero__figure-marker--spine {
  top: 36%;
  left: calc(50% + 36px);
}

.home-hero__figure-marker--knee {
  top: 72%;
  left: calc(50% - 50px);
}

@keyframes home-figure-breathe {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.008); }
}

@keyframes home-region-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.62; }
}

.home-hero__fact-strip {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 0.8fr 1.4fr 1.1fr 1.1fr;
  align-items: center;
  gap: 18px;
  padding: 18px 0 22px;
  border-top: 1px solid var(--line);
}

.home-hero__fact {
  min-height: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}

.home-hero__fact strong {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  letter-spacing: -0.035em;
}

.home-hero__fact span,
.home-hero__phone {
  color: var(--ink-2);
  font-size: 12px;
}

.home-hero__phone {
  min-height: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding-left: 18px;
  border-left: 1px solid var(--line);
  text-decoration: none;
}

.home-hero__phone span {
  color: var(--ink);
  font-size: 14px;
}

.home-section-heading {
  width: min(100%, 760px);
}

.home-section-heading h2,
.home-contact h2 {
  max-width: 14ch;
  margin: 18px 0 15px;
  font-family: var(--font-display);
  font-size: clamp(42px, 7vw, 76px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.home-section-heading > p:last-child {
  max-width: 51ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 16px;
}

.triage {
  width: min(100%, var(--content-width));
  margin: 0 auto;
  padding: clamp(80px, 11vw, 136px) var(--page-gutter) 100px;
  border-top: 1px solid var(--line);
}

.triage__heading {
  margin-bottom: 48px;
}

.triage__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 0.7fr);
  gap: clamp(25px, 5vw, 70px);
  align-items: stretch;
}

.triage__figure-stage {
  position: relative;
  min-height: 570px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--paper);
}

.triage__figure-stage::before {
  position: absolute;
  top: 34px;
  bottom: 34px;
  left: 50%;
  width: 1px;
  content: '';
  background: var(--line);
  opacity: 0.6;
}

.triage__figure-caption {
  position: absolute;
  z-index: 2;
  top: 19px;
  left: 20px;
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.triage__figure {
  position: relative;
  z-index: 1;
  width: min(58%, 300px);
  max-height: 520px;
}

.triage__figure .ortho-figure__region {
  cursor: pointer;
  outline-offset: 5px;
}

.triage__figure .ortho-figure__region:hover,
.triage__figure .ortho-figure__region:focus-visible {
  color: var(--signal-ink);
}

.triage__keyboard-note {
  position: absolute;
  right: 18px;
  bottom: 14px;
  left: 18px;
  margin: 0;
  color: var(--ink-2);
  font-size: 11px;
}

.triage__panel {
  position: relative;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(24px, 4vw, 52px);
  overflow: hidden;
  background: #E5F0EC;
  border-top: 2px solid var(--clinical);
}

.triage__panel-index,
.triage__list-label,
.home-story__stage-head,
.home-story__surgeon-label,
.contact-page__details-label {
  color: var(--clinical);
  font-family: var(--font-label);
  font-size: 10px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.triage__panel h3 {
  max-width: 10ch;
  margin: 25px 0 12px;
  font-family: var(--font-display);
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 400;
  letter-spacing: -0.05em;
  line-height: 1;
}

.triage__panel-copy {
  max-width: 36ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 15px;
}

.triage__panel-rule {
  width: 100%;
  height: 1px;
  margin-top: 36px;
  background: var(--line);
}

.triage__appointment-link,
.home-story__contact-link {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 32px;
  padding: 0 14px;
  color: var(--paper);
  background: var(--ink);
  border-radius: var(--radius-control);
  font-size: 13px;
  text-decoration: none;
}

.triage__appointment-link:hover,
.home-story__contact-link:hover {
  background: var(--signal-ink);
}

.triage__list-wrap {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 18px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

.triage__list-label {
  margin: 14px 0 0;
  color: var(--signal-ink);
}

.triage__region-list {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.triage__region-option {
  min-height: 58px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 10px;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  font-size: 12px;
  text-align: left;
}

.triage__region-option > span:first-child {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 9px;
}

.triage__region-option[aria-pressed="true"] {
  color: var(--signal-ink);
  border-bottom-color: var(--signal-ink);
}

.home-bridge {
  display: grid;
  grid-template-columns: 0.7fr 1.5fr 0.7fr;
  align-items: center;
  gap: 32px;
  padding: 44px max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter)));
  color: var(--bone);
  background: var(--night);
}

.home-bridge .eyebrow {
  margin: 0;
  color: var(--signal-on-dark);
}

.home-bridge > p:nth-child(2) {
  max-width: 39ch;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 38px);
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.home-bridge a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: var(--bone);
  font-size: 13px;
  text-decoration-color: rgba(234, 243, 239, 0.5);
  text-underline-offset: 4px;
}

.home-story {
  width: min(100%, var(--content-width));
  margin: 0 auto;
  padding: clamp(86px, 12vw, 150px) var(--page-gutter) 110px;
}

.home-story__heading {
  margin-bottom: 42px;
}

.home-story__layout {
  display: grid;
  grid-template-columns: minmax(270px, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(35px, 7vw, 100px);
  align-items: start;
}

.home-story__stage {
  position: relative;
  min-height: 610px;
  display: flex;
  flex-direction: column;
  padding: 18px 20px 22px;
  background: var(--paper);
}

.home-story__stage-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}

.home-story__anatomy {
  flex: 1;
  min-height: 430px;
  display: grid;
  place-items: center;
  padding: 18px;
}

.home-story__anatomy .ortho-figure {
  width: min(100%, 300px);
  height: min(100%, 400px);
  color: var(--ink);
}

.home-story__rail {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
}

.home-story__rail-step {
  min-height: 58px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  padding: 8px 10px 0 0;
  background: transparent;
  border: 0;
  cursor: pointer;
  text-align: left;
}

.home-story__rail-line {
  height: 2px;
  display: block;
  background: var(--line);
  transition: background-color var(--duration-ui) ease;
}

.home-story__rail-step.is-active .home-story__rail-line {
  background: var(--signal);
}

.home-story__rail-label {
  color: var(--ink-2);
  font-size: 11px;
}

.home-story__rail-step.is-active .home-story__rail-label {
  color: var(--ink);
}

.home-story__steps {
  min-width: 0;
}

.home-story__step {
  min-height: 760px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 0;
  border-bottom: 1px solid var(--line);
}

.home-story__step h3 {
  max-width: 13ch;
  margin: 18px 0 14px;
  font-family: var(--font-display);
  font-size: clamp(38px, 5vw, 60px);
  font-weight: 400;
  letter-spacing: -0.05em;
  line-height: 0.98;
}

.home-story__step-copy {
  max-width: 44ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 15px;
}

.home-story__surgeon-panel {
  margin-top: 30px;
  padding: 16px 0 0;
  border-top: 1px solid var(--line);
}

.home-story__surgeon-label {
  margin: 0 0 6px;
  color: var(--signal-ink);
}

.home-story__surgeon-row {
  min-height: 48px;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--line);
  font-size: 12px;
}

.home-story__surgeon-index {
  color: var(--signal-ink);
  font-family: var(--font-label);
  font-size: 9px;
}

.home-story__surgeon-hours {
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 9px;
  text-align: right;
}

.home-story__contact-link {
  align-self: flex-start;
  margin-top: 20px;
}

.home-story__mobile-anatomy {
  display: none;
}

.home-contact {
  padding: clamp(56px, 9vw, 104px) var(--page-gutter);
  color: var(--bone);
  background: var(--ink);
}

.home-contact > * {
  width: min(100%, var(--content-width));
  margin-right: auto;
  margin-left: auto;
}

.home-contact > .eyebrow {
  color: var(--signal-on-dark);
}

.home-contact h2 {
  margin-top: 20px;
}

.home-contact__details {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr 0.7fr;
  gap: 26px;
  padding: 24px 0;
  margin-top: 32px;
  border-top: 1px solid rgba(234, 243, 239, 0.25);
  border-bottom: 1px solid rgba(234, 243, 239, 0.25);
  color: rgba(234, 243, 239, 0.78);
  font-size: 13px;
}

.home-contact__details p {
  margin: 0;
}

.home-contact__details a {
  color: var(--bone);
}

.home-contact__cta {
  margin-top: 24px;
  color: var(--ink);
  background: var(--bone);
}

.home-contact__cta:hover {
  color: var(--paper);
}

.contact-page {
  width: min(100%, var(--content-width));
  min-height: 70vh;
  margin: 0 auto;
  padding: clamp(66px, 10vw, 120px) var(--page-gutter) 96px;
}

.contact-page__heading {
  max-width: 730px;
  margin-bottom: 46px;
}

.contact-page__heading h1 {
  max-width: 11ch;
  margin: 20px 0 15px;
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 90px);
  font-weight: 400;
  letter-spacing: -0.06em;
  line-height: 0.96;
}

.contact-page__heading > p:last-child {
  max-width: 53ch;
  margin: 0;
  color: var(--ink-2);
}

.contact-page__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(270px, 0.8fr);
  gap: clamp(30px, 7vw, 90px);
  align-items: start;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.contact-page__form-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin: 0 0 22px;
}

.contact-page__form-heading .eyebrow {
  margin: 0;
}

.contact-page__form-heading > p:last-child {
  margin: 0;
  color: var(--ink-2);
  font-size: 11px;
}

.contact-page__prefill {
  min-height: 50px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
  padding: 7px 12px;
  background: #E5F0EC;
  border-left: 2px solid var(--clinical);
  font-size: 13px;
}

.contact-page__prefill > span {
  color: var(--ink-2);
}

.contact-page__prefill button {
  min-height: 40px;
  margin-left: auto;
  padding: 0 6px;
  background: transparent;
  border: 0;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.contact-page__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 16px;
}

.contact-page__field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13px;
}

.contact-page__field > span small {
  margin-left: 5px;
  color: var(--ink-2);
  font-size: 10px;
}

.contact-page__field > span b {
  color: var(--signal-ink);
  font-weight: 500;
}

.contact-page__field input,
.contact-page__field select,
.contact-page__field textarea {
  width: 100%;
  min-height: 46px;
  padding: 10px 11px;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius-control);
}

.contact-page__field textarea {
  min-height: 112px;
  resize: vertical;
}

.contact-page__field--wide {
  grid-column: 1 / -1;
}

.contact-page__submit {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 24px;
  padding: 0 14px;
  color: var(--paper);
  background: var(--signal-ink);
  border: 0;
  border-radius: var(--radius-control);
  cursor: pointer;
}

.contact-page__submit:hover {
  background: var(--ink-2);
}

.contact-page__draft-status,
.contact-page__form-note {
  max-width: 56ch;
  color: var(--ink-2);
  font-size: 12px;
}

.contact-page__details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: 24px;
  background: var(--paper);
}

.contact-page__details .eyebrow {
  margin: 0;
  color: var(--signal-ink);
}

.contact-page__details address {
  font-style: normal;
}

.contact-page__details a {
  color: var(--ink);
  text-underline-offset: 3px;
}

.contact-page__hours {
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.contact-page__specialist-hours {
  width: 100%;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.contact-page__details-label {
  margin: 0 0 8px;
  color: var(--signal-ink);
}

.contact-page__hours-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 0;
  border-bottom: 1px solid var(--line);
  font-size: 12px;
}

.contact-page__hours-row span:last-child {
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 10px;
}

@media (max-width: 900px) {
  .home-hero {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) minmax(260px, 0.85fr);
    grid-template-rows: minmax(450px, auto) auto;
    gap: 0 24px;
  }

  .home-hero__figure-frame { min-height: 450px; }
  .home-hero__figure { max-height: 420px; }
  .home-hero__fact-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-hero__phone { padding-left: 0; border-left: 0; }

  .triage__layout { grid-template-columns: minmax(0, 0.9fr) minmax(250px, 1fr); gap: 24px; }
  .triage__figure-stage { min-height: 500px; }
  .triage__list-wrap { grid-template-columns: 1fr; gap: 10px; }
  .triage__region-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }

  .home-story__layout { grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1.2fr); gap: 28px; }
  .home-story__stage { min-height: 560px; }
  .home-story__anatomy { min-height: 390px; }
  .home-story__step { min-height: 700px; }
}

@media (max-width: 760px) {
  .home-hero {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    padding-top: 48px;
  }

  .home-hero__copy {
    padding: 28px 0 34px;
  }

  .home-hero__title { max-width: 10ch; font-size: clamp(52px, 11vw, 80px); }
  .home-hero__figure-area { padding: 16px 0 42px; }
  .home-hero__figure-frame { min-height: 490px; }
  .home-hero__figure { width: min(58%, 280px); max-height: 460px; }
  .home-hero__figure-foot { bottom: 16px; }

  .triage__layout { grid-template-columns: 1fr; }
  .triage__figure-stage { min-height: 510px; }
  .triage__figure { width: min(60%, 280px); }
  .triage__panel { min-height: 300px; }
  .triage__region-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  .home-bridge { grid-template-columns: 1fr; gap: 17px; padding-top: 36px; padding-bottom: 36px; }
  .home-bridge > p:nth-child(2) { max-width: 26ch; }
  .home-story__layout { grid-template-columns: 1fr; gap: 0; }
  .home-story__stage { display: none; }
  .home-story__step { min-height: auto; justify-content: flex-start; padding: 30px 0 34px; }
  .home-story__mobile-anatomy {
    height: 250px;
    display: grid;
    place-items: center;
    margin: 0 0 24px;
    background: var(--paper);
  }
  .home-story__mobile-anatomy .ortho-figure { width: min(80%, 220px); height: 100%; }
  .home-story__surgeon-row { grid-template-columns: 25px minmax(0, 1fr); gap: 7px; padding: 7px 0; }
  .home-story__surgeon-hours { grid-column: 2; text-align: left; }

  .home-contact__details { grid-template-columns: 1fr; gap: 12px; }
  .contact-page__layout { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .home-hero { padding-top: 28px; }
  .home-hero__title { font-size: clamp(46px, 12vw, 64px); }
  .home-hero__intro { font-size: 15px; }
  .home-hero__figure-frame { min-height: 430px; }
  .home-hero__figure { width: min(65%, 250px); max-height: 405px; }
  .home-hero__fact-strip { column-gap: 12px; }
  .home-hero__fact strong { font-size: 17px; }
  .home-hero__fact span { font-size: 10px; }

  .triage__figure-stage { min-height: 440px; }
  .triage__figure { width: min(66%, 245px); }
  .triage__panel { padding: 25px 20px; }
  .triage__region-option { padding: 0 6px; font-size: 11px; }

  .home-story__surgeon-name { font-size: 11px; }
  .home-story__surgeon-hours { font-size: 9px; }
  .contact-page__fields { grid-template-columns: 1fr; }
  .contact-page__field--wide { grid-column: auto; }
  .contact-page__form-heading { align-items: flex-start; flex-direction: column; }
  .contact-page__details { padding: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .home-preloader { display: none !important; }
  .home-hero__figure,
  .home-hero__figure .ortho-figure__region {
    animation: none !important;
  }
  .home-hero__figure .ortho-figure__draw-mask { transition-duration: 0.12s; }
}

html[data-reduced-motion="true"] .home-preloader { display: none !important; }
html[data-reduced-motion="true"] .home-hero__figure,
html[data-reduced-motion="true"] .home-hero__figure .ortho-figure__region { animation: none !important; }

/* Global shell, page content and responsive editorial layouts */
body { font-size: 17px; line-height: 1.6; }
.site-header { height: auto; top: -32px; }
.utility-bar { height: 32px; display: flex; align-items: center; justify-content: flex-end; gap: 24px; padding: 0 max(var(--page-gutter), calc((100vw - var(--content-width)) / 2)); color: var(--ink-2); background: var(--bone); border-bottom: 1px solid var(--line); font-family: var(--font-label); font-size: 9px; letter-spacing: .035em; text-transform: uppercase; }
.utility-bar a { display: inline-flex; min-height: 30px; align-items: center; gap: 8px; color: var(--signal-ink); text-decoration: none; }
.site-header.is-inverted .utility-bar { color: var(--bone); background: var(--night); border-color: rgba(234,243,239,.2); }
.site-header.is-inverted .utility-bar a { color: var(--signal-on-dark); }
.header-inner { height: 76px; }
.wordmark-name { display: inline-flex; align-items: baseline; }
.wordmark-name > .wordmark-ortho, .wordmark-name > .wordmark-trio { color: currentColor; font-family: var(--font-display); font-size: 1em; letter-spacing: -.055em; }
.wordmark-name > .wordmark-three { color: var(--signal-ink); font-family: var(--font-label); font-size: .76em; font-weight: 500; }
.site-header.is-inverted .wordmark-three { color: var(--signal-on-dark); }
.header-phone { min-height: 44px; display: inline-flex; align-items: center; color: inherit; font-family: var(--font-label); font-size: 10px; text-decoration: none; white-space: nowrap; }
.primary-nav { gap: clamp(12px, 1.8vw, 26px); }
.nav-link { font-size: 13px; }
.mobile-menu-actions { display: none; }
.scroll-progress { position: fixed; z-index: 300; top: 0; left: 0; width: 100%; height: 2px; pointer-events: none; background: var(--signal); transform: scaleX(var(--scroll-progress, 0)); transform-origin: left center; }
.medical-disclaimer { min-height: 64px; display: flex; align-items: center; justify-content: center; gap: 18px; padding: 13px var(--page-gutter); color: var(--ink-2); background: #E5F0EC; font-size: 12px; }
.medical-disclaimer p { max-width: 80ch; margin: 0; }
.medical-disclaimer a { color: var(--signal-ink); font-family: var(--font-label); font-size: 10px; }
.floating-whatsapp { position: fixed; z-index: 120; right: 26px; bottom: 26px; min-height: 48px; display: inline-flex; align-items: center; gap: 15px; padding: 0 15px; color: var(--paper); background: var(--signal-ink); border-radius: 3px; font-size: 12px; text-decoration: none; box-shadow: 0 0 0 1px rgba(16,42,67,.12); }
.floating-whatsapp:hover { background: var(--ink); }
.custom-cursor { position: fixed; z-index: 400; inset: 0; pointer-events: none; }
.custom-cursor__dot, .custom-cursor__ring { position: fixed; top: -5px; left: -5px; display: block; pointer-events: none; transform: translate3d(-50%,-50%,0); }
.custom-cursor__dot { width: 9px; height: 9px; border-radius: 50%; background: var(--signal-ink); }
.custom-cursor__ring { width: 10px; height: 10px; display: grid; place-items: center; overflow: hidden; color: var(--paper); background: var(--signal-ink); border-radius: 50%; font-family: var(--font-label); font-size: 9px; opacity: 0; transition: width 180ms var(--ease-precise), height 180ms var(--ease-precise), opacity 150ms ease, border-radius 180ms var(--ease-precise); }
.custom-cursor.is-expanded .custom-cursor__ring { width: 64px; height: 64px; opacity: 1; }
.custom-cursor.is-expanded .custom-cursor__dot { opacity: 0; }
.home-preloader { z-index: 250; }
.home-preloader__name { font-size: clamp(34px, 5.2vw, 66px); }
.home-hero { position: relative; min-height: 730px; grid-template-columns: minmax(0, 1.03fr) minmax(340px,.97fr); grid-template-rows: minmax(590px,1fr) auto; gap: 0 clamp(22px,3.4vw,56px); overflow: hidden; }
.home-hero__copy { z-index: 2; padding-top: clamp(68px, 9vw, 130px); }
.home-hero__title { max-width: 10.5ch; font-size: clamp(48px, 7.5vw, 112px); line-height: .98; }
.home-hero__title em { color: var(--signal-ink); font-weight: 400; }
.home-hero__intro { max-width: 47ch; font-size: clamp(17px, 1.4vw, 20px); }
.home-hero__figure-area { align-items: end; overflow: visible; }
.home-hero__figure-frame { overflow: visible; }
.home-hero__figure { right: -13%; width: min(95%, 550px); height: 97%; max-height: 610px; transform-origin: center center; }
.home-hero__figure-frame::before { right: -16%; left: 3%; }
.home-hero__figure-marker { color: var(--signal-ink); font-size: 9px; }
.home-hero__figure-marker--spine { top: 26%; right: 31%; left: auto; }
.home-hero__figure-marker--hip { top: 51%; right: 27%; left: auto; }
.home-hero__figure-marker--knee { right: 29%; left: auto; }
.home-hero__fact-strip { grid-column: 1 / -1; grid-template-columns: repeat(4,minmax(0,1fr)); margin-top: 0; }
.home-hero__fact { min-height: 88px; }
.home-hero__fact strong { font-size: clamp(19px,2.2vw,29px); }
.home-hero__fact span { max-width: 22ch; }
.home-hero__actions > a { min-height: 48px; }
.triage { padding-top: clamp(82px,11vw,150px); padding-bottom: clamp(80px,11vw,150px); }
.triage__heading { margin-bottom: 40px; }
.triage__heading h2, .home-section-heading h2 { font-size: clamp(38px,6vw,72px); }
.triage__panel { min-height: 440px; }
.triage__panel > p { max-width: 49ch; font-size: 14px; }
.triage__panel > p strong { color: var(--ink); }
.triage__doctors { margin-top: 20px; border-top: 1px solid var(--line); }
.triage__doctor { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 12px; }
.triage__doctor a { color: var(--signal-ink); font-size: 11px; }
.triage__region-option { min-height: 54px; }
.home-bridge { min-height: 260px; padding-top: 55px; padding-bottom: 55px; }
.home-story { padding-top: clamp(90px,12vw,170px); padding-bottom: 0; }
.home-story__heading { padding-bottom: 35px; }
.home-story__layout { min-height: 0; }
.home-story__stage { top: 96px; min-height: min(640px,calc(100vh - 130px)); }
.home-story__steps { padding-bottom: 0; }
.home-story__step { min-height: 100vh; justify-content: center; padding-top: 48px; padding-bottom: 48px; }
.home-story__step h3 { font-size: clamp(36px,4.3vw,60px); }
.home-story__surgeon-panel { padding: 16px 0 4px; }
.home-story__surgeon-panel strong { display: block; margin-bottom: 12px; font-family: var(--font-display); font-size: 22px; font-weight: 400; }
.home-story__surgeon-panel ul { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 9px; padding: 0; list-style: none; }
.home-story__surgeon-panel li { padding: 8px; background: var(--paper); font-size: 11px; }
.journey-section { position: relative; min-height: 100vh; padding: clamp(70px,10vw,120px) 0 45px; overflow: hidden; color: var(--bone); background: var(--night); }
.journey-section .home-section-heading { width: min(100%,var(--content-width)); margin: 0 auto 44px; padding: 0 var(--page-gutter); }
.journey-section .eyebrow { color: var(--signal-on-dark); }
.journey-section .home-section-heading > p:last-child { color: rgba(234,243,239,.72); }
.journey-window { width: 100%; overflow: hidden; }
.journey-track { width: max-content; min-height: 350px; display: flex; align-items: stretch; gap: 0; padding: 15px var(--page-gutter) 38px; }
.journey-step { position: relative; width: clamp(260px,30vw,420px); min-height: 300px; display: flex; flex-direction: column; padding: 25px 35px 20px 0; border-top: 1px solid rgba(234,243,239,.28); }
.journey-step__number { color: var(--signal-on-dark); font-family: var(--font-label); font-size: clamp(38px,5vw,68px); transition: transform 380ms var(--ease-precise); transform-origin: left center; }
.journey-step__rule { width: 100%; height: 1px; margin-top: 16px; background: rgba(234,243,239,.34); }
.journey-step h3 { margin: 42px 0 7px; font-family: var(--font-display); font-size: clamp(27px,3.5vw,42px); font-weight: 400; }
.journey-step p { max-width: 29ch; margin: 0; color: rgba(234,243,239,.7); font-size: 15px; }
.journey-step.is-active .journey-step__number { transform: scale(1.12); }
.journey-section__note { margin: 18px var(--page-gutter) 0; color: rgba(234,243,239,.55); font-family: var(--font-label); font-size: 9px; letter-spacing: .08em; }
.home-specialists, .patient-stories, .faq-section { padding: clamp(80px,12vw,160px) var(--page-gutter); }
.home-specialists > *, .patient-stories > *, .faq-section > * { width: min(100%,var(--content-width)); margin-right: auto; margin-left: auto; }
.home-specialists .home-section-heading, .patient-stories .home-section-heading, .faq-section .home-section-heading { margin-bottom: 48px; }
.home-specialists__list { border-top: 1px solid var(--line); }
.home-doctor { display: grid; grid-template-columns: minmax(260px,.78fr) minmax(0,1.22fr); gap: clamp(28px,7vw,100px); align-items: center; padding: 48px 0; border-bottom: 1px solid var(--line); }
.home-doctor:nth-child(even) { grid-template-columns: minmax(0,1.22fr) minmax(260px,.78fr); }
.home-doctor:nth-child(even) .home-doctor__portrait { order: 2; }
.home-doctor__portrait { position: relative; min-height: 370px; display: grid; place-items: center; overflow: hidden; color: var(--bone); background: #0F4949; view-transition-name: var(--portrait-transition-name); }
.home-doctor--1 .home-doctor__portrait { --portrait-transition-name: doctor-prakash; background: #0F4949; }
.home-doctor--2 .home-doctor__portrait { --portrait-transition-name: doctor-parthasarathy; background: #145B57; }
.home-doctor--3 .home-doctor__portrait { --portrait-transition-name: doctor-ashok; background: #265E57; }
.home-doctor__portrait img, .profile-portrait img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; filter: grayscale(1) contrast(1.12) sepia(.12); }
.home-doctor__portrait > span, .profile-portrait > span { font-family: var(--font-display); font-size: 96px; letter-spacing: -.08em; opacity: .48; }
.home-doctor__portrait small, .profile-portrait small { position: absolute; right: 12px; bottom: 12px; font-family: var(--font-label); font-size: 9px; color: var(--bone); }
.home-doctor__content { max-width: 610px; }
.home-doctor__content h3 { margin: 10px 0 14px; font-family: var(--font-display); font-size: clamp(36px,5vw,62px); font-weight: 400; line-height: 1; letter-spacing: -.045em; }
.home-doctor__role { max-width: 56ch; color: var(--ink-2); }
.home-doctor__focus { margin: 20px 0; font-size: 15px; }
.credential-list { display: flex; flex-wrap: wrap; gap: 7px; margin: 20px 0; }
.credential-list span { padding: 5px 8px; border: 1px solid var(--line); color: var(--ink-2); font-family: var(--font-label); font-size: 9px; }
.home-doctor__footer { display: flex; justify-content: space-between; gap: 18px; align-items: center; padding-top: 15px; border-top: 1px solid var(--line); font-family: var(--font-label); font-size: 10px; }
.home-doctor__footer .text-link { font-family: var(--font-body); }
.text-link { display: inline-flex; min-height: 44px; align-items: center; gap: 13px; color: var(--signal-ink); text-underline-offset: 4px; }
.patient-stories { color: var(--bone); background: var(--ink); }
.patient-stories .eyebrow { color: var(--signal-on-dark); }
.patient-stories .home-section-heading > p:last-child { color: rgba(234,243,239,.7); }
.patient-stories__controls { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; font-family: var(--font-label); font-size: 9px; letter-spacing: .08em; }
.patient-stories__controls > div { display: flex; gap: 8px; }
.patient-stories__controls button { width: 44px; height: 44px; color: var(--bone); background: transparent; border: 1px solid rgba(234,243,239,.35); cursor: pointer; }
.patient-stories__track { display: flex; gap: 16px; overflow-x: auto; padding-bottom: 18px; cursor: grab; scrollbar-color: var(--signal) transparent; scroll-snap-type: x mandatory; }
.patient-stories__track:active { cursor: grabbing; }
.patient-story { width: min(82vw,620px); min-height: 340px; flex: 0 0 auto; display: flex; flex-direction: column; justify-content: space-between; margin: 0; padding: clamp(24px,4vw,46px); border: 1px solid rgba(234,243,239,.23); scroll-snap-align: start; }
.patient-story__index { color: var(--signal-on-dark); font-family: var(--font-label); font-size: 9px; text-transform: uppercase; }
.patient-story blockquote { max-width: 18ch; margin: 28px 0; font-family: var(--font-display); font-size: clamp(30px,4.8vw,56px); font-weight: 400; line-height: 1.05; letter-spacing: -.035em; }
.patient-story figcaption { display: flex; flex-wrap: wrap; gap: 9px 18px; align-items: center; padding-top: 13px; border-top: 1px solid rgba(234,243,239,.23); font-size: 11px; }
.patient-story figcaption span { color: rgba(234,243,239,.68); }
.patient-stories__note { margin-top: 14px; color: rgba(234,243,239,.64); font-size: 11px; }
.faq-list { border-top: 1px solid var(--line); }
.faq-item { border-bottom: 1px solid var(--line); }
.faq-item h3 { margin: 0; }
.faq-item h3 button { width: 100%; min-height: 72px; display: grid; grid-template-columns: 45px minmax(0,1fr) 36px; align-items: center; gap: 10px; padding: 12px 0; text-align: left; background: transparent; border: 0; cursor: pointer; font-family: var(--font-display); font-size: clamp(20px,2.7vw,31px); }
.faq-item h3 button > span:first-child { color: var(--signal-ink); font-family: var(--font-label); font-size: 10px; }
.faq-item__toggle { color: var(--signal-ink); font-family: var(--font-body); font-size: 24px; text-align: center; }
.faq-item__answer { max-width: 72ch; padding: 0 48px 18px 55px; clip-path: inset(0 0 0 0); }
.faq-item__answer p { margin: 0; color: var(--ink-2); font-size: 15px; }
.faq-item__answer[hidden] { display: none; }
.affiliation-marquee { overflow: hidden; padding: 18px 0; color: var(--bone); background: var(--clinical); }
.affiliation-marquee__track { width: max-content; display: flex; align-items: center; gap: 28px; animation: affiliation-scroll 78s linear infinite; font-family: var(--font-label); font-size: 10px; letter-spacing: .12em; white-space: nowrap; }
.affiliation-marquee:hover .affiliation-marquee__track { animation-play-state: paused; }
@keyframes affiliation-scroll { to { transform: translateX(-50%); } }
.home-closing { padding: clamp(68px,8vw,112px) var(--page-gutter); color: var(--bone); background: var(--night); }
.home-closing__inner { width: min(100%,var(--content-width)); display: grid; grid-template-columns: minmax(0,1.35fr) minmax(260px,.65fr); align-items: end; gap: clamp(28px,5vw,80px); margin: 0 auto; }
.home-closing__copy { min-width: 0; }
.home-closing h2 { max-width: 11ch; margin: 15px 0 20px; font-family: var(--font-display); font-size: clamp(50px,8vw,98px); font-weight: 400; letter-spacing: -.055em; line-height: 1; }
.home-closing__copy > p:last-child { max-width: 58ch; margin: 0; color: rgba(234,243,239,.78); font-size: 18px; line-height: 1.6; }
.home-closing .eyebrow { margin: 0; color: var(--signal-on-dark); }
.home-closing__actions { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
.home-closing__actions > a:first-child { color: var(--bone); font-family: var(--font-label); font-size: 17px; }
.button-light { min-height: 48px; display: inline-flex; align-items: center; justify-content: space-between; gap: 18px; padding: 0 14px; color: var(--ink); background: var(--bone); border-radius: 2px; text-decoration: none; }
.button-light:hover { color: var(--paper); background: var(--signal-ink); }
.editorial-page { width: min(100%,var(--content-width)); margin: 0 auto; padding: clamp(66px,10vw,132px) var(--page-gutter) clamp(80px,11vw,150px); }
.editorial-intro { max-width: 880px; padding-bottom: clamp(50px,8vw,100px); }
.editorial-intro h1 { max-width: 14ch; margin: 18px 0; font-family: var(--font-display); font-size: clamp(49px,8.4vw,104px); font-weight: 400; letter-spacing: -.06em; line-height: .98; }
.editorial-intro > p:last-child { max-width: 66ch; margin: 0; color: var(--ink-2); font-size: 18px; }
.editorial-section { display: grid; grid-template-columns: minmax(210px,.64fr) minmax(0,1.36fr); gap: clamp(32px,7vw,100px); padding: clamp(55px,8vw,105px) 0; border-top: 1px solid var(--line); }
.editorial-section__label h2 { max-width: 12ch; margin: 15px 0; font-family: var(--font-display); font-size: clamp(32px,4.6vw,56px); font-weight: 400; line-height: 1.02; letter-spacing: -.04em; }
.numbered-list { margin: 0; padding: 0; list-style: none; }
.numbered-list li { min-height: 76px; display: grid; grid-template-columns: 50px minmax(0,1fr); align-items: center; gap: 15px; border-bottom: 1px solid var(--line); }
.numbered-list li:first-child { border-top: 1px solid var(--line); }
.numbered-list li > span { color: var(--signal-ink); font-family: var(--font-label); font-size: 12px; }
.numbered-list li p { margin: 0; }
.about-statement { margin: 0 calc((100vw - min(100vw,var(--content-width)))/-2); padding: clamp(64px,10vw,140px) max(var(--page-gutter),calc((100vw - var(--content-width))/2)); }
.dark-panel { color: var(--bone); background: var(--ink); }
.dark-panel .eyebrow { color: var(--signal-on-dark); }
.about-statement h2 { max-width: 14ch; margin: 18px 0; font-family: var(--font-display); font-size: clamp(44px,7vw,82px); font-weight: 400; letter-spacing: -.05em; line-height: .98; }
.about-statement > p:last-child { max-width: 68ch; color: rgba(234,243,239,.75); }
.team-list { grid-template-columns: 1fr; }
.team-feature { display: grid; grid-template-columns: minmax(260px,.76fr) minmax(0,1.24fr); gap: clamp(28px,7vw,100px); align-items: center; padding: 34px 0; border-top: 1px solid var(--line); }
.team-feature:nth-of-type(odd) { grid-template-columns: minmax(0,1.24fr) minmax(260px,.76fr); }
.team-feature:nth-of-type(odd) .profile-portrait { order: 2; }
.profile-portrait { position: relative; min-height: 340px; display: grid; place-items: center; overflow: hidden; color: var(--bone); background: #0F4949; }
.team-feature--2 .profile-portrait { background: #145B57; }
.team-feature--3 .profile-portrait { background: #265E57; }
.team-feature__copy h3 { margin: 10px 0; font-family: var(--font-display); font-size: clamp(36px,5vw,58px); font-weight: 400; line-height: 1; }
.team-feature__copy > p:not(.eyebrow) { max-width: 60ch; font-size: 15px; }
.team-feature__hours { font-family: var(--font-label); font-size: 10px !important; }
.specialist-profile-layout { display: grid; grid-template-columns: minmax(260px,.75fr) minmax(0,1.25fr); gap: clamp(32px,7vw,96px); align-items: start; padding-top: 28px; border-top: 1px solid var(--line); }
.specialist-profile-layout__portrait .profile-portrait { min-height: 480px; }
.specialist-profile-layout__portrait > .eyebrow { margin-top: 16px; }
.specialist-profile-layout__body > section { padding: 20px 0; border-bottom: 1px solid var(--line); }
.specialist-profile-layout__body > section:first-child { padding-top: 0; }
.specialist-profile-layout__body > section p:not(.eyebrow) { max-width: 66ch; }
.credential-list--large { flex-direction: column; list-style: none; padding: 0; }
.credential-list--large li { font-family: var(--font-label); font-size: 12px; }
.profile-achievements { padding-left: 20px; }
.profile-achievements li { padding: 5px 0; }
.claim-note { color: var(--ink-2); font-size: 11px; }
.button-primary { min-height: 48px; display: inline-flex; align-items: center; justify-content: space-between; gap: 18px; margin-top: 22px; padding: 0 15px; color: var(--paper); background: var(--signal-ink); border-radius: 2px; text-decoration: none; }
.button-primary:hover { background: var(--ink); }
.services-layout { display: grid; grid-template-columns: minmax(220px,.7fr) minmax(0,1.3fr); gap: clamp(28px,7vw,100px); align-items: start; }
.services-sidebar { position: sticky; top: 120px; min-height: 520px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 22px; background: var(--paper); border: 1px solid var(--line); }
.services-sidebar .eyebrow { align-self: flex-start; }
.services-sidebar > p:last-child { color: var(--signal-ink); font-family: var(--font-label); font-size: 10px; text-align: center; text-transform: uppercase; }
.services-figure { width: min(100%,270px); height: 430px; color: var(--ink-2); }
.services-categories { min-width: 0; }
.service-category { min-height: 85vh; padding: 32px 0 70px; border-top: 1px solid var(--line); scroll-margin-top: 130px; }
.service-category h2 { max-width: 16ch; margin: 16px 0 10px; font-family: var(--font-display); font-size: clamp(36px,5vw,60px); font-weight: 400; line-height: 1; }
.service-category__lead { font-size: 13px; }
.service-category__lead a { color: var(--signal-ink); }
.procedure-list { margin: 28px 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.procedure-list li { display: grid; grid-template-columns: 45px minmax(0,1fr) auto; gap: 13px; padding: 20px 0; border-bottom: 1px solid var(--line); transition: color 150ms ease; }
.procedure-list li:hover { color: var(--signal-ink); }
.procedure-list__number, .procedure-list__region { color: var(--signal-ink); font-family: var(--font-label); font-size: 9px; text-transform: uppercase; }
.procedure-list__region { align-self: start; }
.procedure-list h3 { margin: 0 0 7px; font-family: var(--font-display); font-size: 24px; font-weight: 400; }
.procedure-list h3 a { text-decoration: none; }
.procedure-list p { max-width: 62ch; margin: 0; color: var(--ink-2); font-size: 13px; }
.cross-specialty { margin: 70px calc((100vw - min(100vw,var(--content-width)))/-2) 0; padding: clamp(65px,10vw,120px) max(var(--page-gutter),calc((100vw - var(--content-width))/2)); }
.cross-specialty h2 { margin: 14px 0; font-family: var(--font-display); font-size: clamp(40px,6vw,72px); font-weight: 400; }
.cross-specialty > p:not(.eyebrow) { max-width: 57ch; margin-bottom: 28px; color: rgba(234,243,239,.76); }
.service-detail-layout { display: grid; grid-template-columns: minmax(250px,.75fr) minmax(0,1.25fr); gap: clamp(28px,8vw,110px); padding: 24px 0 45px; border-top: 1px solid var(--line); }
.service-detail-layout > .services-figure { position: sticky; top: 115px; height: min(65vh,500px); background: var(--paper); }
.service-detail-layout h2 { font-family: var(--font-display); font-size: 34px; font-weight: 400; }
.service-detail-note { margin: 36px 0 10px; padding: 16px; background: #E5F0EC; border-left: 2px solid var(--clinical); font-size: 13px; }
.service-detail-note p { margin-bottom: 0; }
.legal-page { max-width: 920px; }
.legal-page .editorial-intro { padding-bottom: 34px; }
.legal-page h2 { margin: 44px 0 10px; font-family: var(--font-display); font-size: 30px; font-weight: 400; }
.legal-page > p:not(.draft-note) { max-width: 72ch; color: var(--ink-2); }
.draft-note { display: inline-block; padding: 8px 11px; background: #E5F0EC; color: var(--signal-ink); font-family: var(--font-label); font-size: 10px; }
.not-found-page { min-height: 66vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 70px var(--page-gutter); text-align: center; }
.not-found-page__figure { position: relative; width: 150px; height: 260px; margin: 10px 0; }
.not-found-page__figure .ortho-figure { width: 100%; height: 100%; color: var(--ink-2); }
.not-found-page__figure > span { position: absolute; top: 63%; left: 39%; color: var(--bone); font-size: 42px; }
.not-found-page h1 { max-width: 14ch; margin: 10px 0; font-family: var(--font-display); font-size: clamp(42px,7vw,78px); font-weight: 400; line-height: 1; }
.not-found-page > p:not(.eyebrow) { color: var(--ink-2); }
.contact-page { padding-top: clamp(66px,10vw,132px); }
.contact-page__heading { max-width: 820px; }
.contact-page__heading > p:last-child { font-size: 18px; }
.contact-page__fields { gap: 18px 16px; }
.contact-page__field label { display: block; }
.contact-page__field label > span { display: block; }
.contact-page__field input, .contact-page__field select, .contact-page__field textarea { font: inherit; font-size: 15px; }
.contact-page__field input[aria-invalid="true"], .contact-page__field select[aria-invalid="true"], .contact-page__field textarea[aria-invalid="true"] { border-color: #A12D3D; }
.field-error { margin: 0; color: #A12D3D; font-size: 12px; }
.honeypot { position: absolute !important; left: -10000px !important; width: 1px !important; height: 1px !important; overflow: hidden !important; }
.consent-field { display: flex; align-items: flex-start; gap: 10px; margin-top: 21px; font-size: 13px; }
.consent-field input { width: 20px; height: 20px; flex: 0 0 auto; accent-color: var(--signal-ink); }
.form-status--error { color: #A12D3D; }
.contact-page__submit:disabled { opacity: .7; cursor: wait; }
.open-chip { width: fit-content; display: flex; align-items: center; gap: 8px; padding: 7px 9px; color: var(--ink-2); border: 1px solid var(--line); font-family: var(--font-label); font-size: 9px; }
.open-chip > span:first-child { width: 7px; height: 7px; border-radius: 50%; background: var(--ink-2); }
.open-chip.is-open > span:first-child { background: var(--clinical); }
.open-chip > span:last-child { padding-left: 8px; border-left: 1px solid var(--line); }
.directions-link { padding: 9px 0; color: var(--signal-ink) !important; font-family: var(--font-label); font-size: 11px; }
.contact-rating { width: 100%; display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; padding-top: 15px; border-top: 1px solid var(--line); }
.contact-rating strong { color: var(--signal-ink); font-family: var(--font-display); font-size: 24px; font-weight: 400; }
.contact-rating span { align-self: center; font-size: 12px; }
.contact-rating small { grid-column: 1 / -1; color: var(--ink-2); font-size: 10px; }
.what-to-bring { width: 100%; padding-top: 12px; border-top: 1px solid var(--line); }
.what-to-bring ul { margin: 0; padding-left: 18px; font-size: 12px; }
.what-to-bring li { padding: 2px 0; }
.contact-success { min-height: 68vh; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; width: min(100%,900px); margin: 0 auto; padding: 80px var(--page-gutter); }
.contact-success svg { width: 100px; height: 100px; margin: 14px 0; overflow: visible; }
.contact-success svg path { fill: none; stroke: var(--clinical); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 140; animation: success-draw 700ms var(--ease-draw) both; }
@keyframes success-draw { from { stroke-dashoffset: 140; } to { stroke-dashoffset: 0; } }
.contact-success h1 { max-width: 14ch; font-family: var(--font-display); font-size: clamp(42px,7vw,74px); font-weight: 400; line-height: 1; }
.contact-success > p:not(.eyebrow) { max-width: 56ch; }
.footer-top { grid-template-columns: 1.1fr .8fr 1fr 1fr 1fr 1.2fr; }
.footer-column a { display: block; }
.footer-tools { display: flex; flex-direction: column; gap: 25px; }
.footer-newsletter { display: flex; flex-direction: column; gap: 8px; }
.footer-newsletter > label { color: var(--bone); font-size: 12px; }
.footer-newsletter > div { display: flex; border-bottom: 1px solid rgba(234,243,239,.5); }
.footer-newsletter input { min-width: 0; width: 100%; min-height: 42px; color: var(--bone); background: transparent; border: 0; font: inherit; font-size: 12px; }
.footer-newsletter button { width: 44px; min-height: 44px; color: var(--bone); background: transparent; border: 0; font-size: 18px; cursor: pointer; }
.footer-newsletter small, .footer-newsletter [role="status"] { color: rgba(234,243,239,.62); font-size: 10px; }
.footer-bottom { gap: 16px; }
.footer-bottom > span:nth-child(2) { color: rgba(234,243,239,.6); }
.medical-disclaimer + .site-footer { margin-top: 0; }
.mobile-action-bar { grid-template-columns: repeat(4,minmax(0,1fr)); }
.mobile-action-bar a { min-height: 52px; font-size: 11px; }
.contact-page__details { padding: clamp(18px,3vw,26px); }

@media (max-width: 1100px) {
  .primary-nav { gap: 13px; }
  .header-phone { display: none; }
  .footer-top { grid-template-columns: repeat(3,minmax(0,1fr)); }
  .home-hero__title { font-size: clamp(50px,7.4vw,88px); }
}
@media (max-width: 900px) {
  .home-hero { grid-template-columns: minmax(0,1fr) minmax(250px,.85fr); grid-template-rows: minmax(520px,auto) auto; }
  .home-hero__figure { right: -18%; }
  .home-closing__inner { grid-template-columns: minmax(0,1fr); gap: 28px; }
  .home-closing__actions { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
  .editorial-section { grid-template-columns: minmax(180px,.55fr) minmax(0,1.45fr); }
  .services-layout { grid-template-columns: minmax(180px,.65fr) minmax(0,1.35fr); }
  .services-sidebar { top: 100px; min-height: 470px; padding: 15px; }
  .services-figure { height: 370px; }
  .home-doctor, .home-doctor:nth-child(even), .team-feature, .team-feature:nth-of-type(odd) { grid-template-columns: minmax(210px,.7fr) minmax(0,1.3fr); gap: 30px; }
  .home-doctor:nth-child(even) .home-doctor__portrait, .team-feature:nth-of-type(odd) .profile-portrait { order: 0; }
  .home-story__layout { grid-template-columns: minmax(220px,.75fr) minmax(0,1.25fr); }
}
@media (max-width: 760px) {
  .utility-bar { display: none; }
  .site-header { height: var(--header-height); }
  .header-inner { height: var(--header-height); }
  .primary-nav { position: fixed; z-index: 101; inset: 0; width: 100%; height: 100dvh; display: flex; flex-direction: column; align-items: stretch; justify-content: center; gap: 0; padding: 70px var(--page-gutter) 100px; color: var(--bone); background: var(--night); opacity: 0; visibility: hidden; clip-path: inset(0 0 0 100%); transition: clip-path 420ms var(--ease-precise), opacity 200ms ease, visibility 200ms; }
  .primary-nav.is-open { opacity: 1; visibility: visible; clip-path: inset(0); }
  .primary-nav .nav-link { min-height: 72px; border-bottom: 1px solid rgba(234,243,239,.22); font-family: var(--font-display); font-size: clamp(30px,8vw,52px); }
  .primary-nav .nav-index { color: var(--signal-on-dark); font-size: 10px; }
  .primary-nav .nav-appointment { width: fit-content; margin-top: 25px; }
  .mobile-menu-actions { display: flex; gap: 10px; margin-top: 18px; }
  .mobile-menu-actions a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 10px; border: 1px solid rgba(234,243,239,.3); font-family: var(--font-label); font-size: 10px; text-decoration: none; }
  .menu-toggle { position: relative; z-index: 110; }
  .header-phone { display: none; }
  .home-hero { grid-template-columns: 1fr; grid-template-rows: auto auto auto; padding-top: 42px; }
  .home-hero__copy { padding: 12px 0 25px; }
  .home-hero__title { max-width: 10ch; font-size: clamp(48px,11vw,82px); }
  .home-hero__figure-area { min-height: 470px; padding: 10px 0 35px; }
  .home-hero__figure-frame { min-height: 435px; }
  .home-hero__figure { right: -5%; width: min(72%,330px); height: 100%; }
  .home-hero__fact-strip { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 0 14px; }
  .home-hero__fact { min-height: 74px; }
  .trust-metrics__inner { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .trust-metric:nth-child(odd) { border-left: 0; }
  .triage__layout { grid-template-columns: 1fr; }
  .triage__figure-stage { min-height: 500px; }
  .triage__figure { width: min(65%,280px); }
  .triage__panel { min-height: 0; }
  .triage__list-wrap { grid-template-columns: 1fr; }
  .triage__region-list { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .home-story__layout { grid-template-columns: 1fr; }
  .home-story__stage { display: none; }
  .home-story__step { min-height: auto; padding: 35px 0; }
  .home-story__mobile-anatomy { min-height: 230px; display: grid; place-items: center; background: var(--paper); }
  .home-story__mobile-anatomy .ortho-figure { width: min(76%,230px); height: 220px; }
  .home-story__surgeon-panel ul { grid-template-columns: 1fr; }
  .journey-section { min-height: 0; padding: 70px 0 30px; }
  .journey-window { overflow: visible; }
  .journey-track { width: 100%; min-height: auto; flex-direction: column; padding: 0 var(--page-gutter); transform: none !important; }
  .journey-step { width: 100%; min-height: 210px; padding: 19px 0 22px; }
  .journey-step h3 { margin-top: 22px; }
  .home-doctor, .home-doctor:nth-child(even), .team-feature, .team-feature:nth-of-type(odd) { grid-template-columns: 1fr; gap: 20px; }
  .home-doctor:nth-child(even) .home-doctor__portrait, .team-feature:nth-of-type(odd) .profile-portrait { order: 0; }
  .home-doctor__portrait, .profile-portrait { min-height: 300px; }
  .home-doctor__footer { align-items: flex-start; flex-direction: column; }
  .patient-story { width: 86vw; min-height: 300px; }
  .faq-item__answer { padding-left: 45px; }
  .home-closing__actions { margin-top: 0; }
  .editorial-section { grid-template-columns: 1fr; gap: 28px; }
  .team-feature { padding: 25px 0; }
  .specialist-profile-layout { grid-template-columns: 1fr; }
  .specialist-profile-layout__portrait .profile-portrait { min-height: 380px; }
  .services-layout { grid-template-columns: 1fr; }
  .services-sidebar { display: none; }
  .service-category { min-height: 0; padding: 32px 0 56px; }
  .service-detail-layout { grid-template-columns: 1fr; }
  .service-detail-layout > .services-figure { position: relative; top: auto; height: 330px; }
  .cross-specialty { margin-top: 40px; }
  .footer-top { grid-template-columns: repeat(2,minmax(0,1fr)); }
  .footer-brand, .footer-tools { grid-column: 1 / -1; }
  .medical-disclaimer { align-items: flex-start; flex-direction: column; gap: 5px; }
  .floating-whatsapp, .custom-cursor { display: none; }
  .mobile-action-bar { display: grid; }
  .contact-page__layout { grid-template-columns: 1fr; }
  .contact-page__fields { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
@media (max-width: 480px) {
  body { font-size: 16px; }
  .home-hero { padding-top: 30px; }
  .home-hero__title { font-size: clamp(45px,12vw,65px); }
  .home-hero__intro { font-size: 16px; }
  .home-hero__figure-area { min-height: 410px; }
  .home-hero__figure-frame { min-height: 390px; }
  .triage__figure-stage { min-height: 430px; }
  .triage__figure { width: min(70%,250px); }
  .triage__doctors { margin-top: 12px; }
  .triage__doctor { align-items: flex-start; flex-direction: column; }
  .home-hero__actions { align-items: stretch; flex-direction: column; }
  .home-hero__actions a { width: 100%; }
  .contact-page__fields { grid-template-columns: 1fr; }
  .contact-page__field--wide { grid-column: auto; }
  .contact-page__form-heading { align-items: flex-start; flex-direction: column; }
  .contact-page__details { padding: 20px; }
  .footer-top { grid-template-columns: 1fr; }
  .footer-brand, .footer-tools { grid-column: auto; }
  .footer-bottom { align-items: flex-start; flex-direction: column; }
  .numbered-list li { grid-template-columns: 38px minmax(0,1fr); }
  .faq-item h3 button { grid-template-columns: 32px minmax(0,1fr) 28px; font-size: 20px; }
  .faq-item__answer { padding: 0 28px 17px 42px; }
  .procedure-list li { grid-template-columns: 35px minmax(0,1fr); }
  .procedure-list__region { grid-column: 2; }
  .medical-disclaimer { padding-bottom: 16px; }
  .floating-whatsapp { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 150ms !important; }
  .page-curtain, .custom-cursor, .home-preloader { display: none !important; }
  .affiliation-marquee__track { animation: none !important; }
  .journey-track, .home-story__stage { transform: none !important; }
}
html[data-reduced-motion="true"] *, html[data-reduced-motion="true"] *::before, html[data-reduced-motion="true"] *::after { scroll-behavior: auto !important; animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 150ms !important; }
html[data-reduced-motion="true"] .page-curtain, html[data-reduced-motion="true"] .custom-cursor, html[data-reduced-motion="true"] .home-preloader { display: none !important; }
html[data-reduced-motion="true"] .affiliation-marquee__track { animation: none !important; }

/* Layout correction: keep the viewport on a single horizontal canvas and restore
   the metrics band as a deliberate, responsive editorial grid. */
html,
body,
#root {
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
}

#root,
main,
.route-shell {
  min-width: 0;
}

.home-bridge {
  grid-template-columns: minmax(150px, .7fr) minmax(0, 1.5fr) minmax(155px, .7fr);
  padding-right: max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter)));
  padding-left: max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter)));
}

.home-bridge > * {
  min-width: 0;
}

.trust-metrics {
  padding: clamp(42px, 6vw, 76px) var(--page-gutter) clamp(32px, 4.5vw, 55px);
  color: var(--bone);
  background: var(--clinical);
}

.trust-metrics__inner {
  width: min(100%, var(--content-width));
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin: 0 auto;
  border-top: 1px solid rgba(234, 243, 239, .36);
  border-bottom: 1px solid rgba(234, 243, 239, .36);
}

.trust-metric {
  position: relative;
  min-width: 0;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  padding: 22px clamp(12px, 1.8vw, 24px) 20px;
  border-left: 1px solid rgba(234, 243, 239, .28);
  transition: background-color 280ms var(--ease-precise), transform 280ms var(--ease-precise);
}

.trust-metric:first-child {
  border-left: 0;
  padding-left: 0;
}

.trust-metric:hover {
  background-color: rgba(7, 19, 31, .14);
  transform: translateY(-3px);
}

.trust-metric strong {
  color: var(--signal-on-dark);
  font-family: var(--font-display);
  font-size: clamp(30px, 4vw, 54px);
  font-weight: 600;
  letter-spacing: -.06em;
  line-height: 1;
}

.trust-metric span {
  max-width: 18ch;
  color: var(--bone);
  font-size: clamp(12px, 1vw, 14px);
  line-height: 1.4;
}

.trust-metric small {
  position: absolute;
  top: 23px;
  right: clamp(12px, 1.8vw, 24px);
  color: var(--bone);
  font: 10px var(--font-label);
}

.trust-metrics__note {
  width: min(100%, var(--content-width));
  margin: 15px auto 0;
  color: var(--bone);
  font-size: 11px;
}

.floating-whatsapp {
  width: 60px;
  height: 60px;
  min-height: 60px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, .3);
  border-radius: 50%;
  box-shadow: 0 8px 25px rgba(7, 30, 45, .22);
  transition: transform 280ms var(--ease-precise), background-color 280ms ease, box-shadow 280ms ease;
}

.floating-whatsapp svg {
  width: 27px;
  height: 27px;
}

.floating-whatsapp:hover {
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 12px 30px rgba(7, 30, 45, .28);
}

.mobile-action-bar__whatsapp {
  width: 17px;
  height: 17px;
  margin-right: 5px;
  vertical-align: -4px;
}

.contact-page__details {
  background: #E5F0EC;
  border-top: 3px solid var(--clinical);
}

.contact-page__form-note {
  max-width: 72ch;
}

.contact-page__form,
.contact-page__details,
.contact-map,
.contact-map__heading > * {
  min-width: 0;
}

.contact-map {
  margin-top: clamp(55px, 8vw, 105px);
  padding: clamp(22px, 4vw, 48px);
  background: #E1ECE8;
  border-top: 1px solid var(--line);
}

.contact-map__heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 30px;
  margin-bottom: 25px;
}

.contact-map__heading .eyebrow {
  margin-bottom: 12px;
}

.contact-map__heading h2 {
  max-width: 16ch;
  margin: 0 0 12px;
  font-family: var(--font-display);
  font-size: clamp(30px, 4.6vw, 54px);
  font-weight: 600;
  letter-spacing: -.055em;
  line-height: 1.05;
}

.contact-map__heading p:last-child {
  max-width: 58ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 14px;
}

.contact-map__heading .button-primary {
  flex: 0 0 auto;
  text-decoration: none;
}

.contact-map__frame {
  position: relative;
  overflow: hidden;
  height: clamp(270px, 42vw, 510px);
  background: #D1E2DD;
  border: 1px solid rgba(18, 59, 59, .18);
}

.contact-map__frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  filter: saturate(.76) contrast(1.03);
  transition: filter 500ms var(--ease-precise), transform 800ms var(--ease-precise);
}

.contact-map__frame:hover iframe {
  filter: saturate(1) contrast(1.03);
  transform: scale(1.015);
}

.contact-map__caption {
  margin: 10px 0 0;
  color: var(--ink-2);
  font: 10px/1.5 var(--font-label);
}

.contact-success .button-primary {
  margin: 15px 0 8px;
  text-decoration: none;
}

.contact-success .text-link {
  color: var(--signal-ink);
}

@media (max-width: 900px) {
  .trust-metrics__inner { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .trust-metric { border-bottom: 1px solid rgba(234, 243, 239, .28); }
  .trust-metric:nth-child(3n + 1) { border-left: 0; }
  .trust-metric:nth-last-child(-n + 2) { border-bottom: 0; }
  .home-bridge { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); }
  .home-bridge a { grid-column: 2; }
}

@media (max-width: 640px) {
  .trust-metrics { padding-top: 34px; }
  .trust-metrics__inner { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .trust-metric { min-height: 122px; padding: 17px 12px 16px; }
  .trust-metric:nth-child(3n + 1) { border-left: 1px solid rgba(234, 243, 239, .28); }
  .trust-metric:nth-child(odd) { border-left: 0; }
  .trust-metric:nth-last-child(2) { border-bottom: 1px solid rgba(234, 243, 239, .28); }
  .trust-metric strong { font-size: clamp(29px, 9vw, 42px); }
  .trust-metric small { top: 16px; right: 12px; }
  .home-bridge { grid-template-columns: minmax(0, 1fr); gap: 17px; }
  .home-bridge a { grid-column: auto; }
  .contact-map { margin-top: 52px; padding: 21px 15px; }
  .contact-map__heading { align-items: flex-start; flex-direction: column; gap: 19px; }
  .contact-map__heading .button-primary { width: fit-content; }
  .contact-map__frame { height: 330px; }
  .floating-whatsapp { width: 54px; height: 54px; min-height: 54px; }
}

.about-team-visual {
  margin: 0 0 clamp(65px, 10vw, 135px);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}
.about-team-visual picture { display: block; overflow: hidden; background: var(--bone); }
.about-team-visual img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center 43%;
}
.about-team-visual figcaption {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 18px;
  padding: 13px 0;
  border-top: 1px solid var(--line);
  color: var(--ink-2);
  font-size: 12px;
}
.about-team-visual figcaption .eyebrow { margin: 0; color: var(--signal-ink); }

@media (max-width: 900px) {
  .about-team-visual img { aspect-ratio: 4 / 5; object-position: center 47%; }
  .about-team-visual figcaption { align-items: flex-start; flex-direction: column; gap: 5px; }
  .journey-section { min-height: 0; padding: 70px 0 35px; }
  .journey-window { overflow: visible; }
  .journey-track { width: 100%; min-height: auto; flex-direction: column; padding: 0 var(--page-gutter); transform: none !important; }
  .journey-step { width: 100%; min-height: 210px; padding: 19px 0 22px; }
  .journey-step h3 { margin-top: 22px; }
  .home-story__layout { grid-template-columns: 1fr; }
  .home-story__stage { display: none; }
  .home-story__step { min-height: 0; padding: 35px 0; }
  .home-story__mobile-anatomy { min-height: 230px; display: grid; place-items: center; background: var(--paper); }
  .home-story__mobile-anatomy .ortho-figure { width: min(76%, 230px); height: 220px; }
  .services-layout { grid-template-columns: 1fr; }
  .services-sidebar { display: none; }
  .service-category { min-height: 0; padding: 32px 0 56px; }
  .mobile-action-bar { display: grid; }
  body { padding-bottom: calc(var(--mobile-bar-height, 62px) + env(safe-area-inset-bottom)); }
}

/* Portfolio layout: team photography, clear specialty routing and regular page flow. */
.home-hero { min-height: 0; grid-template-columns: minmax(0, 1.03fr) minmax(340px, .97fr); grid-template-rows: minmax(500px, auto) auto; overflow: visible; }
.home-hero__copy { padding: clamp(52px, 7vw, 100px) 0; }
.home-hero__title { max-width: 11ch; font-size: clamp(50px, 6.3vw, 92px); }
.home-hero__title > span { display: block; }
.home-hero__photo-area { align-self: center; min-width: 0; }
.home-hero__team-image { display: block; overflow: hidden; width: 100%; background: var(--paper); }
.home-hero__team-image img { display: block; width: 100%; aspect-ratio: 2 / 1; object-fit: cover; object-position: center top; }
.home-hero__photo-caption { display: flex; justify-content: space-between; gap: 10px; margin: 0; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--ink-2); font: 9px/1.4 var(--font-label); letter-spacing: .05em; }
.home-hero__fact-strip { margin-top: 10px; }
.triage__layout--text { grid-template-columns: minmax(260px, .8fr) minmax(0, 1.2fr); align-items: stretch; }
.triage__layout--text .triage__region-list { display: flex; flex-direction: column; gap: 0; }
.triage__layout--text .triage__region-option { grid-template-columns: 38px minmax(0, 1fr) 20px; min-height: 62px; text-align: left; }
.triage__region-option.is-selected { color: var(--signal-ink); border-color: var(--signal-ink); }
.triage__layout--text .triage__panel { min-height: 0; }
.triage__doctor small { display: block; margin-top: 3px; color: var(--ink-2); font-size: 10px; }
.home-services { padding: clamp(74px, 10vw, 138px) var(--page-gutter); background: var(--paper); }
.home-services > .home-section-heading, .home-services__list, .home-services__all { width: min(100%, var(--content-width)); margin-right: auto; margin-left: auto; }
.home-services .home-section-heading { margin-bottom: 40px; }
.home-services__item { display: grid; grid-template-columns: 54px minmax(0, 1fr) auto; gap: 16px 22px; align-items: start; padding: 24px 0; border-top: 1px solid var(--line); }
.home-services__number { color: var(--signal-ink); font: 12px var(--font-label); }
.home-services__item h3 { margin: 0 0 7px; font: 400 clamp(24px, 3.3vw, 38px)/1.1 var(--font-display); }
.home-services__item p, .home-services__item ul { margin: 0 0 8px; color: var(--ink-2); font-size: 13px; }
.home-services__item ul { display: flex; flex-wrap: wrap; gap: 4px 22px; padding-left: 16px; }
.home-services__item > .text-link { align-self: center; white-space: nowrap; }
.home-services__all { display: block; padding-top: 16px; border-top: 1px solid var(--line); color: var(--signal-ink); text-align: right; text-decoration: none; }
.journey-section { min-height: 0; }
.journey-steps { width: min(100% - (2 * var(--page-gutter)), var(--content-width)); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: 0 auto; padding: 0; list-style: none; }
.journey-steps__item { display: flex; flex-direction: column; gap: 35px; min-height: 190px; padding: 19px 18px 20px 0; border-top: 1px solid rgba(234,243,239,.4); }
.journey-steps__item > span { color: var(--signal-on-dark); font: 28px var(--font-label); }
.journey-steps__item h3 { margin: 0 0 4px; font: 400 26px var(--font-display); }
.journey-steps__item p { max-width: 24ch; margin: 0; color: rgba(234,243,239,.72); font-size: 13px; }
.services-sidebar { align-items: stretch; justify-content: flex-start; gap: 0; }
.services-sidebar > a { display: grid; grid-template-columns: 35px 1fr; gap: 8px; align-items: start; padding: 15px 0; border-top: 1px solid var(--line); color: var(--ink); text-decoration: none; }
.services-sidebar > a span { color: var(--signal-ink); font: 11px var(--font-label); }
.services-sidebar > a.is-active { color: var(--signal-ink); }
.services-sidebar > p:last-child { margin-top: auto; padding-top: 18px; text-align: left; }
.service-detail-layout { grid-template-columns: minmax(0, 780px); }
.service-detail-specialist { padding: 28px; background: var(--paper); border: 1px solid var(--line); }
.contact-success svg { display: none; }

@media (max-width: 900px) {
  .home-hero { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto auto; padding-top: 38px; }
  .home-hero__copy { padding: 25px 0 32px; }
  .home-hero__title { max-width: 12ch; font-size: clamp(46px, 8vw, 74px); }
  .home-hero__photo-area { grid-row: 2; }
  .home-hero__team-image img { aspect-ratio: 4 / 5; object-position: center 25%; }
  .about-team-visual img { aspect-ratio: 4 / 5; object-position: center 25%; }
  .home-hero__fact-strip { grid-row: 3; }
  .triage__layout--text { grid-template-columns: minmax(0, 1fr); }
  .triage__layout--text .triage__region-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 14px; }
  .journey-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .home-hero__photo-caption { flex-direction: column; }
  .home-hero__fact-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-services__item { grid-template-columns: 34px minmax(0, 1fr); }
  .home-services__item > .text-link { grid-column: 2; justify-self: start; }
  .home-services__item ul { display: block; }
  .journey-steps { grid-template-columns: minmax(0, 1fr); }
  .journey-steps__item { min-height: 125px; flex-direction: row; gap: 18px; padding: 15px 0; }
  .journey-steps__item > span { min-width: 38px; }
}

/* Specialist profiles use the real team photograph only as a team image. */
.home-doctor,
.home-doctor:nth-child(even) { grid-template-columns: 92px minmax(0, 1fr); gap: clamp(22px, 5vw, 70px); align-items: start; }
.home-doctor__index { padding-top: 9px; border-top: 1px solid var(--line); color: var(--signal-ink); font: 13px var(--font-label); }
.home-doctor__index span { display: block; }
.home-doctor__content { max-width: 740px; }
.team-feature,
.team-feature:nth-of-type(odd) { grid-template-columns: 100px minmax(0, 1fr); gap: clamp(22px, 5vw, 70px); align-items: start; }
.team-feature__index { padding-top: 7px; border-top: 1px solid var(--line); color: var(--signal-ink); font: 12px var(--font-label); }
.team-feature__index > span, .team-feature__index > small { display: block; }
.team-feature__index > small { margin-top: 14px; color: var(--ink-2); font-size: 9px; line-height: 1.6; }
.specialist-profile-layout__schedule { position: sticky; top: 110px; padding: 22px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.specialist-profile-layout__schedule > strong,
.specialist-profile-layout__schedule > span { display: block; }
.specialist-profile-layout__schedule > strong { margin-top: 12px; font: 400 25px/1.2 var(--font-display); }
.specialist-profile-layout__schedule > span { margin-top: 5px; font-family: var(--font-label); font-size: 13px; }
.specialist-profile-layout__schedule > p:last-child { margin-top: 20px; color: var(--ink-2); font-size: 13px; }

@media (max-width: 900px) {
  .home-doctor, .home-doctor:nth-child(even), .team-feature, .team-feature:nth-of-type(odd) { grid-template-columns: 72px minmax(0, 1fr); gap: 22px; }
  .specialist-profile-layout__schedule { position: static; }
}
@media (max-width: 600px) {
  .home-doctor, .home-doctor:nth-child(even), .team-feature, .team-feature:nth-of-type(odd) { grid-template-columns: 1fr; gap: 15px; }
  .team-feature__index > small { margin-top: 5px; }
}

/* Montserrat-led clinical palette and the responsive practice image carousel. */
:root { --bone: #EAF3EF; }
body { font-family: var(--font-body); font-size: 17px; line-height: 1.65; }

.eyebrow,
.placeholder-path,
.utility-bar,
.wordmark-sub,
.header-phone,
.nav-index,
.home-hero__photo-caption,
.footer-label,
.credential-list,
.home-doctor__footer,
.patient-stories__controls,
.journey-section__note,
.contact-page__field small,
.open-chip {
  font-family: var(--font-label);
  font-weight: 600;
  letter-spacing: .055em;
}

.home-hero__title,
.editorial-intro h1,
.home-section-heading h2,
.editorial-section__label h2,
.about-statement h2,
.home-doctor__content h3,
.home-services__item h3,
.journey-steps__item h3,
.faq-item h3 button,
.home-closing h2,
.service-category h2,
.cross-specialty h2,
.not-found-page h1,
.legal-page h2,
.contact-success h1,
.specialist-profile-layout__schedule > strong {
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: -.035em;
}

.home-hero__title { line-height: 1.04; }
.home-hero__title em { color: var(--signal-ink); font-style: italic; font-weight: 600; }
.editorial-intro h1 { line-height: 1.06; }
.home-section-heading h2,
.editorial-section__label h2,
.about-statement h2,
.home-closing h2,
.cross-specialty h2 { line-height: 1.08; }

.wordmark-name { font-family: var(--font-display); font-weight: 700; letter-spacing: -.055em; }
.wordmark-name > span { font-family: var(--font-display); font-weight: 700; letter-spacing: -.055em; }
.site-header.is-inverted .wordmark-three,
.site-header.is-inverted .utility-bar a,
.primary-nav .nav-index,
.is-inverted .nav-index,
.menu-open .nav-index,
.primary-nav .nav-index { color: var(--signal-on-dark); }
.journey-section .eyebrow,
.journey-step__number,
.journey-steps__item > span,
.patient-stories .eyebrow,
.patient-story__index,
.home-closing .eyebrow,
.dark-panel .eyebrow { color: var(--signal-on-dark); }

.site-header,
.primary-nav,
.medical-disclaimer,
.home-services,
.triage,
.contact-page__details,
.services-sidebar,
.service-detail-note { background-color: var(--bone); }
.medical-disclaimer { background-color: #E5F0EC; }
.service-detail-note,
.draft-note { background-color: #E5F0EC; }
.site-header.is-inverted,
.site-header.menu-open,
.site-footer,
.home-closing,
.journey-section,
.patient-stories,
.dark-panel { background-color: var(--night); }

.home-hero__primary,
.home-contact__cta,
.button-primary,
.button-light,
.floating-whatsapp,
.contact-page__submit {
  min-height: 48px;
  border-radius: 3px;
  font-weight: 600;
  letter-spacing: .005em;
  transition: transform var(--duration-micro) var(--ease-precise), background-color var(--duration-micro) ease;
}
.home-hero__primary:hover,
.home-contact__cta:hover,
.button-primary:hover,
.button-light:hover,
.floating-whatsapp:hover,
.contact-page__submit:hover { transform: translateY(-1px); }
.home-hero__primary,
.home-contact__cta,
.button-primary,
.floating-whatsapp,
.contact-page__submit { background-color: var(--clinical); }
.home-hero__primary:hover,
.home-contact__cta:hover,
.button-primary:hover,
.floating-whatsapp:hover,
.contact-page__submit:hover { background-color: var(--night); }
.home-hero__secondary { min-height: 44px; color: var(--ink-2); }
.text-link,
.home-services__all,
.medical-disclaimer a,
.directions-link { color: var(--signal-ink); }
.contact-page__field input[aria-invalid="true"],
.contact-page__field select[aria-invalid="true"],
.contact-page__field textarea[aria-invalid="true"] { border-color: #A12D3D; }
.field-error,
.form-status--error { color: #8C2634; }

.practice-carousel { min-width: 0; width: 100%; }
.practice-carousel__frame {
  position: relative;
  width: 100%;
  overflow: hidden;
  aspect-ratio: 1.54;
  background: #D1E2DD;
  border: 1px solid var(--line);
}
.practice-carousel__picture { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.practice-carousel__picture img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 10%;
  transform: scale(1.02);
  transition: transform 1100ms var(--ease-precise), opacity 280ms ease;
}
.practice-carousel__frame--hospital .practice-carousel__picture img { object-position: center 18%; transform: scale(1.08); }
.practice-carousel__frame--focus .practice-carousel__picture img { object-position: center 25%; transform: scale(1.14); }
.practice-carousel__caption {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 18px;
  min-height: 112px;
  padding: 15px 0 14px;
  border-bottom: 1px solid var(--line);
}
.practice-carousel__caption .eyebrow { margin: 0 0 6px; color: var(--signal-ink); font-size: 10px; }
.practice-carousel__caption h2 { max-width: 34ch; margin: 0; font-size: clamp(17px, 1.6vw, 21px); font-weight: 600; line-height: 1.28; letter-spacing: -.025em; }
.practice-carousel__caption > div:first-child > p:last-child { margin: 7px 0 0; color: var(--ink-2); font-size: 12px; }
.practice-carousel__controls { display: flex; align-items: center; gap: 8px; }
.practice-carousel__dots { display: flex; align-items: center; gap: 8px; margin-right: 4px; }
.practice-carousel__dots button { width: 44px; height: 44px; min-width: 44px; min-height: 44px; display: grid; place-items: center; padding: 0; border: 0; background: transparent; cursor: pointer; }
.practice-carousel__dots button::before { width: 10px; height: 10px; border: 1px solid var(--ink-2); border-radius: 50%; background: transparent; content: ''; transition: background-color var(--duration-micro) ease, border-color var(--duration-micro) ease, transform var(--duration-micro) var(--ease-precise); }
.practice-carousel__dots button.is-active::before { background: var(--signal-ink); border-color: var(--signal-ink); transform: scale(1.15); }
.practice-carousel__arrow { min-width: 48px; min-height: 44px; padding: 0 9px; color: var(--ink-2); background: transparent; border: 1px solid var(--line); cursor: pointer; font-size: 11px; font-weight: 600; }
.practice-carousel__arrow:hover { color: var(--signal-ink); border-color: var(--signal); }

@media (max-width: 900px) {
  .practice-carousel__frame { aspect-ratio: 4 / 5; }
  .practice-carousel__picture img { object-position: center 18%; }
  .practice-carousel__frame--hospital .practice-carousel__picture img { object-position: center 24%; }
  .practice-carousel__frame--focus .practice-carousel__picture img { object-position: center 31%; }
  .practice-carousel__caption { min-height: 120px; }
}
@media (max-width: 600px) {
  .practice-carousel__caption { grid-template-columns: 1fr; gap: 14px; }
  .practice-carousel__controls { justify-content: space-between; }
  .practice-carousel__dots { margin-right: auto; }
  .practice-carousel__caption h2 { max-width: 30ch; }
}

@media (prefers-reduced-motion: reduce) {
  .practice-carousel__picture img,
  .practice-carousel__dots button,
  .nav-appointment,
  .home-hero__primary,
  .home-contact__cta,
  .button-primary,
  .button-light,
  .floating-whatsapp,
  .contact-page__submit { transition-duration: 150ms !important; }
}
html[data-reduced-motion="true"] .practice-carousel__picture img,
html[data-reduced-motion="true"] .nav-appointment,
html[data-reduced-motion="true"] .home-hero__primary,
html[data-reduced-motion="true"] .home-contact__cta,
html[data-reduced-motion="true"] .button-primary,
html[data-reduced-motion="true"] .button-light,
html[data-reduced-motion="true"] .floating-whatsapp,
html[data-reduced-motion="true"] .contact-page__submit { transition-duration: 150ms !important; }

/* Final responsive and reduced-motion overrides for the refreshed contact route. */
.floating-whatsapp {
  min-width: 60px;
  min-height: 60px;
  flex: none;
  gap: 0;
  padding: 0;
  border-radius: 50%;
}

.contact-map__frame iframe {
  width: 100%;
}

@media (max-width: 640px) {
  .floating-whatsapp { min-width: 54px; min-height: 54px; }
  .trust-metric:nth-child(3n + 1) { border-left: 1px solid rgba(234, 243, 239, .28); }
  .trust-metric:nth-child(odd) { border-left: 0; }
  .trust-metric:nth-last-child(2) { border-bottom: 1px solid rgba(234, 243, 239, .28); }
}

@media (prefers-reduced-motion: reduce) {
  .trust-metric,
  .floating-whatsapp,
  .contact-map__frame iframe {
    transition: opacity 150ms ease !important;
  }
  .trust-metric:hover,
  .floating-whatsapp:hover,
  .contact-map__frame:hover iframe {
    transform: none;
  }
}

html[data-reduced-motion="true"] .trust-metric,
html[data-reduced-motion="true"] .floating-whatsapp,
html[data-reduced-motion="true"] .contact-map__frame iframe {
  transition: opacity 150ms ease !important;
}

html[data-reduced-motion="true"] .trust-metric:hover,
html[data-reduced-motion="true"] .floating-whatsapp:hover,
html[data-reduced-motion="true"] .contact-map__frame:hover iframe {
  transform: none;
}

/* Full-bleed practice banner. The pale veil carries the page palette into the image
   and keeps the headline legible while leaving the team photograph visible. */
.home-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) auto;
  height: calc(100svh - var(--header-height));
  min-height: min(610px, calc(100svh - var(--header-height)));
  width: 100%;
  padding: 0;
  overflow: hidden;
  background: var(--bone);
}

.home-hero__photo-area {
  position: relative;
  z-index: 0;
  grid-row: 1;
  grid-column: 1;
  width: 100%;
  align-self: stretch;
  height: auto;
  min-width: 0;
  min-height: 0;
  margin: 0;
  pointer-events: none;
}

.practice-carousel {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: auto;
  background: var(--bone);
}

.practice-carousel__stage,
.practice-carousel__stage::after {
  position: absolute;
  inset: 0;
}

.practice-carousel__stage::after {
  z-index: 2;
  background:
    linear-gradient(90deg,
      rgba(234, 243, 239, .98) 0%,
      rgba(234, 243, 239, .96) 20%,
      rgba(234, 243, 239, .84) 38%,
      rgba(234, 243, 239, .38) 55%,
      rgba(234, 243, 239, 0) 72%),
    linear-gradient(0deg, rgba(7, 47, 50, .1), transparent 42%);
  content: '';
  pointer-events: none;
}

.practice-carousel__image {
  position: absolute;
  z-index: 1;
  inset: 0 0 0 auto;
  display: block;
  width: auto;
  max-width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: right center;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .06) 12%, rgba(0, 0, 0, .38) 30%, #000 50%);
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .06) 12%, rgba(0, 0, 0, .38) 30%, #000 50%);
  opacity: 0;
  transform: none;
  transition: opacity 850ms var(--ease-precise);
}

.practice-carousel__image.is-active {
  z-index: 1;
  opacity: 1;
  transform: scale(1);
}

.home-hero__copy {
  position: relative;
  z-index: 3;
  grid-column: 1;
  grid-row: 1;
  width: min(43vw, 580px);
  justify-self: start;
  align-self: center;
  margin: 0 0 0 max(var(--page-gutter), calc((100vw - var(--content-width)) / 2));
  padding: clamp(30px, 4.5vw, 68px) 0 clamp(34px, 5vw, 76px);
  text-align: left;
}

.home-hero__copy > .eyebrow { color: var(--signal-ink); }
.home-hero__title {
  max-width: 100%;
  margin: 14px 0 22px;
  color: var(--ink);
  font-size: clamp(52px, 3.7vw, 62px);
  line-height: 1.05;
  text-wrap: balance;
}
.home-hero__title em {
  color: var(--signal-ink);
  font-style: italic;
}
.home-hero__intro {
  max-width: 45ch;
  color: var(--ink);
  font-size: clamp(15px, 1.05vw, 17px);
  line-height: 1.55;
}
.home-hero__actions { justify-content: flex-start; gap: 14px 24px; }
.home-hero__primary {
  color: var(--paper);
  background: var(--clinical);
  box-shadow: 0 5px 18px rgba(7, 47, 50, .16);
}
.home-hero__primary:hover { color: var(--paper); background: var(--night); }
.home-hero__secondary {
  color: var(--ink);
  text-shadow: 0 1px 0 rgba(234, 243, 239, .85);
}

.practice-carousel__caption {
  position: absolute;
  z-index: 4;
  inset: 0;
  pointer-events: none;
}
.practice-carousel__controls {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 20px;
  pointer-events: none;
}
.practice-carousel__arrow {
  display: grid;
  place-items: center;
  width: 44px;
  min-width: 44px;
  height: 44px;
  min-height: 44px;
  padding: 0;
  color: var(--paper);
  border: 1px solid rgba(255, 255, 255, .38);
  border-radius: 2px;
  background: var(--clinical);
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  opacity: .96;
  pointer-events: auto;
  transition: background-color var(--duration-micro) ease, opacity var(--duration-micro) ease;
}
.practice-carousel__arrow:hover { background: var(--ink); opacity: 1; }

.home-hero__fact-strip {
  position: relative;
  z-index: 3;
  grid-column: 1;
  grid-row: 2;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
  margin: 0;
  padding: 14px max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter))) 17px;
  border-top: 1px solid rgba(18, 59, 59, .2);
  background: var(--bone);
}
.home-hero__fact { min-height: 66px; padding: 0 18px; border-left: 1px solid var(--line); }
.home-hero__fact:first-child { padding-left: 0; border-left: 0; }
.home-hero__fact strong { color: var(--ink); font-size: clamp(20px, 2vw, 27px); }
.home-hero__fact span { color: var(--ink-2); font-size: 11px; }

@media (max-width: 1150px) and (min-width: 901px) {
  .home-hero__copy { width: min(calc(100% - var(--page-gutter) - var(--page-gutter)), 650px); }
  .home-hero__title { font-size: clamp(52px, 6vw, 72px); }
}

@media (max-width: 1150px) {
  .home-hero { grid-template-rows: auto auto auto; height: auto; min-height: 0; overflow: hidden; }
  .practice-carousel__image { -webkit-mask-image: none; mask-image: none; }
  .home-hero__copy {
    grid-row: 1;
    width: calc(100% - var(--page-gutter) - var(--page-gutter));
    align-self: start;
    margin: 0 clamp(18px, 3vw, 36px);
    padding: clamp(32px, 4.5vw, 54px) 0 32px;
  }
  .home-hero__photo-area {
    position: relative;
    inset: auto;
    grid-row: 2;
    grid-column: 1;
    width: 100%;
    justify-self: stretch;
    height: auto;
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
  .practice-carousel__stage::after {
    background: linear-gradient(0deg, rgba(7, 47, 50, .24), transparent 34%);
  }
  .practice-carousel__controls { padding: 0 clamp(14px, 3vw, 28px); }
  .home-hero__fact-strip { grid-row: 3; }
  .home-hero__title { max-width: 13ch; font-size: clamp(52px, 6.8vw, 70px); }
  .home-hero__fact-strip { padding-top: 12px; padding-bottom: 14px; }
  .home-hero__fact { padding-right: 12px; padding-left: 12px; }
}

@media (max-width: 600px) {
  .home-hero { grid-template-rows: auto auto auto; }
  .home-hero__copy { padding-top: 38px; padding-bottom: 28px; }
  .home-hero__title { max-width: 12ch; margin-top: 10px; font-size: clamp(44px, 11vw, 60px); }
  .home-hero__intro { max-width: 38ch; font-size: 15px; }
  .home-hero__actions { align-items: flex-start; flex-direction: column; gap: 10px; }
  .practice-carousel__image--team { object-position: left 38%; }
  .practice-carousel__image--joint-pain { object-position: left 42%; }
  .practice-carousel__image--knee-examination { object-position: left 50%; }
  .practice-carousel__caption {
    inset: 0;
  }
  .home-hero__fact-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); padding-right: var(--page-gutter); padding-left: var(--page-gutter); }
  .home-hero__fact { min-height: 67px; padding: 7px 11px; border-bottom: 1px solid var(--line); }
  .home-hero__fact:nth-child(odd) { padding-left: 0; border-left: 0; }
  .home-hero__fact:nth-last-child(-n + 2) { border-bottom: 0; }
  .home-hero__fact strong { font-size: 20px; }
  .home-hero__fact span { font-size: 10px; line-height: 1.4; }
}

@media (prefers-reduced-motion: reduce) {
  .practice-carousel__image,
  .practice-carousel__arrow {
    animation: none !important;
    transition: opacity 150ms ease !important;
  }
}
html[data-reduced-motion="true"] .practice-carousel__image,
html[data-reduced-motion="true"] .practice-carousel__arrow {
  animation: none !important;
  transition: opacity 150ms ease !important;
}

/* Signature controls: a restrained folded corner, hard edge, lift, and press. */
button {
  transition: transform 180ms var(--ease-precise);
}
button:active:not(:disabled) {
  transform: translateY(1px);
}
:is(
  .home-contact__cta,
  .button-primary,
  .button-light,
  .contact-page__submit,
  .practice-carousel__arrow,
  .patient-stories__controls button,
  .footer-newsletter button,
  .mobile-action-bar a
):active {
  transform: perspective(700px) translateY(1px) rotateX(-1deg);
}

:is(
  .home-contact__cta,
  .button-primary,
  .button-light,
  .contact-page__submit,
  .practice-carousel__arrow,
  .patient-stories__controls button,
  .footer-newsletter button,
  .mobile-action-bar a
) {
  position: relative;
  isolation: isolate;
  border-radius: 2px 5px 2px 2px;
  box-shadow: 0 3px 0 rgba(7, 47, 50, .28), inset 0 1px 0 rgba(255, 255, 255, .17);
  transition: transform 180ms var(--ease-precise);
}

:is(
  .home-contact__cta,
  .button-primary,
  .button-light,
  .contact-page__submit,
  .practice-carousel__arrow,
  .patient-stories__controls button,
  .footer-newsletter button
)::after {
  position: absolute;
  top: 0;
  right: 0;
  width: 9px;
  height: 9px;
  background: var(--signal);
  clip-path: polygon(100% 0, 100% 100%, 0 0);
  content: '';
  pointer-events: none;
  transform: scale(.75);
  transform-origin: top right;
  transition: transform 180ms var(--ease-precise);
}

@media (hover: hover) {
  :is(
    .home-contact__cta,
    .button-primary,
    .button-light,
    .contact-page__submit,
    .practice-carousel__arrow,
    .patient-stories__controls button,
    .footer-newsletter button,
    .mobile-action-bar a
  ):hover {
    transform: perspective(700px) translateY(-3px) rotateX(2deg);
  }

  :is(
    .home-contact__cta,
    .button-primary,
    .button-light,
    .contact-page__submit,
    .practice-carousel__arrow,
    .patient-stories__controls button,
    .footer-newsletter button
  ):hover::after {
    transform: scale(1.35);
  }

  .triage__region-option:hover {
    background: rgba(31, 111, 120, .055);
    transform: translateY(-1px);
  }
}

.patient-stories__controls button,
.footer-newsletter button {
  box-shadow: 0 2px 0 rgba(234, 243, 239, .2);
}
.footer-newsletter button {
  border: 1px solid rgba(234, 243, 239, .38);
  background: rgba(234, 243, 239, .04);
}
.footer-newsletter button:hover { background: var(--clinical); }

.triage__region-option {
  box-shadow: inset 0 -2px 0 rgba(7, 47, 50, .12);
  transition: transform 180ms var(--ease-precise), background-color 180ms ease;
}
.triage__region-option:active { transform: translateY(1px); }

:is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit) > span[aria-hidden="true"] {
  display: inline-block;
  transition: transform 180ms var(--ease-precise);
}
:is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit):hover > span[aria-hidden="true"] {
  transform: translate(2px, -2px);
}

.triage__region-option[aria-pressed="true"] {
  background: rgba(31, 111, 120, .07);
  box-shadow: inset 3px 0 0 var(--signal), inset 0 -2px 0 rgba(7, 47, 50, .16);
}

@media (prefers-reduced-motion: reduce) {
  button:active:not(:disabled),
  :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a):active,
  .triage__region-option:hover,
  .triage__region-option:active,
  :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a):hover,
  :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button):hover::after,
  :is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit):hover > span[aria-hidden="true"] {
    transform: none !important;
  }
  button,
  .triage__region-option,
  :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a),
  :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button)::after,
  :is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit) > span[aria-hidden="true"] {
    transition: opacity 150ms ease !important;
  }
}
html[data-reduced-motion="true"] button:active:not(:disabled),
html[data-reduced-motion="true"] :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a):active,
html[data-reduced-motion="true"] .triage__region-option:hover,
html[data-reduced-motion="true"] .triage__region-option:active,
html[data-reduced-motion="true"] :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a):hover,
html[data-reduced-motion="true"] :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button):hover::after,
html[data-reduced-motion="true"] :is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit):hover > span[aria-hidden="true"] {
  transform: none !important;
}
html[data-reduced-motion="true"] button,
html[data-reduced-motion="true"] .triage__region-option,
html[data-reduced-motion="true"] :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button, .mobile-action-bar a),
html[data-reduced-motion="true"] :is(.nav-appointment, .home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit, .practice-carousel__arrow, .patient-stories__controls button, .footer-newsletter button)::after,
html[data-reduced-motion="true"] :is(.home-hero__primary, .home-contact__cta, .button-primary, .button-light, .contact-page__submit) > span[aria-hidden="true"] {
  transition: opacity 150ms ease !important;
}

/* Keep the transition from the hero facts to the specialist guide compact and clear. */
.home-hero__fact-strip {
  padding-top: clamp(8px, 1vw, 14px);
  padding-bottom: clamp(8px, 1vw, 14px);
  background: var(--bone);
}
.home-hero__fact {
  position: relative;
  min-height: 76px;
  padding-top: 4px;
  padding-bottom: 4px;
  transition: transform 180ms var(--ease-precise);
}
.home-hero__fact::after {
  position: absolute;
  top: -1px;
  left: 18px;
  width: 34px;
  height: 2px;
  background: var(--signal);
  content: '';
  opacity: 0;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 180ms var(--ease-precise), opacity 180ms ease;
}
.home-hero__fact:first-child::after { left: 0; }
.home-hero__fact strong {
  color: var(--signal-ink);
  font-size: clamp(26px, 2.2vw, 34px);
}
.home-hero__fact span {
  max-width: 25ch;
  font-size: 13px;
  line-height: 1.45;
}
@media (hover: hover) {
  .home-hero__fact:hover { transform: translateY(-2px); }
  .home-hero__fact:hover::after { opacity: 1; transform: scaleX(1); }
}
.triage { padding-top: clamp(28px, 3vw, 48px); }

@media (max-width: 600px) {
  .home-hero__fact { min-height: 67px; }
  .home-hero__fact strong { font-size: 23px; }
  .home-hero__fact span { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .home-hero__fact,
  .home-hero__fact::after { transition: opacity 150ms ease !important; }
  .home-hero__fact::after { transform: scaleX(1); }
  .home-hero__fact:hover { transform: none !important; }
}
html[data-reduced-motion="true"] .home-hero__fact,
html[data-reduced-motion="true"] .home-hero__fact::after {
  transition: opacity 150ms ease !important;
}
html[data-reduced-motion="true"] .home-hero__fact::after { transform: scaleX(1); }
html[data-reduced-motion="true"] .home-hero__fact:hover { transform: none !important; }

/* Replace the hero poster with a live, address-focused clinic map. */
.footer-location-map .clinic-map-dashboard {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: auto;
  background: #DCE9E6;
}
.clinic-map-dashboard__map {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  filter: saturate(.78) contrast(1.02);
}
.clinic-map-dashboard__veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg,
    var(--bone) 0%,
    rgba(234, 243, 239, .98) 19%,
    rgba(234, 243, 239, .86) 37%,
    rgba(234, 243, 239, .38) 56%,
    rgba(234, 243, 239, 0) 74%),
    linear-gradient(0deg, rgba(16, 42, 67, .1), transparent 46%);
  pointer-events: none;
}
.clinic-map-dashboard__panel {
  position: absolute;
  z-index: 2;
  right: max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter)));
  bottom: clamp(24px, 4vw, 58px);
  width: min(370px, calc(100% - 2 * var(--page-gutter)));
  padding: 20px 22px 18px;
  color: var(--ink);
  background: var(--bone);
  border-top: 2px solid var(--signal);
  box-shadow: 0 8px 26px rgba(16, 42, 67, .12);
}
.clinic-map-dashboard__label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 10px;
  color: var(--signal-ink);
  font: 600 10px/1.4 var(--font-label);
  letter-spacing: .08em;
}
.clinic-map-dashboard__label > span {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  background: var(--signal);
  border-radius: 50%;
}
.clinic-map-dashboard__panel h2 {
  max-width: 24ch;
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -.035em;
  line-height: 1.2;
}
.clinic-map-dashboard__panel address {
  margin: 0;
  color: var(--ink-2);
  font-size: 14px;
  font-style: normal;
  line-height: 1.5;
}
.clinic-map-dashboard__hours {
  display: grid;
  gap: 4px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.clinic-map-dashboard__hours span {
  color: var(--ink-2);
  font: 600 9px/1.4 var(--font-label);
  letter-spacing: .08em;
}
.clinic-map-dashboard__hours strong {
  font-size: 13px;
  font-weight: 500;
}
.clinic-map-dashboard__panel > a,
.clinic-map-dashboard__expand {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  color: var(--signal-ink);
  font-size: 13px;
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
.clinic-map-dashboard__panel > a { margin-top: 7px; }
.clinic-map-dashboard__expand {
  position: absolute;
  z-index: 2;
  top: 20px;
  right: max(var(--page-gutter), calc((100vw - var(--content-width)) / 2 + var(--page-gutter)));
  min-height: 40px;
  padding: 0 12px;
  color: var(--ink);
  background: var(--bone);
  border: 1px solid var(--line);
  border-radius: 2px;
  font-size: 11px;
  text-decoration: none;
}
.clinic-map-dashboard__panel > a:hover,
.clinic-map-dashboard__expand:hover { color: var(--clinical); }

@media (max-width: 1150px) {
  .clinic-map-dashboard__veil {
    background: linear-gradient(0deg, rgba(16, 42, 67, .1), transparent 48%);
  }
  .clinic-map-dashboard__panel {
    right: clamp(16px, 3vw, 30px);
    bottom: clamp(16px, 3vw, 30px);
    width: min(370px, calc(100% - 32px));
  }
  .clinic-map-dashboard__expand { top: 14px; right: 14px; }
}
@media (max-width: 600px) {
  .clinic-map-dashboard__map { inset: 0; }
  .clinic-map-dashboard__panel {
    right: 12px;
    bottom: 12px;
    width: min(330px, calc(100% - 24px));
    padding: 15px 16px 12px;
  }
  .clinic-map-dashboard__panel h2 { font-size: 17px; }
  .clinic-map-dashboard__panel address { font-size: 13px; }
  .clinic-map-dashboard__hours { margin-top: 9px; padding-top: 9px; }
  .clinic-map-dashboard__hours strong { font-size: 12px; }
  .clinic-map-dashboard__panel > a { min-height: 40px; }
  .clinic-map-dashboard__expand { display: none; }
}

.footer-location-map {
  position: relative;
  min-height: clamp(300px, 38vw, 500px);
  width: calc(100% + var(--page-gutter) + var(--page-gutter));
  margin: 12px calc(0px - var(--page-gutter));
  overflow: hidden;
  border-top: 1px solid rgba(168, 218, 221, .45);
  border-bottom: 1px solid rgba(168, 218, 221, .45);
  background: #DCE9E6;
}
.site-footer .footer-top { padding-bottom: 24px; }
.footer-location-map .clinic-map-dashboard__map { filter: saturate(.68) contrast(1.03); }
.footer-location-map .clinic-map-dashboard__veil {
  background:
    linear-gradient(90deg, rgba(11, 30, 45, .08), transparent 16%, transparent 86%, rgba(11, 30, 45, .08)),
    linear-gradient(0deg, rgba(11, 30, 45, .15), transparent 42%);
}
.footer-location-map .clinic-map-dashboard__panel {
  right: clamp(16px, 3vw, 30px);
  bottom: clamp(16px, 3vw, 30px);
  border: 1px solid var(--line);
  border-top: 2px solid var(--signal);
}
.footer-location-map .clinic-map-dashboard__expand {
  top: clamp(14px, 2vw, 22px);
  right: clamp(14px, 2vw, 22px);
}
@media (max-width: 600px) {
  .site-footer .footer-top { padding-bottom: 20px; }
  .footer-location-map { min-height: clamp(360px, 72svh, 520px); margin-top: 10px; }
}

/* Individual specialist profiles use their own supplied portraits. */
.home-specialists { padding-bottom: 0; }
.home-services { padding-top: clamp(32px, 4vw, 56px); }
.home-doctor,
.home-doctor:nth-child(even) {
  grid-template-columns: 56px minmax(260px, .78fr) minmax(0, 1.22fr);
  gap: clamp(22px, 4vw, 64px);
  align-items: stretch;
}
.home-doctor:nth-child(even) { grid-template-columns: 56px minmax(0, 1.22fr) minmax(260px, .78fr); }
.home-doctor__content,
.team-feature__copy {
  display: flex;
  flex-direction: column;
}
.home-doctor__footer,
.team-feature__copy > .text-link { margin-top: auto; }
.home-doctor__portrait,
.team-feature__portrait,
.specialist-profile-layout__photo {
  min-width: 0;
  min-height: 0;
  aspect-ratio: 4 / 5;
  margin: 0;
  overflow: hidden;
  background: var(--paper);
  border: 1px solid var(--line);
}
.home-doctor__portrait img,
.team-feature__portrait img,
.specialist-profile-layout__photo img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: none;
}
.home-doctor:nth-child(even) .home-doctor__portrait { grid-column: 3; order: 0; }
.home-doctor:nth-child(even) .home-doctor__content { grid-column: 2; grid-row: 1; }
.team-feature,
.team-feature:nth-of-type(odd) {
  grid-template-columns: 56px minmax(260px, .78fr) minmax(0, 1.22fr);
  gap: clamp(22px, 4vw, 64px);
  align-items: stretch;
}
.team-feature--2 { grid-template-columns: 56px minmax(0, 1.22fr) minmax(260px, .78fr); }
.team-feature:not(.team-feature--2) .team-feature__portrait { grid-column: 2; grid-row: 1; order: 0; }
.team-feature:not(.team-feature--2) .team-feature__copy { grid-column: 3; grid-row: 1; }
.team-feature--2 .team-feature__portrait { grid-column: 3; grid-row: 1; order: 0; }
.team-feature--2 .team-feature__copy { grid-column: 2; grid-row: 1; }
.specialist-profile-layout__photo { width: 100%; margin-bottom: 20px; }
.specialist-profile-layout__photo img { position: static; height: auto; aspect-ratio: 4 / 5; }

@media (max-width: 900px) {
  .home-doctor,
  .home-doctor:nth-child(even),
  .team-feature,
  .team-feature:nth-of-type(odd) {
    grid-template-columns: 48px minmax(180px, .78fr) minmax(0, 1.22fr);
    gap: clamp(16px, 3vw, 28px);
    align-items: stretch;
  }
  .home-doctor:nth-child(even),
  .team-feature--2 { grid-template-columns: 48px minmax(0, 1.22fr) minmax(180px, .78fr); }
}
@media (max-width: 600px) {
  .home-doctor,
  .home-doctor:nth-child(even),
  .team-feature,
  .team-feature:nth-of-type(odd) {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .home-doctor__index,
  .team-feature__index { max-width: 100%; }
  .home-doctor__portrait,
  .home-doctor:nth-child(even) .home-doctor__portrait,
  .home-doctor__content,
  .home-doctor:nth-child(even) .home-doctor__content,
  .team-feature__portrait,
  .team-feature__copy,
  .team-feature--2 .team-feature__portrait,
  .team-feature--2 .team-feature__copy,
  .team-feature:not(.team-feature--2) .team-feature__portrait,
  .team-feature:not(.team-feature--2) .team-feature__copy {
    grid-column: 1;
    grid-row: auto;
    order: 0;
  }
  .home-doctor__portrait,
  .team-feature__portrait { width: min(100%, 440px); }
  .specialist-profile-layout__photo { width: min(100%, 440px); }
}

/* Shared layout primitives, readable type, and responsive section rhythm. */
.container {
  width: 100%;
  max-width: var(--content-width);
  min-width: 0;
  margin-inline: auto;
  padding-inline: var(--page-gutter);
}
.section-shell { min-width: 0; }
.section-shell--standard { padding-block: var(--section-space); }
.section-shell--compact { padding-block: clamp(40px, 6vw, 80px); }
.section-shell--none { padding-block: 0; }
body { font-size: var(--type-body); line-height: 1.6; }
:where(p, li, dd, address) { overflow-wrap: anywhere; }
:where(button, a, input, select, textarea):focus-visible {
  outline: 2px solid var(--clinical);
  outline-offset: 3px;
}

/* Keep the utility row and primary navigation on the same page grid. */
.header-inner.container { height: 100%; padding-block: 0; }
.utility-bar { padding-inline: 0; font-size: 12px; }
.utility-bar__inner { height: 100%; display: flex; align-items: center; justify-content: flex-end; gap: 24px; font-size: inherit; }
.utility-bar a { min-height: 32px; font-size: inherit; }
.primary-nav { gap: clamp(16px, 2vw, 30px); }
.nav-link { min-height: 44px; display: inline-flex; align-items: center; font-size: 15px; text-decoration: none; }
.nav-link.is-active { color: var(--signal-ink); font-weight: 700; }
.site-header.is-inverted .nav-link.is-active,
.site-header.menu-open .nav-link.is-active { color: var(--signal-on-dark); }
.menu-toggle { min-width: 44px; min-height: 44px; }

/* The hero stays full bleed while its copy follows the shared container. */
.home-hero.section-shell--none { display: block; height: calc(100svh - var(--header-height)); min-height: 620px; padding: 0; }
.home-hero__photo-area { position: absolute; z-index: 0; inset: 0; width: 100%; height: 100%; min-height: 0; margin: 0; }
.home-hero__container { position: relative; z-index: 3; display: flex; height: 100%; align-items: center; pointer-events: none; }
.home-hero__copy { width: min(100%, 600px); max-width: 600px; margin: 0; padding: 0; pointer-events: auto; }
.home-hero__title { max-width: 12ch; font-size: var(--type-h1); line-height: 1.02; }
.home-hero__intro { max-width: 48ch; font-size: var(--type-body); line-height: 1.6; }
.practice-carousel { width: 100%; height: 100%; }
.practice-carousel__caption { pointer-events: none; }
.practice-carousel__controls { inset: auto 0 0; display: flex; align-items: center; justify-content: space-between; padding: 0 var(--page-gutter) 18px; pointer-events: none; }
.practice-carousel__dots { margin: 0 auto; }
.practice-carousel__dots button,
.practice-carousel__arrow { min-width: 44px; min-height: 44px; }
.practice-carousel__arrow { opacity: 1; }

/* Section introductions use one consistent two-column pattern. */
.home-section-heading,
.contact-page__heading,
.visit-us__heading {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, .75fr);
  align-items: end;
  column-gap: clamp(28px, 6vw, 88px);
  row-gap: 10px;
}
.home-section-heading > .eyebrow,
.contact-page__heading > .eyebrow,
.visit-us__heading > .eyebrow { grid-column: 1 / -1; margin: 0; }
.home-section-heading h2,
.contact-page__heading h1,
.visit-us__heading h2 {
  grid-column: 1;
  max-width: 20ch;
  margin: 8px 0 0;
  font-size: var(--type-h2);
  line-height: 1.08;
  text-wrap: balance;
}
.home-section-heading > p:last-child,
.contact-page__heading > p:last-child,
.visit-us__heading > p:last-child {
  grid-column: 2;
  grid-row: 2;
  max-width: 48ch;
  margin: 0 0 3px;
  font-size: var(--type-body);
  line-height: 1.6;
}
.eyebrow { font-size: var(--type-eyebrow); line-height: 1.45; }
.home-section-heading h2 { font-size: var(--type-h2); }

.why-section.section-shell--standard { padding-block: var(--section-space); }
.why-section > .container { display: grid; grid-template-columns: minmax(180px, .7fr) minmax(0, 1.3fr); column-gap: clamp(24px, 5vw, 72px); align-items: start; }
.why-section > .container > .eyebrow { grid-column: 1; margin: 0; color: var(--signal-ink); }
.why-section > .container > h2 { grid-column: 2; max-width: 20ch; margin: 0; font-size: var(--type-h2); line-height: 1.12; text-wrap: balance; }
.why-section > .container > .why-section__body { grid-column: 2; max-width: 65ch; margin: 18px 0; font-size: var(--type-body); line-height: 1.6; }
.why-section > .container > a { grid-column: 2; min-height: 44px; display: inline-flex; align-items: center; justify-self: start; color: var(--signal-ink); }

/* One calm, equal-height row of doctor cards; the whole card is a link. */
.home-specialists.section-shell--standard { padding-top: clamp(72px, 8vw, 112px); padding-bottom: 0; }
.home-specialists > .container { width: 100%; max-width: var(--content-width); }
.home-specialists .home-section-heading { margin-bottom: clamp(28px, 4vw, 48px); }
.home-specialists__list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: clamp(16px, 2.2vw, 28px); border: 0; }
.home-doctor,
.home-doctor:nth-child(even) {
  min-width: 0;
  min-height: 0;
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto minmax(0, 1fr);
  gap: 0;
  padding: 0;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius-control);
  text-decoration: none;
  overflow: hidden;
  align-items: stretch;
  transition: transform var(--duration-ui) var(--ease-precise);
}
.home-doctor:hover { border-color: var(--signal-ink); transform: translateY(-3px); }
.home-doctor:focus-visible { outline: 2px solid var(--clinical); outline-offset: 4px; }
.home-doctor__index { padding: 12px 18px 10px; border: 0; color: var(--signal-ink); font: 12px/1.4 var(--font-label); }
.home-doctor__portrait,
.home-doctor:nth-child(even) .home-doctor__portrait {
  position: relative;
  width: 100%;
  min-height: 0;
  aspect-ratio: 4 / 5;
  margin: 0;
  order: 0;
  grid-column: 1;
  grid-row: 2;
  overflow: hidden;
  background: #DCE9E6;
  border: 0;
  border-radius: 0;
}
.home-doctor__portrait img { object-fit: cover; object-position: center 28%; filter: saturate(.9) contrast(1.02); }
.home-doctor__content,
.home-doctor:nth-child(even) .home-doctor__content {
  min-width: 0;
  max-width: none;
  display: flex;
  grid-column: 1;
  grid-row: 3;
  flex-direction: column;
  padding: clamp(18px, 2vw, 26px);
}
.home-doctor__content > .eyebrow { margin: 0 0 8px; color: var(--signal-ink); font-size: 14px; }
.home-doctor__name { display: block; margin: 0 0 10px; font: 600 var(--type-h3)/1.15 var(--font-display); letter-spacing: -.035em; }
.home-doctor__role,
.home-doctor__focus { display: block; max-width: 60ch; color: var(--ink-2); font-size: 16px; line-height: 1.55; }
.home-doctor__focus { margin: 12px 0; }
.home-doctor .credential-list { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-top: 4px; font-size: 14px; }
.home-doctor .credential-list > span { padding: 5px 8px; color: var(--ink); background: var(--bone); border: 1px solid var(--line); border-radius: 2px; }
.home-doctor__footer { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; margin-top: auto; padding-top: 18px; border-top: 1px solid var(--line); font: 14px/1.45 var(--font-label); }
.home-doctor__profile-link { color: var(--signal-ink); font-family: var(--font-body); text-decoration: underline; text-underline-offset: 4px; }
.home-doctor__profile-link > span { display: inline-block; margin-left: 4px; }

/* The finder keeps the concern list clear and gives its result a visible card. */
.triage.section-shell--standard { width: 100%; max-width: none; margin: 0; padding: var(--section-space) 0; }
.triage__container { display: block; }
.triage__heading { margin-bottom: clamp(28px, 4vw, 42px); }
.triage__layout--text { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(24px, 5vw, 72px); align-items: stretch; }
.triage__layout--text .triage__region-list { display: flex; flex-direction: column; gap: 0; }
.triage__layout--text .triage__region-option {
  width: 100%;
  min-height: 56px;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 28px;
  align-items: center;
  gap: 12px;
  padding: 8px 12px 8px 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  color: var(--ink);
  background: transparent;
  text-align: left;
  font-size: 16px;
}
.triage__layout--text .triage__region-option:first-child { border-top: 1px solid var(--line); }
.triage__region-option > span:first-child { color: var(--signal-ink); font-size: 14px; }
.triage__region-option > span:last-child { justify-self: end; font-size: 18px; transition: transform var(--duration-ui) var(--ease-precise); }
.triage__region-option:hover,
.triage__region-option:focus-visible,
.triage__region-option.is-selected { color: var(--signal-ink); background: #E2EEEA; }
.triage__region-option:hover > span:last-child,
.triage__region-option.is-selected > span:last-child { transform: translateX(4px); }
.triage__panel { min-height: 0; padding: clamp(24px, 4vw, 42px); color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--signal-ink); border-radius: var(--radius-control); box-shadow: 0 10px 28px rgba(16, 42, 67, .08); }
.triage__panel-index { margin: 0 0 18px; color: var(--signal-ink); font-size: 12px; letter-spacing: .07em; }
.triage__panel h3 { max-width: 24ch; font-size: var(--type-h3); line-height: 1.2; }
.triage__panel > p { max-width: 60ch; font-size: 16px; }
.triage__doctors { margin-top: 22px; border-top: 1px solid var(--line); }
.triage__doctor { min-width: 0; display: grid; grid-template-columns: 64px minmax(0, 1fr); align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
.triage__doctor-portrait { position: relative; width: 64px; aspect-ratio: 4 / 5; margin: 0; overflow: hidden; background: var(--bone); border: 1px solid var(--line); }
.triage__doctor-portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 28%; }
.triage__doctor-copy { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.triage__doctor-copy small { color: var(--ink-2); font-size: 14px; }
.triage__doctor > a { grid-column: 2; justify-self: start; min-height: 44px; display: inline-flex; align-items: center; color: var(--signal-ink); font-size: 14px; }

/* Compact bridge, single metric strip, linked service rows and variable FAQ. */
.home-bridge.section-shell--compact { display: block; min-height: 0; padding-block: clamp(40px, 6vw, 80px); padding-inline: 0; }
.home-bridge__container { display: grid; grid-template-columns: minmax(150px, .6fr) minmax(0, 1.5fr) minmax(150px, .55fr); align-items: center; gap: clamp(18px, 4vw, 54px); }
.home-bridge__container > .eyebrow { margin: 0; color: var(--signal-on-dark); }
.home-bridge__container > p:nth-child(2) { max-width: 65ch; margin: 0; font-size: var(--type-body); }
.home-bridge__container > a { min-height: 44px; display: inline-flex; align-items: center; justify-content: flex-end; color: var(--signal-on-dark); }
.trust-metrics.section-shell--compact { padding-block: clamp(40px, 6vw, 72px); }
.trust-metrics > .container { width: 100%; }
.trust-metrics__inner { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.trust-metric { min-height: 125px; }
.trust-metric:hover { transform: none; }
.trust-metric strong { color: var(--bone); }
.trust-metric span { max-width: 24ch; color: var(--bone); font-size: 14px; }
.trust-metrics__note { font-size: 14px; }
.home-services.section-shell--standard { padding-top: clamp(40px, 5vw, 72px); padding-bottom: var(--section-space); background: var(--paper); }
.home-services > .container { width: 100%; }
.home-services .home-section-heading { margin-bottom: 34px; }
.home-services__list { border-top: 1px solid var(--line); }
.home-services__item {
  min-width: 0;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 32px;
  align-items: center;
  gap: 18px;
  padding: 22px 10px 22px 0;
  color: var(--ink);
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  transition: transform var(--duration-ui) var(--ease-precise);
}
.home-services__item:hover,
.home-services__item:focus-visible { background: #EAF3EF; }
.home-services__number { color: var(--signal-ink); font-size: 14px; }
.home-services__item-copy { min-width: 0; display: flex; flex-direction: column; gap: 7px; }
.home-services__item-copy > strong { font: 600 var(--type-h3)/1.2 var(--font-display); }
.home-services__lead { color: var(--ink-2); font-size: 14px; }
.home-services__chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 2px; }
.home-services__chip { padding: 4px 8px; color: var(--ink-2); border: 1px solid var(--line); border-radius: 2px; font-size: 14px; }
.home-services__item-arrow { justify-self: end; color: var(--signal-ink); font-size: 20px; transition: transform var(--duration-ui) var(--ease-precise); }
.home-services__item:hover .home-services__item-arrow,
.home-services__item:focus-visible .home-services__item-arrow { transform: translateX(4px); }
.journey-section.section-shell--standard { min-height: 0; padding-block: var(--section-space); }
.journey-section > .container { width: 100%; }
.journey-section .home-section-heading { margin-bottom: 42px; }
.journey-steps { width: 100%; }
.faq-section.section-shell--standard { padding-block: var(--section-space); }
.faq-section > .container { width: 100%; }
.faq-section .home-section-heading { margin-bottom: 34px; }
.faq-item h3 button { min-height: 64px; grid-template-columns: 44px minmax(0, 1fr) 34px; font-size: clamp(18px, 1.4vw, 20px); line-height: 1.4; }
.faq-item__number { color: var(--signal-ink); font: 14px/1.3 var(--font-label); }
.faq-item__toggle { position: relative; width: 28px; height: 28px; display: block; justify-self: end; color: var(--signal-ink); }
.faq-item__toggle i { position: absolute; top: 13px; left: 5px; width: 18px; height: 2px; background: currentColor; transition: transform var(--duration-ui) var(--ease-precise), opacity var(--duration-ui) ease; }
.faq-item__toggle i + i { transform: rotate(90deg); }
.faq-item.is-open .faq-item__toggle i + i { transform: rotate(90deg) scaleX(0); opacity: 0; }
.faq-item__answer-frame { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--duration-ui) var(--ease-precise); }
.faq-item.is-open .faq-item__answer-frame { grid-template-rows: 1fr; }
.faq-item__answer { min-height: 0; max-width: 72ch; overflow: hidden; padding: 0 48px 0 55px; clip-path: none; }
.faq-item.is-open .faq-item__answer { padding-bottom: 18px; }
.faq-item__answer p { margin: 0; color: var(--ink-2); font-size: 16px; line-height: 1.6; }
.home-closing.section-shell--standard { padding-block: var(--section-space); }
.home-closing > .container { width: 100%; }
.home-closing__inner { max-width: var(--content-width); }
.home-closing h2 { max-width: 16ch; font-size: clamp(2.5rem, 5vw, 4.25rem); }
.home-closing__copy > p:last-child { font-size: var(--type-body); }

/* One Visit Us section owns the map and its single location card. */
.visit-us.section-shell--standard { padding-block: var(--section-space); background: var(--bone); }
.visit-us > .container { width: 100%; }
.visit-us__heading { margin-bottom: clamp(26px, 4vw, 42px); }
.visit-us__layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(300px, .8fr); align-items: stretch; gap: clamp(20px, 3vw, 40px); }
.clinic-map-dashboard { position: relative; inset: auto; min-width: 0; min-height: 480px; overflow: hidden; background: #DCE9E6; border: 1px solid var(--line); border-radius: var(--radius-control); }
.clinic-map-dashboard__map { position: absolute; inset: 0; display: block; width: 100%; height: 100%; min-height: 0; border: 0; }
.visit-us__details { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: clamp(24px, 3vw, 36px); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--signal-ink); border-radius: var(--radius-control); }
.visit-us__details .eyebrow { margin: 0; color: var(--signal-ink); }
.visit-us__details h3 { max-width: 22ch; margin: 0; font: 600 var(--type-h3)/1.2 var(--font-display); }
.visit-us__details address { color: var(--ink-2); font-size: 16px; font-style: normal; }
.visit-us__hours { width: 100%; margin: 4px 0; padding-block: 14px; border-block: 1px solid var(--line); }
.visit-us__hours dt { margin-bottom: 5px; color: var(--ink-2); font: 600 12px var(--font-label); text-transform: uppercase; }
.visit-us__hours dd { margin: 0; font-size: 16px; }
.visit-us__details > a { min-height: 44px; display: inline-flex; align-items: center; color: var(--ink); text-decoration-thickness: 1px; }
.visit-us__details > .visit-us__directions { margin-top: auto; color: var(--signal-ink); font-weight: 600; }

/* Contact and footer columns share the same content edges. */
.contact-page.section-shell--standard { width: 100%; max-width: none; margin: 0; padding: var(--section-space) 0; }
.contact-page > .container { width: 100%; }
.contact-page__heading { margin-bottom: clamp(32px, 5vw, 64px); }
.contact-page__heading h1 { font-size: var(--type-h1); }
.contact-page__heading > p:last-child { color: var(--ink-2); }
.contact-page__layout { grid-template-columns: minmax(0, 1.25fr) minmax(280px, .75fr); gap: clamp(24px, 5vw, 64px); }
.contact-page__privacy-note { margin: 0 0 14px; color: var(--ink-2); font-size: 14px; }
.contact-page__privacy-note a { color: var(--signal-ink); }
.contact-page__details-label { font-size: 14px; }
.contact-page__hours-row { font-size: 14px; }
.medical-disclaimer { min-height: 64px; padding: 0; font-size: 14px; }
.medical-disclaimer__inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-block: 14px; }
.medical-disclaimer__inner p { max-width: 75ch; font-size: 14px; }
.medical-disclaimer__inner a { min-height: 44px; display: inline-flex; align-items: center; font-size: 14px; white-space: nowrap; }
.site-footer { padding: clamp(42px, 6vw, 72px) 0 20px; }
.footer-top.container { display: grid; grid-template-columns: 1.15fr repeat(3, minmax(0, .9fr)) 1.2fr; gap: clamp(18px, 2.4vw, 34px); padding-bottom: 34px; }
.footer-column { min-width: 0; gap: 10px; font-size: 14px; line-height: 1.5; }
.footer-column address { font-size: 14px; }
.footer-label { font-size: 12px; }
.footer-utility.container { display: grid; grid-template-columns: minmax(180px, .7fr) minmax(0, 1.3fr); gap: clamp(24px, 5vw, 72px); padding-block: 24px 30px; border-top: 1px solid rgba(234,243,239,.22); }
.footer-motion { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-content: start; align-items: center; gap: 6px 16px; }
.footer-motion .footer-label { grid-column: 1 / -1; margin: 0; }
.motion-toggle { width: max-content; min-width: 44px; min-height: 44px; font-size: 14px; }
.motion-preference-state { font-size: 14px; }
.system-motion-button { min-height: 44px; grid-column: 1 / -1; font-size: 14px; }
.footer-newsletter { min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr) 52px; gap: 8px 12px; }
.footer-newsletter > label:first-child { grid-column: 1 / -1; color: var(--bone); font-size: 14px; }
.footer-newsletter > div { grid-column: 1 / -1; display: flex; align-items: center; border-bottom: 1px solid rgba(234,243,239,.5); }
.footer-newsletter input[type="email"] { min-width: 0; width: 100%; min-height: 44px; padding-inline: 10px; color: var(--bone); background: transparent; border: 1px solid rgba(234,243,239,.45); font: inherit; font-size: 16px; }
.footer-newsletter input::placeholder { color: rgba(234,243,239,.72); }
.footer-newsletter button { width: 48px; min-width: 48px; min-height: 44px; color: var(--bone); background: var(--clinical); border: 0; cursor: pointer; font-size: 18px; }
.footer-newsletter__consent { grid-column: 1 / -1; display: flex; align-items: flex-start; gap: 10px; color: rgba(234,243,239,.82); font-size: 14px; }
.footer-newsletter__consent input { width: 18px; height: 18px; flex: 0 0 18px; margin-top: 2px; accent-color: var(--clinical); }
.footer-newsletter small,
.footer-newsletter [role="status"] { grid-column: 1 / -1; color: rgba(234,243,239,.82); font-size: 14px; }
.footer-bottom.container { min-height: 52px; padding-top: 16px; border-top: 1px solid rgba(234,243,239,.22); font-size: 14px; }

/* Keep fixed actions away from page content, safe areas, and the map/footer. */
.floating-whatsapp { right: max(16px, var(--page-gutter)); bottom: calc(24px + env(safe-area-inset-bottom)); transition: opacity 150ms ease, transform 150ms ease, background-color 150ms ease; }
.floating-whatsapp.is-hidden { opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(8px); }

@media (max-width: 1024px) {
  .footer-top.container { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-brand { grid-column: 1 / -1; }
  .home-specialists__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .visit-us__layout { grid-template-columns: minmax(0, 1.2fr) minmax(260px, .8fr); }
}
@media (max-width: 900px) {
  .home-bridge__container { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); }
}
@media (max-width: 760px) {
  .home-section-heading,
  .contact-page__heading,
  .visit-us__heading { grid-template-columns: minmax(0, 1fr); }
  .home-section-heading h2,
  .contact-page__heading h1,
  .visit-us__heading h2,
  .home-section-heading > p:last-child,
  .contact-page__heading > p:last-child,
  .visit-us__heading > p:last-child { grid-column: 1; grid-row: auto; }
  .home-bridge__container { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .home-bridge__container > a { grid-column: auto; justify-content: flex-start; }
  .why-section > .container { grid-template-columns: minmax(0, 1fr); row-gap: 14px; }
  .why-section > .container > .eyebrow,
  .why-section > .container > h2,
  .why-section > .container > .why-section__body,
  .why-section > .container > a { grid-column: 1; }
  .triage__layout--text { grid-template-columns: minmax(0, 1fr); }
  .visit-us__layout { grid-template-columns: minmax(0, 1fr); }
  .clinic-map-dashboard,
  .clinic-map-dashboard__map { min-height: clamp(320px, 70vw, 440px); }
  .footer-utility.container { grid-template-columns: minmax(0, 1fr); }
  .contact-page__layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 600px) {
  .home-hero.section-shell--none { height: auto; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
  .home-hero__container { order: 0; width: 100%; height: auto; align-items: flex-start; padding-block: clamp(38px, 10vw, 58px); }
  .home-hero__copy { width: 100%; }
  .home-hero__title { font-size: clamp(2.5rem, 11vw, 3.5rem); }
  .home-hero__photo-area { position: relative; inset: auto; order: 1; width: 100%; height: auto; min-height: 0; aspect-ratio: 16 / 9; }
  .practice-carousel__controls { padding: 0 10px 8px; }
  .practice-carousel__dots { gap: 2px; }
  .practice-carousel__arrow { min-width: 44px; min-height: 44px; }
  .home-specialists__list { grid-template-columns: minmax(0, 1fr); }
  .home-doctor__portrait { aspect-ratio: 4 / 5; }
  .trust-metrics__inner { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .trust-metric { min-height: 110px; padding: 16px 12px; }
  .trust-metric:nth-child(odd) { border-left: 0; }
  .trust-metric:nth-child(3n + 1) { border-left: 0; }
  .home-services__item { grid-template-columns: 34px minmax(0, 1fr) 24px; gap: 12px; padding-block: 18px; }
  .home-services__item-copy > strong { font-size: 21px; }
  .home-services__chip { font-size: 14px; }
  .journey-steps { grid-template-columns: minmax(0, 1fr); }
  .journey-steps__item { min-height: 110px; flex-direction: row; gap: 18px; }
  .faq-item h3 button { grid-template-columns: 36px minmax(0, 1fr) 30px; gap: 8px; font-size: 18px; }
  .faq-item__answer { padding-inline: 44px 30px; }
  .footer-top.container { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 18px; }
  .footer-brand { grid-column: 1 / -1; }
  .footer-visit { grid-column: 1 / -1; }
  .footer-bottom.container { align-items: flex-start; flex-direction: column; gap: 8px; }
  .medical-disclaimer__inner { align-items: flex-start; flex-direction: column; gap: 4px; }
  .floating-whatsapp { right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); width: 54px; height: 54px; min-width: 54px; min-height: 54px; }
}
@media (prefers-reduced-motion: reduce) {
  .home-doctor,
  .triage__region-option > span:last-child,
  .home-services__item,
  .home-services__item-arrow,
  .faq-item__answer-frame,
  .faq-item__toggle i,
  .floating-whatsapp { transition: opacity 150ms ease !important; }
  .home-doctor:hover,
  .home-services__item:hover { transform: none; }
}
html[data-reduced-motion="true"] .home-doctor,
html[data-reduced-motion="true"] .triage__region-option > span:last-child,
html[data-reduced-motion="true"] .home-services__item,
html[data-reduced-motion="true"] .home-services__item-arrow,
html[data-reduced-motion="true"] .faq-item__answer-frame,
html[data-reduced-motion="true"] .faq-item__toggle i,
html[data-reduced-motion="true"] .floating-whatsapp { transition: opacity 150ms ease !important; }
html[data-reduced-motion="true"] .home-doctor:hover,
html[data-reduced-motion="true"] .home-services__item:hover { transform: none; }

/* Ortho3Trio responsive home redesign. Shared edges and one compact rhythm. */
.container {
  width: min(calc(100% - 2 * var(--page-gutter)), var(--content-width));
  max-width: none;
  min-width: 0;
  padding-inline: 0;
}
.section-shell--standard { padding-block: var(--section-space); }
.section-shell--compact { padding-block: clamp(28px, 4vw, 56px); }
body { font-size: var(--type-body); line-height: 1.6; }

/* Hero: copy and image share the same twelve-column container. */
.home-hero.section-shell--none {
  position: relative;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  overflow: hidden;
  background: var(--bone);
}
.home-hero__container {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  gap: clamp(24px, 3.4vw, 52px);
  min-height: clamp(620px, calc(100svh - var(--header-height)), 820px);
  padding-block: clamp(48px, 5vw, 76px);
  pointer-events: auto;
}
.home-hero__copy {
  grid-column: 1 / span 5;
  width: auto;
  max-width: 100%;
  min-width: 0;
  padding: 0;
}
.home-hero__copy > .eyebrow { margin: 0 0 18px; color: var(--signal-ink); }
.home-hero__title {
  max-width: none;
  margin: 0;
  font-size: clamp(38px, 4vw, 60px);
  font-weight: 600;
  letter-spacing: -.055em;
  line-height: 1.02;
  text-wrap: balance;
}
.home-hero__title > span { display: block; }
.home-hero__title > span:nth-child(2) { white-space: nowrap; }
.home-hero__title em {
  color: var(--signal-ink);
  font-style: italic;
  font-weight: 600;
  white-space: nowrap;
}
.home-hero__intro { max-width: 48ch; margin: 22px 0 0; color: var(--ink-2); font-size: var(--type-body); line-height: 1.6; }
.home-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 24px; margin-top: 26px; }
.home-hero__primary,
.home-hero__secondary { min-height: 48px; display: inline-flex; align-items: center; gap: 18px; }
.home-hero__primary { padding: 0 18px; color: var(--paper); background: var(--clinical); border: 1px solid var(--clinical); border-radius: 2px; font-size: 15px; font-weight: 600; text-decoration: none; }
.home-hero__primary:hover { color: var(--paper); background: var(--signal-ink); border-color: var(--signal-ink); }
.home-hero__secondary { color: var(--ink); font-size: 15px; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.home-hero__photo-area {
  position: relative;
  inset: auto;
  grid-column: 6 / -1;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  min-width: 0;
  min-height: 0;
  margin: 0;
  overflow: hidden;
  background: #E2ECE8;
  border: 1px solid rgba(16, 42, 67, .08);
  border-radius: 3px;
}
.practice-carousel,
.practice-carousel__stage { position: absolute; inset: 0; width: 100%; height: 100%; }
.practice-carousel__stage { overflow: hidden; background: #E5EFEC; }
.practice-carousel__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  opacity: 0;
  transition: opacity 500ms ease;
}
.practice-carousel__image.is-active { opacity: 1; }
.home-hero__photo-index { position: absolute; right: 14px; bottom: 12px; z-index: 2; padding: 5px 8px; color: var(--ink); background: rgba(241, 245, 246, .9); font: 10px/1.3 var(--font-label); letter-spacing: .08em; }
.practice-carousel-controls { min-height: 44px; display: flex; align-items: center; justify-content: flex-start; gap: 8px; margin-top: 16px; }
.practice-carousel-controls > button { width: 44px; height: 44px; display: grid; place-items: center; padding: 0; color: var(--ink); background: transparent; border: 1px solid var(--line); border-radius: 2px; cursor: pointer; font-size: 20px; }
.practice-carousel-controls > button:hover { color: var(--paper); background: var(--clinical); border-color: var(--clinical); }
.practice-carousel-controls__dots { display: flex; align-items: center; gap: 6px; padding: 0 4px; }
.practice-carousel-controls__dots button { width: 26px; height: 26px; position: relative; display: grid; place-items: center; padding: 0; background: transparent; border: 0; cursor: pointer; }
.practice-carousel-controls__dots button::after { width: 7px; height: 7px; content: ''; background: #839A97; border-radius: 50%; }
.practice-carousel-controls__dots button.is-active::after { width: 19px; background: var(--clinical); border-radius: 5px; }
.practice-carousel-controls__count { margin-left: 7px; color: var(--ink-2); font: 12px/1 var(--font-label); }

/* Only confirmed clinic details appear in the trust strip. */
.trust-strip { background: var(--paper); border-block: 1px solid var(--line); }
.trust-strip__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.trust-strip__item { min-width: 0; display: flex; align-items: center; gap: 14px; padding: 19px clamp(16px, 2.3vw, 32px); border-left: 1px solid var(--line); }
.trust-strip__item:first-child { padding-left: 0; border-left: 0; }
.trust-strip__icon { width: 25px; height: 25px; flex: 0 0 25px; color: var(--clinical); }
.trust-strip__item div { display: grid; gap: 3px; }
.trust-strip__item strong { font-size: 15px; font-weight: 600; }
.trust-strip__item span { color: var(--ink-2); font-size: 13px; line-height: 1.4; }

/* Reusable section header with a clear left/right reading line. */
.section-heading {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(300px, 7fr);
  align-items: end;
  column-gap: clamp(28px, 6vw, 84px);
  row-gap: 12px;
  margin-bottom: clamp(28px, 4vw, 48px);
}
.section-heading > .eyebrow { grid-column: 1 / -1; margin: 0; color: var(--signal-ink); }
.section-heading h2 { grid-column: 1; max-width: 18ch; margin: 0; font-size: var(--type-h2); font-weight: 600; letter-spacing: -.045em; line-height: 1.1; text-wrap: balance; }
.section-heading__aside { grid-column: 2; grid-row: 2; max-width: 54ch; justify-self: end; color: var(--ink-2); }
.section-heading__aside > p { margin: 0; font-size: var(--type-body); line-height: 1.6; }
.section-heading__link { min-height: 44px; display: inline-flex; align-items: center; gap: 14px; margin-top: 8px; color: var(--signal-ink); font-size: 15px; font-weight: 600; }

/* Coordinated team combines the previous team and care-model sections. */
.coordinated-team { color: var(--bone); background: var(--night); }
.coordinated-team .eyebrow { color: var(--signal-on-dark); }
.coordinated-team__feature { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); align-items: center; gap: clamp(32px, 6vw, 88px); }
.coordinated-team__copy { min-width: 0; }
.coordinated-team__copy h2 { max-width: 9ch; margin: 15px 0 18px; color: var(--bone); font-size: clamp(46px, 6vw, 76px); font-weight: 600; letter-spacing: -.06em; line-height: .98; }
.coordinated-team__copy h2 span { color: var(--signal-on-dark); }
.coordinated-team__copy > p:not(.eyebrow) { max-width: 48ch; margin: 0; color: rgba(241,245,246,.82); font-size: var(--type-body); line-height: 1.65; }
.coordinated-team__copy > a { min-height: 44px; display: inline-flex; align-items: center; gap: 14px; margin-top: 20px; color: var(--signal-on-dark); }
.care-diagram { position: relative; min-width: 0; min-height: 340px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: minmax(150px, 1fr) minmax(130px, 1fr); align-items: start; gap: 4px; overflow: hidden; }
.care-diagram__connections { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.care-diagram__connections path { fill: none; stroke: rgba(168,218,221,.65); stroke-width: 1.5; stroke-dasharray: 420; stroke-dashoffset: 420; transition: stroke-dashoffset 1100ms var(--ease-draw); }
.care-diagram.is-visible .care-diagram__connections path { stroke-dashoffset: 0; }
.care-diagram__doctor { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 2px 6px; text-align: center; }
.care-diagram__doctor--1 { grid-column: 1; grid-row: 1; }
.care-diagram__doctor--2 { grid-column: 2; grid-row: 1; }
.care-diagram__doctor--3 { grid-column: 3; grid-row: 1; }
.care-diagram__portrait { position: relative; width: clamp(58px, 6vw, 82px); height: clamp(58px, 6vw, 82px); flex: 0 0 auto; margin: 0; overflow: hidden; background: var(--bone); border: 2px solid rgba(168,218,221,.85); border-radius: 50%; }
.care-diagram__portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 24%; }
.care-diagram__doctor-name { max-width: 20ch; color: var(--bone); font-size: 12px; font-weight: 600; line-height: 1.3; }
.care-diagram__doctor-focus { color: var(--signal-on-dark); font-size: 11px; line-height: 1.3; }
.care-diagram__center { position: relative; z-index: 2; grid-column: 2; grid-row: 2; align-self: center; justify-self: center; width: min(100%, 190px); min-height: 100px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 12px; color: var(--bone); background: #124347; border: 1px solid rgba(168,218,221,.75); border-radius: 3px; text-align: center; }
.care-diagram__center > svg { width: 20px; height: 20px; color: var(--signal-on-dark); }
.care-diagram__center strong { font-size: 14px; line-height: 1.15; }
.care-diagram__center > span { color: rgba(241,245,246,.75); font-size: 10px; }
.coordinated-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(18px, 3vw, 42px); margin: clamp(46px, 6vw, 76px) 0 0; padding: 24px 0 0; border-top: 1px solid rgba(241,245,246,.24); list-style: none; }
.coordinated-steps__item { min-width: 0; padding-right: 16px; }
.coordinated-steps__marker { display: flex; align-items: center; gap: 12px; color: var(--signal-on-dark); }
.coordinated-steps__marker svg { width: 22px; height: 22px; }
.coordinated-steps__marker span { font: 12px var(--font-label); }
.coordinated-steps__item h3 { margin: 15px 0 7px; color: var(--bone); font-size: 18px; font-weight: 600; }
.coordinated-steps__item p { max-width: 38ch; margin: 0; color: rgba(241,245,246,.74); font-size: 14px; line-height: 1.55; }

/* Concern guide: no blank default state; selection stays keyboard operable. */
.specialist-guide { background: var(--bone); }
.specialist-guide__layout { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(24px, 5vw, 68px); align-items: stretch; }
.specialist-guide__areas { min-width: 0; border-top: 1px solid var(--line); }
.specialist-guide__area { width: 100%; min-height: 62px; display: grid; grid-template-columns: 34px 26px minmax(0, 1fr) 24px; align-items: center; gap: 12px; padding: 8px 12px 8px 4px; color: var(--ink); background: transparent; border: 0; border-bottom: 1px solid var(--line); text-align: left; cursor: pointer; font-size: 16px; transition: background-color 180ms ease, color 180ms ease; }
.specialist-guide__area:hover,
.specialist-guide__area:focus-visible,
.specialist-guide__area.is-selected { color: var(--signal-ink); background: #E0EBE7; }
.specialist-guide__area-index { color: var(--signal-ink); font: 12px var(--font-label); }
.specialist-guide__area > svg { width: 22px; height: 22px; color: var(--clinical); }
.specialist-guide__area-arrow { justify-self: end; font-size: 18px; }
.specialist-guide__panel { min-width: 0; min-height: 350px; padding: clamp(22px, 3vw, 38px); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--signal); border-radius: 3px; box-shadow: 0 8px 24px rgba(16,42,67,.06); }
.specialist-guide__panel > .eyebrow { margin: 0 0 10px; color: var(--signal-ink); }
.specialist-guide__panel h3 { margin: 0; font-size: clamp(22px, 2.5vw, 30px); font-weight: 600; letter-spacing: -.035em; line-height: 1.2; }
.specialist-guide__panel > p:not(.eyebrow) { max-width: 54ch; margin: 10px 0 18px; color: var(--ink-2); font-size: 15px; }
.specialist-guide__team { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--line); }
.specialist-guide__team-doctor { min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 7px; text-align: center; }
.specialist-guide__team-doctor > span:last-child { color: var(--ink-2); font-size: 11px; line-height: 1.3; }
.specialist-guide__team-portrait { position: relative; width: 48px; height: 48px; margin: 0; overflow: hidden; background: var(--bone); border: 1px solid var(--line); border-radius: 50%; }
.specialist-guide__team-portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.specialist-guide__contact { min-height: 44px; display: inline-flex; align-items: center; gap: 12px; margin-top: 14px; color: var(--signal-ink); font-weight: 600; }
.specialist-guide__doctors { margin-top: 14px; border-top: 1px solid var(--line); }
.specialist-guide__doctor { min-width: 0; display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 14px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--line); }
.specialist-guide__portrait { position: relative; grid-row: span 2; width: 56px; height: 68px; margin: 0; overflow: hidden; background: var(--bone); border: 1px solid var(--line); border-radius: 2px; }
.specialist-guide__portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 24%; }
.specialist-guide__doctor > div { min-width: 0; display: grid; gap: 3px; }
.specialist-guide__doctor > div strong { font-size: 14px; line-height: 1.3; }
.specialist-guide__doctor > div > span { color: var(--ink-2); font-size: 12px; line-height: 1.35; }
.specialist-guide__doctor > a { grid-column: 2; min-height: 38px; display: inline-flex; align-items: center; gap: 8px; color: var(--signal-ink); font-size: 13px; font-weight: 600; }

/* Matching portrait ratios and card heights keep the specialist row aligned. */
.home-specialists { background: var(--paper); }
.home-specialists__list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: clamp(16px, 2vw, 26px); border: 0; }
.home-doctor { min-width: 0; height: 100%; display: flex; flex-direction: column; overflow: hidden; color: var(--ink); background: var(--bone); border: 1px solid var(--line); border-radius: 3px; transition: border-color 180ms ease, transform 180ms var(--ease-precise); }
.home-doctor:hover { border-color: var(--clinical); transform: translateY(-3px); }
.home-doctor__index { display: block; padding: 12px 16px; color: var(--signal-ink); font: 11px/1.4 var(--font-label); letter-spacing: .06em; }
.home-doctor__portrait-link { position: relative; display: block; overflow: hidden; background: #DCE9E6; aspect-ratio: 4 / 5; }
.home-doctor__portrait { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; overflow: hidden; }
.home-doctor__portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.home-doctor__portrait-label { position: absolute; right: 12px; bottom: 12px; left: 12px; padding: 7px 9px; color: var(--ink); background: rgba(241,245,246,.94); font-size: 11px; font-weight: 600; }
.home-doctor__content { min-width: 0; flex: 1; display: flex; flex-direction: column; padding: clamp(17px, 2vw, 24px); }
.home-doctor__content > .eyebrow { margin: 0 0 7px; color: var(--signal-ink); font-size: 11px; }
.home-doctor__name { margin: 0; font-size: clamp(20px, 2vw, 25px); font-weight: 600; letter-spacing: -.035em; line-height: 1.2; }
.home-doctor__bio { min-height: 3.1em; margin: 10px 0 0; color: var(--ink-2); font-size: 14px; line-height: 1.55; }
.home-doctor__details { margin-top: 4px; }
.home-doctor__details summary { min-height: 44px; display: flex; align-items: center; justify-content: space-between; color: var(--signal-ink); cursor: pointer; font-size: 13px; font-weight: 600; list-style: none; }
.home-doctor__details summary::-webkit-details-marker { display: none; }
.home-doctor__details summary span { font-size: 18px; }
.home-doctor__details[open] summary span { transform: rotate(45deg); }
.home-doctor__details > p { margin: 0 0 12px; color: var(--ink-2); font-size: 13px; line-height: 1.55; }
.home-doctor__chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
.home-doctor__chips span { padding: 5px 8px; color: var(--ink-2); background: var(--paper); border: 1px solid var(--line); border-radius: 2px; font-size: 11px; }
.home-doctor__footer { display: flex; flex-direction: column; gap: 12px; margin-top: auto; padding-top: 16px; border-top: 1px solid var(--line); }
.home-doctor__hours { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; font-size: 12px; }
.home-doctor__hours strong { color: var(--ink-2); font-weight: 500; }
.home-doctor__hours > span { font-weight: 600; }
.home-doctor__profile-link { min-height: 44px; display: inline-flex; align-items: center; gap: 9px; color: var(--signal-ink); font-size: 14px; font-weight: 600; text-decoration: none; }
.home-specialists__photo-note { margin: 18px 0 0; color: var(--ink-2); font-size: 12px; }

/* Services are three useful cards, not widely separated text rows. */
.home-services { background: var(--bone); }
.home-services__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 26px); }
.service-card { min-width: 0; min-height: 330px; display: flex; flex-direction: column; padding: clamp(20px, 2.3vw, 32px); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid transparent; border-radius: 3px; transition: border-color 180ms ease, transform 180ms var(--ease-precise), box-shadow 180ms ease; }
.service-card:hover { border-top-color: var(--signal); box-shadow: 0 10px 26px rgba(16,42,67,.08); transform: translateY(-3px); }
.service-card__top { display: flex; align-items: center; justify-content: space-between; color: var(--signal-ink); }
.service-card__number { font: 12px var(--font-label); letter-spacing: .06em; }
.service-card__top > svg { width: 29px; height: 29px; color: var(--clinical); }
.service-card h3 { max-width: 18ch; margin: 24px 0 18px; font-size: clamp(21px, 2.1vw, 28px); font-weight: 600; letter-spacing: -.035em; line-height: 1.2; }
.service-card h3 a { color: inherit; text-decoration: none; }
.service-card__lead { display: flex; align-items: center; gap: 10px; margin-top: auto; padding-top: 15px; border-top: 1px solid var(--line); }
.service-card__portrait { position: relative; width: 42px; height: 42px; flex: 0 0 42px; margin: 0; overflow: hidden; background: var(--bone); border-radius: 50%; }
.service-card__portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.service-card__lead > span { min-width: 0; display: grid; gap: 2px; }
.service-card__lead small { color: var(--ink-2); font-size: 11px; }
.service-card__lead strong { font-size: 13px; line-height: 1.35; }
.service-card__chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 15px; }
.service-card__chips > span { padding: 5px 8px; color: var(--ink-2); background: var(--bone); border: 1px solid var(--line); border-radius: 2px; font-size: 11px; line-height: 1.3; }
.service-card__link { min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 10px; color: var(--signal-ink); font-size: 14px; font-weight: 600; text-decoration: none; }
.service-card__link svg { width: 18px; height: 18px; transition: transform 180ms var(--ease-precise); }
.service-card__link:hover svg { transform: translate(2px, -2px); }

/* Five-step visit timeline with a mobile stacked version. */
.visit-timeline { background: var(--paper); }
.visit-timeline__steps { position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 18px; margin: 0; padding: 0; list-style: none; }
.visit-timeline__steps::before,
.visit-timeline__steps::after { position: absolute; top: 28px; left: 4%; height: 1px; content: ''; }
.visit-timeline__steps::before { right: 4%; background: var(--line); }
.visit-timeline__steps::after { width: 92%; background: var(--clinical); transform: scaleX(0); transform-origin: left; transition: transform 1100ms var(--ease-draw); }
.visit-timeline__steps.is-visible::after { transform: scaleX(1); }
.visit-timeline__step { position: relative; z-index: 1; min-width: 0; padding-top: 0; }
.visit-timeline__node { position: relative; min-height: 64px; display: flex; align-items: center; }
.visit-timeline__number { position: absolute; z-index: -1; top: -11px; left: 0; color: rgba(18,59,59,.07); font: 600 clamp(44px, 5vw, 72px)/1 var(--font-label); letter-spacing: -.08em; }
.visit-timeline__icon { width: 56px; height: 56px; display: grid; place-items: center; color: var(--clinical); background: var(--paper); border: 1px solid var(--line); border-radius: 50%; }
.visit-timeline__icon svg { width: 24px; height: 24px; }
.visit-timeline__step h3 { margin: 18px 0 6px; font-size: 18px; font-weight: 600; }
.visit-timeline__step p { max-width: 22ch; margin: 0; color: var(--ink-2); font-size: 13px; line-height: 1.5; }

/* FAQ keeps questions and controls together across the full row. */
.faq-split { background: var(--bone); }
.faq-split__layout { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(28px, 5vw, 72px); align-items: start; }
.faq-split__intro { position: sticky; top: calc(var(--header-height) + 24px); }
.faq-split__intro > .eyebrow { margin: 0 0 10px; color: var(--signal-ink); }
.faq-split__intro h2 { max-width: 12ch; margin: 0; font-size: var(--type-h2); font-weight: 600; letter-spacing: -.045em; line-height: 1.1; }
.faq-split__intro > p:not(.eyebrow) { max-width: 38ch; margin: 14px 0 24px; color: var(--ink-2); font-size: var(--type-body); }
.faq-split__contact { display: grid; grid-template-columns: 44px minmax(0, 1fr); align-items: center; gap: 4px 12px; padding: 16px; background: var(--paper); border: 1px solid var(--line); border-top: 2px solid var(--signal); border-radius: 3px; }
.faq-split__contact-icon { width: 40px; height: 40px; display: grid; grid-row: span 2; place-items: center; color: var(--clinical); background: var(--bone); }
.faq-split__contact-icon svg { width: 21px; height: 21px; }
.faq-split__contact > div { display: grid; gap: 2px; }
.faq-split__contact > div strong { font-size: 14px; }
.faq-split__contact > div span { color: var(--ink-2); font-size: 12px; }
.faq-split__contact > a { min-height: 42px; grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; color: var(--signal-ink); font-size: 13px; font-weight: 600; text-decoration: none; }
.faq-split__contact > a svg { width: 17px; height: 17px; }
.faq-split__list { min-width: 0; border-top: 1px solid var(--line); }
.faq-split__item { border-bottom: 1px solid var(--line); }
.faq-split__item h3 { margin: 0; }
.faq-split__item h3 button { width: 100%; min-height: 68px; display: grid; grid-template-columns: 42px minmax(0, 1fr) 30px; align-items: center; gap: 10px; padding: 8px 0; color: var(--ink); background: transparent; border: 0; text-align: left; cursor: pointer; font-size: 17px; font-weight: 500; line-height: 1.4; }
.faq-split__index { color: var(--signal-ink); font: 12px var(--font-label); }
.faq-split__item h3 button > i { position: relative; width: 24px; height: 24px; justify-self: end; }
.faq-split__item h3 button > i::before,
.faq-split__item h3 button > i::after { position: absolute; top: 11px; left: 4px; width: 16px; height: 1.5px; content: ''; background: var(--signal-ink); transition: transform 180ms ease; }
.faq-split__item h3 button > i::after { transform: rotate(90deg); }
.faq-split__item.is-open h3 button > i::after { transform: rotate(0); }
.faq-split__answer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 220ms var(--ease-precise); }
.faq-split__item.is-open .faq-split__answer { grid-template-rows: 1fr; }
.faq-split__answer > div { min-height: 0; overflow: hidden; }
.faq-split__answer p { max-width: 72ch; margin: 0; padding: 0 42px 0 52px; color: var(--ink-2); font-size: 16px; line-height: 1.6; }
.faq-split__item.is-open .faq-split__answer p { padding-bottom: 19px; }

/* Appointment conversion panel: clinic details and a usable quick request. */
.appointment-section { color: var(--bone); background: var(--night); }
.appointment-section .container { width: min(calc(100% - 2 * var(--page-gutter)), var(--content-width)); }
.appointment-card { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); overflow: hidden; background: #103B3E; border: 1px solid rgba(168,218,221,.28); border-radius: 4px; }
.appointment-card__info { position: relative; min-width: 0; padding: clamp(26px, 4vw, 54px); background: linear-gradient(135deg, #103F42, #0C3237); isolation: isolate; }
.appointment-card__info::after { position: absolute; z-index: -1; inset: 0; content: ''; opacity: .12; background-image: linear-gradient(90deg, transparent 49.5%, rgba(168,218,221,.25) 50%, transparent 50.5%), linear-gradient(transparent 49.5%, rgba(168,218,221,.25) 50%, transparent 50.5%); background-size: 42px 42px; mask-image: linear-gradient(135deg, black, transparent 75%); }
.appointment-card__info > .eyebrow { margin: 0 0 14px; color: var(--signal-on-dark); }
.appointment-card__info h2 { max-width: 12ch; margin: 0; color: var(--bone); font-size: clamp(35px, 4vw, 56px); font-weight: 600; letter-spacing: -.05em; line-height: 1.02; text-wrap: balance; }
.appointment-card__intro { max-width: 52ch; margin: 17px 0 0; color: rgba(241,245,246,.82); font-size: 15px; line-height: 1.6; }
.appointment-card__contacts { display: grid; gap: 3px; margin-top: 26px; }
.appointment-card__contacts > a { min-height: 58px; display: flex; align-items: center; gap: 14px; color: var(--bone); border-bottom: 1px solid rgba(241,245,246,.16); text-decoration: none; }
.appointment-card__contacts > a > svg { width: 20px; height: 20px; flex: 0 0 20px; color: var(--signal-on-dark); }
.appointment-card__contacts > a > span { display: grid; gap: 2px; }
.appointment-card__contacts small { color: rgba(241,245,246,.68); font-size: 11px; }
.appointment-card__contacts strong { font-size: 14px; font-weight: 500; }
.appointment-card__hours { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-top: 20px; color: var(--bone); font-size: 13px; }
.appointment-card__hours > svg { width: 17px; height: 17px; color: var(--signal-on-dark); }
.appointment-card__open { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; padding: 5px 8px; border: 1px solid rgba(241,245,246,.25); border-radius: 2px; font-size: 11px; }
.appointment-card__open i { width: 7px; height: 7px; background: #A8DADD; border-radius: 50%; }
.appointment-card__open:not(.is-open) i { background: #F0B0A0; }
.appointment-card__open small { color: inherit; opacity: .7; }
.appointment-card__note { margin: 14px 0 0; color: rgba(241,245,246,.7); font-size: 12px; }
.appointment-card__form-wrap { min-width: 0; padding: clamp(16px, 2.5vw, 30px); color: var(--ink); background: var(--paper); }
.quick-request { min-width: 0; padding: clamp(18px, 2.4vw, 30px); border: 1px solid var(--line); border-radius: 3px; }
.quick-request__heading { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 16px; margin-bottom: 16px; }
.quick-request__heading .eyebrow { margin: 0; color: var(--signal-ink); }
.quick-request__heading > p:last-child { margin: 0; color: var(--ink-2); font-size: 11px; }
.quick-request__fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px 14px; }
.quick-request__field { min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.quick-request__field label { color: var(--ink); font-size: 12px; font-weight: 600; }
.quick-request__field label b { color: var(--signal-ink); }
.quick-request__field label small { margin-left: 4px; color: var(--ink-2); font-size: 10px; font-weight: 400; }
.quick-request__field input,
.quick-request__field select { width: 100%; min-width: 0; min-height: 44px; padding: 9px 10px; color: var(--ink); background: #FCFDFD; border: 1px solid #AFC1BE; border-radius: 2px; font: inherit; font-size: 14px; }
.quick-request__field input:focus,
.quick-request__field select:focus { border-color: var(--clinical); }
.quick-request__field [aria-invalid="true"],
.quick-request__consent input[aria-invalid="true"] { border-color: var(--signal-ink); }
.quick-request__error { color: var(--signal-ink); font-size: 11px; line-height: 1.35; }
.quick-request__consent { display: flex; align-items: flex-start; gap: 9px; margin-top: 16px; color: var(--ink-2); font-size: 12px; line-height: 1.45; }
.quick-request__consent input { width: 18px; height: 18px; flex: 0 0 18px; margin: 1px 0 0; accent-color: var(--clinical); }
.quick-request__status { margin: 12px 0 0; padding: 10px 12px; color: #164E40; background: #E5F2EC; border-left: 3px solid var(--clinical); font-size: 13px; }
.quick-request__status.is-error { color: #78392C; background: #F9ECE8; border-left-color: var(--signal-ink); }
.quick-request__whatsapp { min-height: 44px; display: inline-flex; align-items: center; gap: 8px; color: var(--signal-ink); font-size: 13px; font-weight: 600; }
.quick-request__whatsapp svg { width: 16px; height: 16px; }
.quick-request__submit { width: 100%; min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 15px; padding: 0 15px; color: var(--paper); background: var(--clinical); border: 1px solid var(--clinical); border-radius: 2px; cursor: pointer; font: 600 14px var(--font-body); }
.quick-request__submit:hover { background: var(--signal-ink); border-color: var(--signal-ink); }
.quick-request__submit:disabled { cursor: wait; opacity: .72; }
.quick-request__submit svg { width: 17px; height: 17px; }
.quick-request__full-link { margin: 10px 0 0; color: var(--ink-2); font-size: 12px; }
.quick-request__full-link a { color: var(--signal-ink); font-weight: 600; }

/* Equal map and detail columns, aligned with the same site container. */
.visit-us { padding-inline: var(--page-gutter); background: var(--bone); }
.visit-us.section-shell--standard { padding-block: clamp(48px, 5vw, 72px); }
.visit-us > .container { width: min(100%, 1280px); margin-inline: auto; padding-inline: 0; }
.visit-us__heading { margin-bottom: clamp(24px, 3vw, 36px); }
.visit-us__layout { grid-template-columns: minmax(0, 1.2fr) minmax(340px, .8fr); align-items: stretch; gap: clamp(20px, 2.4vw, 32px); }
.clinic-map-dashboard { position: relative; inset: auto; width: 100%; height: 100%; min-height: 450px; overflow: hidden; background: #DCE9E6; border: 1px solid var(--line); border-radius: 3px; }
.clinic-map-dashboard__map { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border: 0; filter: saturate(.64) contrast(1.02); }
.visit-us__details { height: 100%; display: flex; flex-direction: column; gap: 16px; padding: clamp(24px, 2.4vw, 34px); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--signal); border-radius: 3px; }
.visit-us__details .eyebrow { color: var(--signal-ink); }
.visit-us__details h3 { max-width: 24ch; margin: 0; font-size: clamp(24px, 2.2vw, 30px); line-height: 1.2; font-weight: 600; }
.visit-us__details address { color: var(--ink-2); font-size: 17px; line-height: 1.55; font-style: normal; }
.visit-us__contact-links { width: 100%; display: grid; gap: 4px; margin-block: 2px 4px; }
.visit-us__contact-links a { min-height: 40px; display: flex; align-items: center; color: var(--ink); font-size: 16px; overflow-wrap: anywhere; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.visit-us__details > .visit-us__directions { width: 100%; min-height: 50px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: auto; padding: 0 16px; color: var(--paper); background: var(--clinical); border-radius: 2px; font-weight: 600; text-decoration: none; }
.visit-us__details > .visit-us__directions:hover { background: var(--signal-ink); }
.visit-us__details > .visit-us__directions:focus-visible { outline: 2px solid var(--signal-ink); outline-offset: 3px; }

/* Footer dividers, contact columns and accessibility control use the site grid. */
.site-footer { padding: clamp(42px, 5vw, 68px) 0 max(18px, env(safe-area-inset-bottom)); }
.footer-top.container { grid-template-columns: minmax(170px, 1.2fr) repeat(3, minmax(130px, .9fr)) minmax(190px, 1.1fr); gap: clamp(18px, 2.2vw, 32px); padding-bottom: 30px; }
.footer-utility.container { display: flex; justify-content: flex-end; padding-block: 22px; border-top: 1px solid rgba(241,245,246,.2); }
.footer-newsletter { width: min(100%, 440px); }
.footer-bottom.container { min-height: 0; display: grid; grid-template-columns: minmax(160px, 1fr) minmax(180px, auto) minmax(180px, auto); align-items: center; gap: 16px 26px; padding-block: 18px; border-top: 1px solid rgba(241,245,246,.2); }
.footer-motion { display: grid; grid-template-columns: auto auto; align-items: center; justify-content: start; gap: 2px 12px; }
.footer-motion .footer-label { grid-column: 1 / -1; margin: 0; }
.motion-toggle { width: max-content; min-height: 44px; }
.motion-preference-state { font-size: 11px; }
.system-motion-button { grid-column: 1 / -1; justify-self: start; }
.footer-bottom__links { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 18px; }
.footer-bottom__links > a { min-height: 44px; display: inline-flex; align-items: center; color: inherit; font-size: 12px; }
.footer-disclaimer.container { padding-top: 12px; border-top: 1px solid rgba(241,245,246,.14); }
.footer-disclaimer p { max-width: 100ch; margin: 0; color: rgba(241,245,246,.74); font-size: 12px; line-height: 1.5; }
.footer-column { min-width: 0; }
.footer-column a { overflow-wrap: anywhere; }

/* The three mobile actions replace the floating controls on narrow screens. */
.mobile-action-bar { display: none; }
.mobile-action-bar a { min-height: 48px; display: flex; align-items: center; justify-content: center; gap: 7px; color: var(--bone); background: var(--night); font-size: 12px; font-weight: 600; text-decoration: none; }
.mobile-action-bar a:last-child { color: var(--paper); background: var(--clinical); }
.mobile-action-bar a svg { width: 17px; height: 17px; }
.mobile-action-bar a:focus-visible { outline-color: var(--signal-on-dark); }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

@media (max-width: 1100px) {
  .footer-top.container { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-brand { grid-column: 1 / -1; }
}
@media (max-width: 900px) {
  .home-hero__container { grid-template-columns: minmax(0, 1fr); gap: 28px; min-height: 0; padding-block: 42px; }
  .home-hero__copy { grid-column: 1; max-width: 760px; }
  .home-hero__title { max-width: 14ch; font-size: clamp(44px, 7.5vw, 68px); }
  .home-hero__intro { max-width: 62ch; }
  .home-hero__photo-area { grid-column: 1; height: auto; aspect-ratio: 16 / 9; }
  .coordinated-team__feature { grid-template-columns: minmax(0, 1fr); gap: 30px; }
  .coordinated-team__copy { max-width: 720px; }
  .care-diagram { min-height: 320px; }
  .specialist-guide__layout { grid-template-columns: minmax(0, 1fr); }
  .specialist-guide__panel { min-height: 0; }
  .home-specialists__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-services__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .service-card:last-child { grid-column: 1 / -1; }
  .appointment-card { grid-template-columns: minmax(0, 1fr); }
  .appointment-card__info h2 { max-width: 18ch; }
  .faq-split__layout { grid-template-columns: minmax(0, 1fr); }
  .faq-split__intro { position: static; }
  .faq-split__intro h2 { max-width: 18ch; }
  .faq-split__contact { max-width: 520px; }
  .visit-us__layout { grid-template-columns: minmax(0, 1fr); }
  .clinic-map-dashboard { min-height: clamp(330px, 56vw, 480px); }
  .visit-us__details { min-height: 0; }
  .footer-bottom.container { grid-template-columns: minmax(0, 1fr) minmax(0, auto); }
  .footer-motion { grid-column: 1; grid-row: 2; }
  .footer-bottom__links { grid-column: 2; grid-row: 2; }
}
@media (max-width: 760px) {
  .container { width: min(calc(100% - 2 * var(--page-gutter)), var(--content-width)); }
  .section-shell--standard { padding-block: clamp(48px, 9vw, 68px); }
  .home-hero__container { width: 100%; padding: 34px var(--page-gutter) 26px; }
  .home-hero__copy { width: 100%; }
  .home-hero__title { max-width: 12ch; font-size: clamp(38px, 8.7vw, 58px); }
  .home-hero__intro { margin-top: 16px; font-size: 16px; }
  .home-hero__actions { margin-top: 20px; }
  .home-hero__photo-area { width: 100%; aspect-ratio: 16 / 10; }
  .practice-carousel-controls { margin-top: 12px; }
  .trust-strip__grid { grid-template-columns: minmax(0, 1fr); padding-block: 6px; }
  .trust-strip__item,
  .trust-strip__item:first-child { min-height: 62px; padding: 10px 0; border-left: 0; border-bottom: 1px solid var(--line); }
  .trust-strip__item:last-child { border-bottom: 0; }
  .section-heading { grid-template-columns: minmax(0, 1fr); row-gap: 12px; margin-bottom: 28px; }
  .section-heading__aside { grid-column: 1; grid-row: auto; justify-self: start; }
  .section-heading h2 { max-width: 18ch; }
  .coordinated-team__copy h2 { font-size: clamp(42px, 10vw, 60px); }
  .care-diagram { min-height: 300px; grid-template-rows: minmax(140px, 1fr) minmax(130px, 1fr); }
  .care-diagram__doctor-name { font-size: 10px; }
  .care-diagram__doctor-focus { max-width: 15ch; font-size: 9px; }
  .care-diagram__center { width: 150px; min-height: 92px; }
  .coordinated-steps { grid-template-columns: minmax(0, 1fr); gap: 0; margin-top: 36px; padding-top: 8px; }
  .coordinated-steps__item { display: grid; grid-template-columns: 42px minmax(0, 1fr); column-gap: 12px; padding: 17px 0; border-bottom: 1px solid rgba(241,245,246,.18); }
  .coordinated-steps__marker { grid-row: span 2; align-self: start; flex-direction: column; align-items: flex-start; gap: 8px; }
  .coordinated-steps__item h3 { margin: 0 0 5px; }
  .coordinated-steps__item p { grid-column: 2; max-width: none; }
  .specialist-guide__area { grid-template-columns: 28px 24px minmax(0, 1fr) 22px; gap: 9px; font-size: 15px; }
  .specialist-guide__team { gap: 4px; }
  .specialist-guide__team-doctor > span:last-child { font-size: 10px; }
  .home-specialists__list { grid-template-columns: minmax(0, 1fr); }
  .home-doctor__portrait-link { aspect-ratio: 4 / 4.2; }
  .home-doctor__content { padding: 19px; }
  .home-specialists__photo-note { line-height: 1.5; }
  .home-services__grid { grid-template-columns: minmax(0, 1fr); }
  .service-card:last-child { grid-column: auto; }
  .service-card { min-height: 300px; }
  .visit-timeline__steps { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .visit-timeline__steps::before,
  .visit-timeline__steps::after { top: 28px; bottom: 34px; left: 27px; width: 1px; height: auto; }
  .visit-timeline__steps::after { right: auto; height: auto; transform: scaleY(0); transform-origin: top; }
  .visit-timeline__steps.is-visible::after { transform: scaleY(1); }
  .visit-timeline__step { display: grid; grid-template-columns: 64px minmax(0, 1fr); column-gap: 12px; padding: 0 0 20px; }
  .visit-timeline__node { grid-row: span 2; min-height: 64px; }
  .visit-timeline__number { top: 5px; left: 2px; font-size: 40px; }
  .visit-timeline__icon { width: 48px; height: 48px; }
  .visit-timeline__step h3 { align-self: end; margin: 3px 0; }
  .visit-timeline__step p { max-width: 40ch; }
  .faq-split__intro > p:not(.eyebrow) { margin-bottom: 18px; }
  .faq-split__item h3 button { grid-template-columns: 32px minmax(0, 1fr) 28px; gap: 6px; font-size: 16px; }
  .faq-split__answer p { padding-inline: 38px 28px; font-size: 15px; }
  .appointment-card__info { padding: 26px 22px; }
  .appointment-card__info h2 { font-size: clamp(36px, 10vw, 48px); }
  .appointment-card__form-wrap { padding: 12px; }
  .quick-request { padding: 17px; }
  .quick-request__fields { grid-template-columns: minmax(0, 1fr); }
  .quick-request__field input[type="datetime-local"] { font-size: 13px; }
  .clinic-map-dashboard { min-height: 330px; }
  .footer-top.container { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 25px 16px; }
  .footer-brand { grid-column: 1 / -1; }
  .footer-visit { grid-column: 1 / -1; }
  .footer-utility.container { justify-content: stretch; }
  .footer-newsletter { width: 100%; }
  .footer-bottom.container { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .footer-motion,
  .footer-bottom__links { grid-column: 1; grid-row: auto; }
  .footer-bottom__links { justify-content: flex-start; }
  .footer-disclaimer.container { padding-top: 12px; }
  .mobile-action-bar { position: fixed; z-index: 120; right: 0; bottom: 0; left: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; padding: 5px 8px calc(5px + env(safe-area-inset-bottom)); background: rgba(9,47,50,.98); border-top: 1px solid rgba(241,245,246,.22); }
  .mobile-action-bar a { min-height: 48px; }
  .floating-whatsapp { display: none !important; }
  body { padding-bottom: calc(60px + env(safe-area-inset-bottom)); }
}
@media (max-width: 390px) {
  :root { --page-gutter: 20px; }
  .home-hero__title { font-size: clamp(36px, 9.4vw, 44px); }
  .home-hero__title { font-size: clamp(33px, 9vw, 44px); }
  .home-hero__actions { align-items: flex-start; }
  .home-hero__primary { min-height: 46px; padding-inline: 12px; font-size: 13px; }
  .specialist-guide__panel { padding: 20px 16px; }
  .specialist-guide__team-portrait { width: 42px; height: 42px; }
  .care-diagram { min-height: 280px; }
  .care-diagram__portrait { width: 54px; height: 54px; }
  .care-diagram__center { width: 128px; }
  .appointment-card__open { margin-left: 0; }
  .footer-top.container { grid-template-columns: minmax(0, 1fr); }
  .footer-brand,
  .footer-visit { grid-column: 1; }
  .footer-bottom__links { flex-direction: column; align-items: flex-start; gap: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .care-diagram__connections path,
  .visit-timeline__steps::after,
  .faq-split__answer,
  .faq-split__item h3 button > i::after,
  .home-doctor,
  .service-card,
  .service-card__link svg,
  .practice-carousel__image { transition: opacity 150ms ease !important; }
  .care-diagram__connections path { stroke-dashoffset: 0; }
  .visit-timeline__steps::after { transform: none; }
  .home-doctor:hover,
  .service-card:hover { transform: none; }
}
html[data-reduced-motion="true"] .care-diagram__connections path,
html[data-reduced-motion="true"] .visit-timeline__steps::after,
html[data-reduced-motion="true"] .faq-split__answer,
html[data-reduced-motion="true"] .faq-split__item h3 button > i::after,
html[data-reduced-motion="true"] .home-doctor,
html[data-reduced-motion="true"] .service-card,
html[data-reduced-motion="true"] .practice-carousel__image { transition: opacity 150ms ease !important; }

/* Restore the original two-column landing hero without touching other routes. */
.home-hero.section-shell--none {
  position: relative;
  isolation: isolate;
  display: block;
  width: 100%;
  height: calc(100svh - var(--header-height));
  min-height: min(620px, calc(100svh - var(--header-height)));
  padding: 0;
  overflow: hidden;
  background: var(--bone);
}

.home-hero__container {
  position: relative;
  z-index: 3;
  display: flex;
  width: min(calc(100% - (2 * var(--page-gutter))), var(--content-width));
  height: 100%;
  align-items: center;
  margin-inline: auto;
  pointer-events: none;
}

.home-hero__copy {
  position: relative;
  z-index: 3;
  width: min(56%, 730px);
  max-width: 730px;
  margin: 0;
  padding: 0;
  pointer-events: auto;
  text-align: left;
}

.home-hero__copy > .eyebrow { margin: 0 0 16px; color: var(--signal-ink); }

.home-hero__title {
  width: auto;
  max-width: 100%;
  margin: 0;
  color: var(--ink);
  font-size: clamp(44px, 5vw, 72px);
  line-height: 1.03;
  letter-spacing: -.055em;
  text-wrap: balance;
}

.home-hero__title > span { display: block; }
.home-hero__title em { color: var(--signal-ink); font-style: italic; }

.home-hero__intro {
  max-width: 48ch;
  margin: 21px 0 0;
  color: var(--ink-2);
  font-size: var(--type-body);
  line-height: 1.6;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 25px;
}

.home-hero__photo-area {
  position: absolute;
  z-index: 0;
  inset: 0 0 0 auto;
  width: min(70%, 1200px);
  height: 100%;
  min-height: 0;
  margin: 0;
  pointer-events: none;
}

.practice-carousel,
.practice-carousel__stage { position: absolute; inset: 0; width: 100%; height: 100%; }
.practice-carousel { overflow: hidden; background: var(--bone); pointer-events: auto; }
.practice-carousel__stage { overflow: hidden; }

.practice-carousel__stage::after {
  position: absolute;
  z-index: 2;
  inset: 0;
  background: linear-gradient(90deg, var(--bone) 0%, rgba(234, 243, 239, .96) 19%, rgba(234, 243, 239, .72) 36%, rgba(234, 243, 239, .12) 59%, transparent 76%);
  content: '';
  pointer-events: none;
}

.practice-carousel__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  max-width: none;
  height: 100%;
  object-fit: contain;
  object-position: right center;
  mask-image: none;
  opacity: 0;
  transition: opacity 500ms var(--ease-precise);
}

.practice-carousel__image.is-active { opacity: 1; }

.home-hero__photo-index {
  position: absolute;
  z-index: 3;
  right: 18px;
  bottom: 15px;
  padding: 5px 8px;
  color: var(--ink-2);
  background: rgba(234, 243, 239, .92);
  font: 10px/1.3 var(--font-label);
  letter-spacing: .07em;
}

.practice-carousel-controls {
  position: absolute;
  z-index: 4;
  top: 50%;
  right: 18px;
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  padding: 5px;
  transform: translateY(-50%);
  background: var(--bone);
  border: 1px solid var(--line);
  pointer-events: auto;
}

.practice-carousel-controls > button {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  padding: 0;
  color: var(--ink);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 18px;
}

.practice-carousel-controls > button:hover { color: var(--signal-ink); background: var(--paper); }
.practice-carousel-controls__dots { display: flex; align-items: center; gap: 2px; }
.practice-carousel-controls__dots button { width: 22px; height: 32px; display: grid; place-items: center; padding: 0; border: 0; background: transparent; cursor: pointer; }
.practice-carousel-controls__dots button::after { width: 6px; height: 6px; border-radius: 50%; background: var(--ink-2); content: ''; }
.practice-carousel-controls__dots button.is-active::after { width: 16px; border-radius: 4px; background: var(--clinical); }
.practice-carousel-controls__count { padding-inline: 5px; color: var(--ink-2); font: 11px/1 var(--font-label); white-space: nowrap; }
.home-hero__copy > .practice-carousel-controls { position: relative; top: auto; right: auto; width: max-content; margin-top: 15px; transform: none; }

@media (max-width: 760px) {
  .home-hero.section-shell--none { height: auto; min-height: 0; overflow: visible; }
  .home-hero__container { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; height: auto; padding-block: 34px 0; }
  .home-hero__copy { width: 100%; max-width: 660px; }
  .home-hero__title { font-size: clamp(38px, 9vw, 56px); }
  .home-hero__intro { margin-top: 17px; font-size: 16px; }
  .home-hero__actions { gap: 10px 18px; margin-top: 19px; }
  .home-hero__photo-area { position: relative; inset: auto; grid-row: 2; width: calc(100% + (2 * var(--page-gutter))); height: auto; aspect-ratio: 16 / 9; margin-inline: calc(-1 * var(--page-gutter)); }
  .practice-carousel__stage::after { background: linear-gradient(90deg, rgba(234, 243, 239, .32), transparent 28%); }
  .practice-carousel-controls { top: auto; right: 10px; bottom: 10px; transform: none; }
  .home-hero__copy > .practice-carousel-controls { right: auto; bottom: auto; }
  .home-hero__photo-index { right: auto; bottom: 15px; left: 10px; }
}

@media (max-width: 390px) {
  .home-hero__container { padding-top: 28px; }
  .home-hero__title { font-size: clamp(35px, 9vw, 42px); }
  .home-hero__primary { padding-inline: 13px; font-size: 13px; }
  .practice-carousel-controls { gap: 0; padding: 2px; }
  .practice-carousel-controls > button { width: 36px; height: 36px; }
  .practice-carousel-controls__dots button { width: 18px; }
  .practice-carousel-controls__count { font-size: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .practice-carousel__image { transition: opacity 150ms ease; }
}

/* Match the larger headline and action scale from the earlier desktop hero. */
.home-hero__copy { width: min(62%, 860px); max-width: 860px; }
.home-hero__title { font-size: clamp(58px, 5vw, 96px); line-height: 1.02; }
.home-hero__intro { max-width: 46ch; font-size: clamp(17px, 1.1vw, 20px); }
.home-hero__actions { gap: 14px 28px; margin-top: 29px; }
.home-hero__primary { min-height: 62px; padding-inline: 24px; font-size: clamp(15px, 1vw, 18px); }
.home-hero__secondary { min-height: 48px; font-size: clamp(15px, 1vw, 18px); }
.home-hero__copy > .practice-carousel-controls { margin-top: 15px; }

@media (max-width: 1100px) and (min-width: 761px) {
  .home-hero__copy { width: min(56%, 620px); }
  .home-hero__title { max-width: none; font-size: clamp(40px, 4.8vw, 52px); }
  .home-hero__intro { font-size: 17px; }
}

@media (max-width: 760px) {
  .home-hero__copy { width: 100%; max-width: 680px; }
  .home-hero__title { font-size: clamp(42px, 9vw, 62px); }
  .home-hero__intro { font-size: 16px; }
  .home-hero__primary { min-height: 50px; padding-inline: 16px; font-size: 15px; }
  .home-hero__secondary { min-height: 44px; font-size: 15px; }
}

@media (max-width: 390px) {
  .home-hero__title { font-size: clamp(36px, 9vw, 46px); }
}

/* Reference landing page: compact editorial hero, full-bleed banner and facts row. */
.site-header { height: auto; }
.utility-bar { min-height: 32px; display: flex; align-items: center; justify-content: flex-end; gap: clamp(18px, 2vw, 30px); padding-inline: max(var(--page-gutter), calc((100vw - 1200px) / 2)); font-size: 9px; }
.header-inner { width: min(calc(100% - (2 * var(--page-gutter))), 1200px); height: 76px; padding: 0; }
.wordmark-logo { width: clamp(160px, 13vw, 198px); }
.primary-nav { gap: clamp(14px, 1.8vw, 28px); }
.nav-link { gap: 8px; font-size: 13px; }
.nav-link .nav-index { color: var(--signal); font-size: 9px; }
.nav-appointment { min-height: 48px; padding-inline: 18px; font-size: 12px; box-shadow: 0 3px 0 rgba(16, 42, 67, .13); }
.header-phone { font-size: 10px; }

.home-hero.section-shell--none {
  position: relative;
  isolation: isolate;
  display: block;
  width: 100%;
  height: clamp(480px, 58vh, 620px);
  min-height: 0;
  padding: 0;
  overflow: hidden;
  background: var(--bone);
}
.home-hero__container { position: relative; display: block; width: 100%; height: 100%; margin: 0; padding: 0; }
.home-hero__photo-area { position: absolute; z-index: 0; inset: 0; width: 100%; height: 100%; margin: 0; pointer-events: none; }
.practice-carousel,
.practice-carousel__stage { position: absolute; inset: 0; width: 100%; height: 100%; }
.practice-carousel { overflow: hidden; background: var(--bone); pointer-events: auto; }
.practice-carousel__stage { overflow: hidden; }
.practice-carousel__stage::after {
  position: absolute;
  z-index: 2;
  inset: 0;
  background: linear-gradient(90deg, var(--bone) 0%, rgba(234,243,239,.99) 32%, rgba(234,243,239,.95) 43%, rgba(234,243,239,.72) 55%, rgba(234,243,239,.25) 68%, transparent 82%);
  content: '';
  pointer-events: none;
}
.practice-carousel__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  max-width: none;
  height: 100%;
  object-fit: contain;
  object-position: right center;
  mask-image: none;
  opacity: 0;
  transition: opacity 500ms var(--ease-precise);
}
.practice-carousel__image.is-active { opacity: 1; }
.home-hero__copy {
  position: absolute;
  z-index: 4;
  top: calc(50% - 58px);
  left: max(var(--page-gutter), calc((100vw - 1350px) / 2));
  width: min(50%, 670px);
  max-width: 670px;
  margin: 0;
  padding: 0;
  transform: translateY(-50%);
  pointer-events: auto;
  text-align: left;
}
.home-hero__copy > .eyebrow { margin: 0 0 14px; color: var(--signal-ink); font-size: 11px; }
.home-hero__title { width: auto; max-width: none; margin: 0; color: var(--ink); font-size: clamp(44px, 3.8vw, 62px); line-height: 1.08; letter-spacing: -.05em; text-wrap: balance; }
.home-hero__title > span { display: block; }
.home-hero__title em { color: var(--signal-ink); font-style: italic; }
.home-hero__intro { max-width: 56ch; margin: 20px 0 0; color: var(--ink-2); font-size: 17px; line-height: 1.6; }
.home-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 26px; }
.home-hero__primary { min-height: 52px; padding-inline: 18px; color: var(--paper); background: var(--clinical); font-size: 15px; }
.home-hero__primary:hover { color: var(--paper); background: var(--signal-ink); }
.home-hero__secondary { min-height: 44px; color: var(--ink); font-size: 15px; }
.home-hero__slide-next {
  position: absolute;
  z-index: 5;
  top: 50%;
  right: clamp(18px, 2vw, 36px);
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  padding: 0;
  color: var(--paper);
  background: var(--clinical);
  border: 0;
  border-radius: 2px;
  box-shadow: 0 3px 0 rgba(16,42,67,.18);
  cursor: pointer;
  font-size: 22px;
  transform: translateY(-50%);
}
.home-hero__slide-next:hover { background: var(--signal-ink); }
.home-hero__metrics { background: var(--bone); border-top: 1px solid var(--line); }
.home-hero__fact-strip { width: min(calc(100% - (2 * var(--page-gutter))), 1180px); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-inline: auto; }
.home-hero__fact { min-width: 0; min-height: 100px; display: flex; flex-direction: column; justify-content: center; gap: 4px; padding: 10px 18px; border-left: 1px solid var(--line); }
.home-hero__fact:first-child { padding-left: 0; border-left: 0; }
.home-hero__fact strong { color: var(--ink); font-size: clamp(24px, 2vw, 31px); font-weight: 400; line-height: 1.1; }
.home-hero__fact span { max-width: 26ch; color: var(--ink-2); font-size: 12px; line-height: 1.45; }

@media (max-width: 760px) {
  .utility-bar { display: none; }
  .site-header { height: var(--header-height); }
  .header-inner { width: 100%; height: var(--header-height); padding-inline: var(--page-gutter); }
  .nav-link .nav-index { display: inline; }
  .home-hero.section-shell--none { height: auto; min-height: 0; overflow: hidden; }
  .home-hero__container { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; height: auto; padding: 32px var(--page-gutter) 0; }
  .home-hero__copy { position: relative; top: auto; left: auto; width: 100%; max-width: 620px; transform: none; }
  .home-hero__title { max-width: 12ch; font-size: clamp(40px, 9vw, 58px); }
  .home-hero__intro { margin-top: 16px; font-size: 16px; }
  .home-hero__actions { gap: 10px 18px; margin-top: 20px; }
  .home-hero__primary { min-height: 48px; padding-inline: 14px; font-size: 14px; }
  .home-hero__photo-area { position: relative; inset: auto; grid-row: 2; width: calc(100% + (2 * var(--page-gutter))); height: auto; aspect-ratio: 16 / 9; margin-inline: calc(-1 * var(--page-gutter)); }
  .practice-carousel__stage::after { background: linear-gradient(90deg, rgba(234,243,239,.25), transparent 28%); }
  .home-hero__slide-next { top: auto; right: 12px; bottom: 12px; width: 44px; height: 44px; transform: none; }
  .home-hero__fact-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-hero__fact { min-height: 84px; padding: 12px; border-bottom: 1px solid var(--line); }
  .home-hero__fact:nth-child(odd) { padding-left: 0; border-left: 0; }
  .home-hero__fact:nth-last-child(-n + 2) { border-bottom: 0; }
  .home-hero__fact strong { font-size: 23px; }
}

@media (max-width: 390px) {
  .home-hero__container { padding-top: 26px; }
  .home-hero__title { font-size: clamp(36px, 9vw, 44px); }
  .home-hero__fact span { font-size: 11px; }
}
html[data-reduced-motion="true"] .care-diagram__connections path { stroke-dashoffset: 0; }
html[data-reduced-motion="true"] .visit-timeline__steps::after { transform: none; }
html[data-reduced-motion="true"] .home-doctor:hover,
html[data-reduced-motion="true"] .service-card:hover { transform: none; }

/* Shared layout and interaction polish. */
:root { --section-space: clamp(64px, 8vw, 112px); }
.container { width: min(calc(100% - (2 * var(--gutter))), var(--content-width)); margin-inline: auto; padding-inline: 0; }
.section-shell--standard { padding-block: var(--section-space); }
.eyebrow, .footer-label, .contact-page__details-label { font-size: 12px; letter-spacing: .09em; }
h1[tabindex="-1"]:focus { outline: none; }

/* Single shared primary CTA button with compact (header) and regular (hero) variants. */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--paper);
  background: var(--clinical);
  border: 1px solid var(--clinical);
  border-radius: var(--radius-control);
  box-shadow: none;
  font-weight: 600;
  letter-spacing: 0.005em;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-micro) ease, border-color var(--duration-micro) ease;
}
.btn-primary:hover {
  color: var(--paper);
  background: var(--clinical-hover);
  border-color: var(--clinical-hover);
}
.btn-primary--compact {
  min-height: 44px;
  padding: 0 18px;
  font-size: 14px;
  line-height: 1.2;
}
.home-hero__actions > .btn-primary--regular,
.btn-primary--regular {
  min-height: 54px;
  padding: 0 28px;
  font-size: 16px;
  line-height: 1.2;
}
.cta-icon {
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
}

/* Header, utility bar, and navigation aligned on the shared container. */
.utility-bar {
  height: 32px;
  min-height: 32px;
  display: flex;
  align-items: center;
  padding: 0;
  background: var(--bone);
  border-bottom: 1px solid var(--line);
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 500;
}
.utility-bar__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;
}
.utility-bar__inner a {
  min-height: 32px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--signal-ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgba(149, 69, 51, 0.35);
  text-underline-offset: 3px;
}
.utility-bar__inner a:hover {
  text-decoration-color: currentColor;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-height);
  color: var(--ink);
  background: var(--bone);
  border-bottom: 1px solid var(--line);
  transform: none;
  transition: background-color var(--duration-ui) ease, border-color var(--duration-ui) ease;
}
.site-header.is-hidden:not(.menu-open) { transform: none; }
.site-header.is-inverted,
.site-header.menu-open {
  color: var(--ink);
  background: var(--bone);
  border-color: var(--line);
}
.site-header.is-compact .utility-bar { display: none; }
.site-header.is-compact .header-inner,
.header-inner {
  width: min(calc(100% - (2 * var(--gutter))), var(--content-width));
  height: var(--header-height);
  margin-inline: auto;
  padding-inline: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.wordmark {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  flex: 0 0 auto;
  color: inherit;
  text-decoration: none;
}
.site-header.menu-open .wordmark { color: var(--ink); }
.wordmark-logo {
  display: block;
  width: auto;
  height: 42px;
  padding: 0;
  background: transparent;
}
.site-footer .wordmark-logo {
  height: 44px;
  width: auto;
}
.wordmark-sub {
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: 0.01em;
  opacity: 1;
}

.primary-nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 28px;
  flex: 1 1 auto;
  min-width: 0;
}
.primary-nav__links {
  display: flex;
  align-items: center;
  gap: 32px;
}
.primary-nav__actions {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 0 0 auto;
}
.nav-link {
  position: relative;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}
.nav-link.is-active {
  color: var(--signal-ink);
  font-weight: 500;
}
.site-header .nav-index,
.site-header.menu-open .nav-index {
  color: var(--signal-ink);
  font-size: 11px;
  font-weight: 500;
}
.nav-link::after {
  position: absolute;
  right: 0;
  bottom: 6px;
  left: 0;
  height: 2px;
  content: '';
  background: var(--signal-ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--duration-micro) var(--ease-precise);
}
.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}
.site-header .header-phone {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: 4px;
  white-space: nowrap;
}
.site-header .header-phone:hover {
  color: var(--clinical);
  text-decoration-color: var(--clinical);
}
.header-phone__icon {
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  color: var(--clinical);
}

/* Hero grid, typography, CTAs, image frame, and carousel controls. */
.home-hero.section-shell--none {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
  min-height: 0;
  padding: 0;
  overflow: visible;
  background: var(--bone);
}
.home-hero__container {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  column-gap: clamp(32px, 4vw, 64px);
  row-gap: 28px;
  align-items: center;
  align-content: center;
  width: min(calc(100% - (2 * var(--gutter))), var(--content-width));
  height: auto;
  min-height: clamp(560px, 78vh, 720px);
  margin-inline: auto;
  padding-block: clamp(24px, 3.5vw, 48px);
  padding-inline: 0;
  pointer-events: auto;
}
.home-hero__copy {
  position: static;
  grid-column: 1;
  grid-row: 1;
  width: 100%;
  max-width: none;
  min-width: 0;
  margin: 0;
  padding: 0;
  transform: none;
  text-align: left;
}
.home-hero__copy > .eyebrow {
  margin: 0 0 14px;
  color: var(--signal-ink);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}
.home-hero__title {
  width: auto;
  max-width: none;
  margin: 0;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: var(--type-h1);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.home-hero__title > span { display: block; }
.home-hero__title > span:nth-child(2) { white-space: normal; }
.home-hero__title em {
  color: var(--signal-ink);
  font-size: inherit;
  font-weight: inherit;
  font-style: italic;
  white-space: nowrap;
}
.home-hero__intro {
  max-width: 52ch;
  margin: 18px 0 0;
  color: var(--ink-2);
  font-size: clamp(18px, 1.15vw, 20px);
  font-weight: 400;
  line-height: 1.6;
}
.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 28px;
}
.home-hero__actions > .home-hero__secondary,
.home-hero__secondary {
  min-height: 54px;
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  text-shadow: none;
}
.home-hero__secondary-inner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2px;
  border-bottom: 1px solid rgba(18, 59, 59, 0.45);
  transition: color var(--duration-micro) ease, border-color var(--duration-micro) ease;
}
.home-hero__secondary:hover .home-hero__secondary-inner {
  color: var(--clinical);
  border-bottom-color: var(--clinical);
}

.practice-carousel {
  display: contents;
}
.home-hero__photo-area.practice-carousel__stage {
  position: relative;
  inset: auto;
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  min-width: 0;
  min-height: 0;
  margin: 0;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: transparent;
  pointer-events: auto;
}
.practice-carousel__stage::after {
  content: none;
}
.practice-carousel__slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
  transition: opacity 500ms var(--ease-precise);
}
.practice-carousel__slide.is-active {
  opacity: 1;
  pointer-events: auto;
}
.practice-carousel__image {
  position: static;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 1;
  mask-image: none;
}
.practice-carousel-controls {
  position: static;
  grid-column: 1;
  grid-row: 2;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin: 0;
  padding: 0;
  background: transparent;
  border: 0;
  transform: none;
}
.practice-carousel-controls > button.practice-carousel-controls__nav,
.practice-carousel-controls > button.practice-carousel-controls__pause {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 50%;
  cursor: pointer;
  transition: color var(--duration-micro) ease, background-color var(--duration-micro) ease, border-color var(--duration-micro) ease;
}
.practice-carousel-controls > button.practice-carousel-controls__nav:hover,
.practice-carousel-controls > button.practice-carousel-controls__pause:hover {
  color: var(--paper);
  background: var(--clinical);
  border-color: var(--clinical);
}
.practice-carousel-controls > button.practice-carousel-controls__pause[aria-pressed="true"] {
  color: var(--paper);
  background: var(--ink);
  border-color: var(--ink);
}
.practice-carousel-controls__icon {
  width: 18px;
  height: 18px;
}
.practice-carousel-controls__dots {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-inline: 2px;
}
.practice-carousel-controls__dots button {
  width: 28px;
  height: 44px;
  min-width: 28px;
  min-height: 44px;
  display: grid;
  place-items: center;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: pointer;
}
.practice-carousel-controls__dots button::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7D9692;
  transition: width var(--duration-micro) var(--ease-precise), background-color var(--duration-micro) ease;
}
.practice-carousel-controls__dots button.is-active::after {
  width: 20px;
  border-radius: 999px;
  background: var(--clinical);
}
.practice-carousel-controls__count {
  margin-left: 4px;
  padding-inline: 0;
  color: var(--ink-2);
  font-family: var(--font-label);
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}
.home-hero__slide-next { display: none; }

/* Stats strip directly below the hero shares the same container. */
.home-hero__metrics {
  background: var(--bone);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.home-hero__fact-strip {
  width: min(calc(100% - (2 * var(--gutter))), var(--content-width));
  margin-inline: auto;
  padding: 6px 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.home-hero__fact {
  min-height: 88px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 12px 20px;
  border-left: 1px solid var(--line);
}
.home-hero__fact:first-child {
  padding-left: 0;
  border-left: 0;
}
.home-hero__fact::after { display: none; }
.home-hero__fact strong {
  color: var(--ink);
  font-weight: 600;
  font-size: clamp(24px, 2vw, 30px);
  line-height: 1.15;
}
.home-hero__fact span {
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.45;
}
.home-hero__photo-index { font-size: 12px; }

.home-specialists { background: var(--bone); }
.home-specialists__list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; border: 0; }
.home-doctor { min-width: 0; min-height: 0; height: 100%; display: flex; flex-direction: column; overflow: hidden; color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-radius: 3px; text-decoration: none; transition: transform 180ms var(--ease-precise), border-color 180ms ease; }
.home-doctor:hover { border-color: var(--clinical); transform: translateY(-2px); }
.home-doctor:focus-visible { outline: 2px solid var(--clinical); outline-offset: 3px; }
.home-doctor__portrait { position: relative; display: block; width: 100%; height: clamp(210px, 22vw, 300px); min-height: 0; flex: 0 0 auto; margin: 0; overflow: hidden; background: #DCE9E6; }
.home-doctor__portrait img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%; filter: none; }
.home-doctor--1 .home-doctor__portrait img { object-position: center 22%; }
.home-doctor--2 .home-doctor__portrait img { object-position: center 20%; }
.home-doctor--3 .home-doctor__portrait img { object-position: center 24%; }
.home-doctor__content { min-width: 0; max-width: none; flex: 1; display: flex; flex-direction: column; padding: clamp(18px, 2vw, 24px); }
.home-doctor__content > .eyebrow { margin: 0 0 8px; color: var(--signal-ink); font-size: 12px; }
.home-doctor__name, .home-doctor__content h3 { min-height: 2.4em; margin: 0; color: var(--ink); font-size: clamp(20px, 1.7vw, 25px); font-weight: 600; line-height: 1.22; letter-spacing: -.025em; overflow-wrap: anywhere; }
.home-doctor__bio { min-height: 0; margin: 12px 0 20px; color: var(--ink-2); font-size: 14px; line-height: 1.55; }
.home-doctor__footer { display: flex; flex-direction: column; align-items: stretch; gap: 8px; margin-top: auto; padding-top: 14px; border-top: 1px solid var(--line); font-size: 13px; }
.home-doctor__hours { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 10px; font-size: 13px; }
.home-doctor__hours strong { color: var(--ink-2); font-weight: 500; }
.home-doctor__hours > span { font-weight: 600; }
.home-doctor__profile-link { min-height: 44px; display: inline-flex; align-items: center; justify-content: space-between; color: var(--signal-ink); font-size: 14px; font-weight: 600; }

.service-card { min-height: 340px; position: relative; color: var(--ink); text-decoration: none; }
.service-card:focus-visible { outline: 2px solid var(--clinical); outline-offset: 3px; }
.service-card__top > svg { width: 44px; height: 44px; padding: 10px; background: var(--bone); }
.service-card__number, .service-card__lead small { font-size: 12px; }
.service-card h3 { min-height: 2.4em; margin: 20px 0 18px; font-size: var(--type-h3); }
.service-card__chips { min-height: 42px; display: flex; flex-wrap: wrap; align-content: flex-start; gap: 6px; margin-top: 14px; }
.service-card__chips span { max-width: 100%; color: var(--ink-2); font-size: 12px; line-height: 1.4; }
.service-card__link { min-height: 44px; }

.visit-timeline__steps { position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; }
.visit-timeline__steps::before { position: absolute; top: 22px; right: 0; left: 0; height: 1px; background: var(--line); content: ''; }
.visit-timeline__step { position: relative; min-width: 0; display: block; padding-top: 54px; }
.visit-timeline__number { position: absolute; top: 0; left: 0; width: 44px; height: 44px; display: grid; place-items: center; color: var(--paper); background: var(--clinical); border: 4px solid var(--bone); border-radius: 50%; font-size: 12px; font-weight: 600; }
.visit-timeline__step h3 { margin: 0 0 7px; font-size: 20px; font-weight: 600; }
.visit-timeline__step p { max-width: 28ch; margin: 0; color: var(--ink-2); font-size: 14px; line-height: 1.55; }
.faq-split__index { font-size: 12px; }

.faq-split__answer { display: grid; grid-template-rows: 0fr; overflow: hidden; transition: grid-template-rows 280ms var(--ease-precise); }
.faq-split__item.is-open .faq-split__answer { grid-template-rows: 1fr; }
.faq-split__answer > div { min-height: 0; overflow: hidden; }
.faq-split__answer p { margin: 0; padding: 0 52px 18px 42px; color: var(--ink-2); font-size: 16px; line-height: 1.65; }
.faq-split__item h3 button > i { position: relative; width: 24px; height: 24px; display: block; transform: none; }
.faq-split__item h3 button > i::before, .faq-split__item h3 button > i::after { position: absolute; top: 11px; left: 5px; width: 14px; height: 2px; background: var(--signal-ink); content: ''; transition: opacity 150ms ease; }
.faq-split__item h3 button > i::after { transform: rotate(90deg); }
.faq-split__item.is-open h3 button > i::after { opacity: 0; transform: none; }

.appointment-card { align-items: stretch; }
.appointment-card__info, .appointment-card__form-wrap { min-width: 0; }
.appointment-card__info { display: flex; flex-direction: column; justify-content: center; }
.appointment-card__form-wrap { display: flex; align-items: center; padding: clamp(24px, 4vw, 52px); }
.quick-request { width: 100%; padding: 0; border: 0; border-radius: 0; }
.quick-request__heading > p:last-child { font-size: 13px; }
.quick-request__fields { gap: 16px; }
.quick-request__field label { font-size: 14px; }
.quick-request__field label small { font-size: 12px; }
.quick-request__field input, .quick-request__field select { min-height: 48px; padding: 10px 12px; font-size: 15px; background-color: var(--paper); }
.quick-request__field select, .contact-page__field select { appearance: none; padding-right: 38px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='m3 6 5 5 5-5' fill='none' stroke='%23123B3B' stroke-width='1.5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; }
.quick-request__field input:focus, .quick-request__field select:focus { outline: 2px solid var(--clinical); outline-offset: 2px; }
.quick-request__consent { align-items: flex-start; font-size: 14px; }
.quick-request__consent a { color: var(--signal-ink); text-underline-offset: 3px; }
.quick-request__error { font-size: 12px; }

.visit-us { padding-inline: var(--page-gutter); background: var(--bone); }
.visit-us.section-shell--standard { padding-block: clamp(56px, 6vw, 80px); }
.visit-us > .container { width: min(100%, var(--content-width)); margin-inline: auto; padding-inline: 0; }
.visit-us__heading { margin-bottom: clamp(24px, 3vw, 38px); }
.visit-us__heading h2 { max-width: 16ch; font-size: var(--type-h2); font-weight: 600; line-height: 1.15; }
.visit-us__heading .section-heading__aside > p { max-width: 52ch; margin: 0; font-size: 17px; line-height: 1.6; }
.visit-us__layout { grid-template-columns: minmax(0, 1.12fr) minmax(320px, .88fr); align-items: stretch; gap: clamp(20px, 2.4vw, 32px); }
.clinic-map-dashboard { position: relative; inset: auto; width: 100%; height: auto; min-height: clamp(430px, 41vw, 560px); overflow: hidden; background: #DCE9E6; border: 1px solid var(--line); border-radius: 3px; }
.clinic-map-dashboard__map { position: absolute; inset: 0; display: block; width: 100%; height: 100%; border: 0; filter: saturate(.74) contrast(1.01); }
.visit-us__details { min-width: 0; height: auto; min-height: 100%; display: flex; flex-direction: column; gap: 16px; padding: clamp(24px, 3vw, 40px); background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--signal); border-radius: 3px; }
.visit-us__details .eyebrow { margin: 0; color: var(--signal-ink); }
.visit-us__details h3 { max-width: 24ch; margin: 0; font-size: clamp(24px, 2.2vw, 30px); line-height: 1.2; font-weight: 600; overflow-wrap: anywhere; }
.visit-us__details address { color: var(--ink-2); font-size: 17px; line-height: 1.6; font-style: normal; }
.visit-us__hours { margin: 0; padding-block: 14px; border-block: 1px solid var(--line); }
.visit-us__hours dt { margin-bottom: 4px; color: var(--ink-2); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; }
.visit-us__hours dd { margin: 0; color: var(--ink); font-size: 16px; line-height: 1.5; }
.visit-us__contact-links { display: grid; gap: 2px; }
.visit-us__contact-links a { min-height: 44px; display: flex; align-items: center; color: var(--ink); font-size: 16px; overflow-wrap: anywhere; text-underline-offset: 3px; }
.visit-us__directions { margin-top: auto; }

.footer-top.container { grid-template-columns: minmax(190px, 1.15fr) repeat(3, minmax(130px, .9fr)) minmax(190px, 1.1fr); }
.footer-bottom.container { margin-top: 0; }
.footer-motion { justify-self: center; }
.footer-bottom__links > a { font-size: 14px; }
.motion-preference-state, .footer-column .footer-label { font-size: 12px; }
.contact-page { padding-top: clamp(56px, 7vw, 88px); padding-bottom: var(--section-space); }
.contact-page__heading { max-width: none; width: 100%; margin-bottom: 38px; }
.contact-page__heading h1 { font-size: var(--type-h1); line-height: 1.08; }
.contact-page__layout { gap: clamp(28px, 4vw, 64px); padding-top: 26px; }
.contact-page__field { font-size: 14px; }
.contact-page__field > span small { font-size: 12px; }
.contact-page__field input, .contact-page__field select { min-height: 48px; font: inherit; font-size: 15px; }
.contact-page__field textarea { font: inherit; font-size: 15px; }
.contact-page__details { align-self: stretch; min-width: 0; padding: clamp(22px, 3vw, 36px); border: 1px solid var(--line); border-top: 3px solid var(--signal); border-radius: 3px; }
.contact-page__hours-row { font-size: 14px; }
.contact-page__hours-row span:last-child { font-size: 13px; }
.open-chip { min-height: 40px; display: inline-flex; flex-wrap: wrap; align-items: center; gap: 7px; padding: 6px 10px; border: 1px solid var(--line); color: var(--ink); font-size: 13px; line-height: 1.35; }
.open-chip > span:first-child { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 50%; background: var(--signal); }
.open-chip.is-open > span:first-child { background: var(--clinical); }
.open-chip > span:last-child { color: var(--ink-2); }
.floating-whatsapp { right: max(18px, env(safe-area-inset-right)); bottom: max(18px, env(safe-area-inset-bottom)); width: 52px; height: 52px; min-height: 52px; justify-content: center; padding: 0; border-radius: 50%; }
.floating-whatsapp svg { width: 23px; height: 23px; }
.floating-whatsapp:focus-visible { outline: 2px solid var(--signal-ink); outline-offset: 3px; }

@media (max-width: 1120px) {
  .primary-nav { gap: 18px; }
  .primary-nav__links { gap: 20px; }
  .primary-nav__actions { gap: 14px; }
}
@media (max-width: 1024px) {
  .home-hero__container {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
    gap: 24px;
    padding-block: 36px;
  }
  .home-hero__copy {
    grid-column: 1;
    grid-row: 1;
    max-width: 680px;
  }
  .home-hero__photo-area.practice-carousel__stage {
    grid-column: 1;
    grid-row: 2;
    width: min(100%, 560px);
    aspect-ratio: 4 / 3;
    max-height: 420px;
  }
  .practice-carousel__image {
    object-fit: cover;
    object-position: right center;
  }
  .practice-carousel-controls {
    grid-column: 1;
    grid-row: 3;
  }
}
@media (max-width: 1020px) {
  .home-specialists__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-doctor:last-child { grid-column: 1 / -1; }
  .home-doctor:last-child .home-doctor__portrait { height: clamp(210px, 30vw, 300px); }
  .footer-top.container { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-brand { grid-column: 1 / -1; }
  .footer-motion { justify-self: start; }
}
@media (max-width: 900px) {
  .utility-bar { display: none; }
  .menu-toggle {
    z-index: 110;
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 0 12px;
    color: var(--ink);
    background: transparent;
    border: 1px solid var(--line);
    border-radius: var(--radius-control);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
  .primary-nav {
    position: fixed;
    z-index: 101;
    inset: var(--header-height) 0 0;
    width: 100%;
    height: calc(100dvh - var(--header-height));
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: 24px var(--gutter) 110px;
    overflow-y: auto;
    color: var(--bone);
    background: var(--night);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity var(--duration-micro) ease, visibility var(--duration-micro) ease;
  }
  .primary-nav.is-open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }
  .primary-nav__links {
    display: contents;
  }
  .primary-nav__actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-top: 24px;
  }
  .primary-nav .nav-link {
    min-height: 60px;
    gap: 14px;
    color: var(--bone);
    border-bottom: 1px solid rgba(234, 243, 239, 0.2);
    font-family: var(--font-display);
    font-size: clamp(26px, 6vw, 38px);
    font-weight: 500;
    letter-spacing: -0.02em;
  }
  .primary-nav .nav-link::after { display: none; }
  .primary-nav .nav-index { color: var(--signal-on-dark); font-size: 12px; }
  .primary-nav .header-phone { color: var(--bone); text-decoration-color: rgba(234, 243, 239, 0.45); }
  .primary-nav .header-phone__icon { color: var(--signal-on-dark); }
  .visit-us__layout { grid-template-columns: minmax(0, 1fr); }
  .clinic-map-dashboard { min-height: clamp(320px, 58vw, 480px); }
  .visit-us__details { min-height: 0; }
}
@media (max-width: 760px) {
  .home-hero__fact-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .home-hero__fact { min-height: 80px; padding: 12px; border-bottom: 1px solid var(--line); }
  .home-hero__fact:nth-child(odd) { padding-left: 0; border-left: 0; }
  .home-hero__fact:nth-last-child(-n + 2) { border-bottom: 0; }
  .home-hero__fact span { font-size: 13px; }
  .home-specialists__list { grid-template-columns: minmax(0, 1fr); }
  .home-doctor, .home-doctor:last-child { grid-column: auto; display: grid; grid-template-columns: 112px minmax(0, 1fr); align-items: stretch; }
  .home-doctor__portrait, .home-doctor:last-child .home-doctor__portrait { width: 112px; height: 100%; min-height: 190px; }
  .home-doctor__content { padding: 16px; }
  .home-doctor__name, .home-doctor__content h3 { min-height: 0; font-size: clamp(18px, 4vw, 22px); }
  .home-doctor__bio { margin: 9px 0 14px; font-size: 13px; }
  .home-doctor__footer { gap: 4px; padding-top: 10px; }
  .home-doctor__hours { flex-direction: column; font-size: 12px; }
  .home-doctor__profile-link { min-height: 38px; }
  .home-services__grid { grid-template-columns: minmax(0, 1fr); }
  .service-card { min-height: 0; }
  .visit-timeline__steps { grid-template-columns: minmax(0, 1fr); gap: 0; padding-left: 16px; }
  .visit-timeline__steps::before { top: 22px; bottom: 22px; left: 37px; width: 1px; height: auto; }
  .visit-timeline__step { display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 14px; padding: 0 0 24px; }
  .visit-timeline__number { position: relative; grid-row: span 2; }
  .visit-timeline__step h3 { align-self: end; margin: 0 0 4px; }
  .visit-timeline__step p { max-width: 48ch; }
  .faq-split__answer p { padding: 0 16px 18px 38px; }
  .appointment-card { grid-template-columns: minmax(0, 1fr); }
  .appointment-card__info { padding: 28px 22px; }
  .appointment-card__form-wrap { padding: 24px 22px; }
  .quick-request__fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .visit-us__heading { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .visit-us__heading .section-heading__aside { grid-column: 1; grid-row: auto; }
  .visit-us__heading h2 { grid-column: 1; }
  .visit-us__layout { gap: 16px; }
  .clinic-map-dashboard { min-height: 340px; }
  .footer-top.container { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .footer-visit { grid-column: 1 / -1; }
  .footer-bottom.container { grid-template-columns: minmax(0, 1fr); }
  .footer-motion, .footer-bottom__links { grid-column: 1; grid-row: auto; justify-self: start; }
  .mobile-action-bar { display: grid; }
  .floating-whatsapp { display: none; }
}
@media (max-width: 640px) {
  .wordmark-logo { height: 34px; width: auto; }
  .wordmark-sub { max-width: none; font-size: 11px; white-space: normal; overflow: visible; }
  .home-hero__container { gap: 20px; padding-block: 28px 32px; }
  .home-hero__title { font-size: clamp(2.125rem, 1.4rem + 3.2vw, 2.5rem); }
  .home-hero__intro { font-size: 18px; }
  .home-hero__actions { flex-direction: column; align-items: stretch; gap: 12px; margin-top: 24px; }
  .home-hero__actions .btn-primary--regular,
  .home-hero__actions .home-hero__secondary { width: 100%; justify-content: center; }
  .home-hero__photo-area.practice-carousel__stage { width: 100%; aspect-ratio: 16 / 10; max-height: none; }
  .practice-carousel-controls { width: 100%; justify-content: flex-start; gap: 6px; }
}
@media (max-width: 520px) {
  .home-doctor, .home-doctor:last-child { grid-template-columns: 96px minmax(0, 1fr); }
  .home-doctor__portrait, .home-doctor:last-child .home-doctor__portrait { width: 96px; min-height: 184px; }
  .home-doctor__content { padding: 13px; }
  .home-doctor__content > .eyebrow { font-size: 11px; }
  .home-doctor__hours { font-size: 11px; }
  .quick-request__fields { grid-template-columns: minmax(0, 1fr); }
  .visit-us__details { padding: 22px; }
  .clinic-map-dashboard { min-height: 300px; }
}
@media (prefers-reduced-motion: reduce) {
  .practice-carousel__slide, .practice-carousel__image, .home-doctor, .service-card__media img, .faq-split__answer, .faq-split__item h3 button > i::after { transition-duration: 150ms; }
  .home-doctor:hover, .service-card:hover .service-card__media img { transform: none; }
}
html[data-reduced-motion="true"] .practice-carousel__slide,
html[data-reduced-motion="true"] .practice-carousel__image,
html[data-reduced-motion="true"] .service-card__media img { transition-duration: 150ms; }
html[data-reduced-motion="true"] .service-card:hover .service-card__media img { transform: none; }

/* Service programme imagery across home cards, /services, and /services/:slug. */
.service-card__media {
  width: 100%;
  aspect-ratio: 16 / 10;
  margin: 0 0 18px;
  overflow: hidden;
  border-radius: var(--radius-control);
  background: var(--bone);
}
.service-card__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transition: transform var(--duration-ui) var(--ease-precise);
}
.service-card:hover .service-card__media img {
  transform: scale(1.02);
}
.service-category__media {
  width: 100%;
  aspect-ratio: 16 / 10;
  max-height: 380px;
  margin: 22px 0 0;
  overflow: hidden;
  border-radius: var(--radius-control);
  background: var(--bone);
}
.service-category__media img,
.service-detail-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
.service-detail-layout {
  grid-template-columns: minmax(260px, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: start;
}
.service-detail-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius-control);
  background: var(--bone);
}
.services-page.editorial-page {
  padding-top: clamp(32px, 4.5vw, 56px);
}
.editorial-intro h1 {
  max-width: 18ch;
  margin: 14px 0 16px;
  font-size: clamp(2.125rem, 1.4rem + 2.4vw, 3.25rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.08;
  text-wrap: balance;
}
.editorial-intro--split {
  max-width: none;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(24px, 4.5vw, 60px);
  align-items: center;
  padding-bottom: clamp(36px, 5vw, 56px);
}
.editorial-intro__copy {
  min-width: 0;
}
.editorial-intro__copy > p:last-child {
  max-width: 52ch;
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(17px, 1.15vw, 19px);
  line-height: 1.6;
}
.editorial-intro__media {
  width: 100%;
  aspect-ratio: 16 / 10;
  margin: 0;
  overflow: hidden;
  border-radius: 6px;
  background: var(--bone);
}
.editorial-intro__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
@media (max-width: 900px) {
  .editorial-intro--split {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .service-detail-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Individual surgery and case items on /services with dedicated 16:10 imagery. */
.procedure-list li {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 18px 24px;
  align-items: center;
  padding: 24px 0;
}
.procedure-list__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--radius-control);
  background: var(--bone);
}
.procedure-list__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transition: transform var(--duration-ui) var(--ease-precise);
}
.procedure-list li:hover .procedure-list__media img {
  transform: scale(1.02);
}
.procedure-list__body {
  min-width: 0;
}
.procedure-list__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}
.procedure-list__number,
.procedure-list__region {
  font-size: 11px;
  letter-spacing: 0.06em;
}
.procedure-list__body h3 {
  margin: 0 0 8px;
  font-size: clamp(20px, 2vw, 24px);
  font-weight: 600;
  line-height: 1.25;
}
.procedure-list__body h3 a {
  color: var(--ink);
  text-decoration: none;
}
.procedure-list__body h3 a:hover {
  color: var(--clinical);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.procedure-list__body p {
  max-width: 60ch;
  margin: 0;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.6;
}
@media (max-width: 700px) {
  .procedure-list li {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    padding: 20px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .procedure-list__media img { transition-duration: 150ms; }
  .procedure-list li:hover .procedure-list__media img { transform: none; }
}
html[data-reduced-motion="true"] .procedure-list__media img { transition-duration: 150ms; }
html[data-reduced-motion="true"] .procedure-list li:hover .procedure-list__media img { transform: none; }
```

## `src/vite-env.d.ts`

```ts
/// <reference types="vite/client" />
```

## `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        bone: 'var(--bone)',
        paper: 'var(--paper)',
        line: 'var(--line)',
        signal: 'var(--signal)',
        'signal-ink': 'var(--signal-ink)',
        clinical: 'var(--clinical)',
        night: 'var(--night)',
      },
      fontFamily: {
        display: ['Fraunces', 'Source Serif 4', 'Georgia', 'serif'],
        sans: ['IBM Plex Sans', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
```

## `tools/prepare-brand-assets.py`

```python
from PIL import Image
import numpy as np
from pathlib import Path

source = Image.open('logo rela.jpeg').convert('RGB')
pixels = np.asarray(source).astype(np.float32)
targets = np.array([[0, 120, 120], [195, 96, 75]], dtype=np.float32)
distance_teal = np.sum((pixels - targets[0]) ** 2, axis=2)
distance_terracotta = np.sum((pixels - targets[1]) ** 2, axis=2)
choose_teal = distance_teal <= distance_terracotta
target_pixels = np.where(choose_teal[:, :, None], targets[0], targets[1])
vectors = 255.0 - target_pixels
alpha = np.clip(np.sum((255.0 - pixels) * vectors, axis=2) / np.sum(vectors ** 2, axis=2), 0, 1)
white_background = (pixels.mean(axis=2) > 248) & (pixels.min(axis=2) > 241)
alpha[(alpha < 0.12) | white_background] = 0
rgba_array = np.dstack((np.round(target_pixels).astype(np.uint8), np.round(alpha * 255).astype(np.uint8)))
rgba = Image.fromarray(rgba_array)
box = rgba.getchannel('A').getbbox()
print('logo bbox:', box)
left, top, right, bottom = box
pad = 8
logo = rgba.crop((max(0, left - pad), max(0, top - pad), min(rgba.width, right + pad), min(rgba.height, bottom + pad)))
Path('src/assets/brand').mkdir(parents=True, exist_ok=True)
logo.save('src/assets/brand/ortho3trio-logo.png', optimize=True)

dark_pixels = np.asarray(logo).copy()
dark_pixels[np.all(dark_pixels[:, :, :3] == [0, 120, 120], axis=2), :3] = [105, 201, 194]
dark_pixels[np.all(dark_pixels[:, :, :3] == [195, 96, 75], axis=2), :3] = [240, 176, 160]
Image.fromarray(dark_pixels).save('src/assets/brand/ortho3trio-logo-on-dark.png', optimize=True)

mark = rgba.crop((650, 535, 810, 790))
mark_box = mark.getchannel('A').getbbox()
print('mark bbox:', mark_box)
if mark_box:
    mark = mark.crop((max(0, mark_box[0] - 6), max(0, mark_box[1] - 6), min(mark.width, mark_box[2] + 6), min(mark.height, mark_box[3] + 6)))
Path('public').mkdir(exist_ok=True)
mark.thumbnail((92, 112), Image.Resampling.LANCZOS)
favicon = Image.new('RGBA', (128, 128), (255, 255, 255, 255))
favicon.alpha_composite(mark, ((128 - mark.width) // 2, (128 - mark.height) // 2))
favicon.save('public/favicon.png', optimize=True)

icon = Image.new('RGBA', (180, 180), (255, 255, 255, 255))
mark.thumbnail((132, 132), Image.Resampling.LANCZOS)
icon.alpha_composite(mark, ((180 - mark.width) // 2, (180 - mark.height) // 2))
icon.save('public/apple-touch-icon.png', optimize=True)
print('created:', logo.size, 'favicon:', mark.size)
```

## `tools/prepare-landing-banners.py`

```python
from pathlib import Path
from PIL import Image

out_dir = Path('public/images/landing')
out_dir.mkdir(parents=True, exist_ok=True)

sources = [
    ('Rela Institute Ortho3trio Medical Banner.png', 'team-banner.webp', None),
    ('Modern Orthopaedic Joint Pain Banner.png', 'joint-pain-banner.webp', None),
    ('Orthopaedic Knee Examination Banner.png', 'knee-examination-banner.webp', None),
]

for source, filename, box in sources:
    image = Image.open(source).convert('RGB')
    if box is not None:
        image = image.crop(box)
    image = image.resize((1600, 900), Image.Resampling.LANCZOS)
    image.save(out_dir / filename, 'WEBP', quality=87, method=6)
    print(f'created {out_dir / filename}: {image.size}')
```

## `tsconfig.app.json`

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

## `tsconfig.json`

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" }
  ]
}
```
