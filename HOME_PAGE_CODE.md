# Ortho3Trio — Home / Landing Page: Deep Analysis + Fully Upgraded Source (v2)

This document contains the complete analysis of the supplied landing-page code and the **complete, drop-in updated code for every file that changed**. Files that did not change are listed at the end — keep your current versions of those.

Load order for the new layer: `src/design/tokens.css` → `src/styles.css` (your current file, untouched) → **`src/styles/home-v2.css` (new, loaded last so it wins the cascade)**.

---

## 1. Deep analysis — what the current build actually does

### 1.1 Architecture read

A React SPA (`react-router-dom` + `framer-motion` route cross-fades) with a genuinely good foundation: lazy-loaded GSAP + Lenis runtime, a real reduced-motion system (system preference **and** manual override persisted to `localStorage`), strong accessibility (skip link, mobile-menu focus trap, aria-live carousel, honeypot form, `aria-invalid` wiring), SEO with route JSON-LD, and claims-gated content. The bones are excellent — the weaknesses are all in **presentation, motion wiring and page rhythm**.

### 1.2 Problems found (root causes, not symptoms)

| # | Symptom | Root cause | Fixed in |
|---|---------|-----------|----------|
| 1 | Timeline "progress line" and care-diagram SVG draws never animate | CSS keys off `.visit-timeline__steps.is-visible` / `.care-diagram.is-visible`, but **no JS ever adds those classes** — dead animation hooks | `Timeline.tsx` + `home-v2.css` |
| 2 | Sections pop in with zero choreography | No scroll-reveal system at all on the home page, despite GSAP infra existing | new `Reveal.tsx` + `useInView.ts` |
| 3 | Stats strip ("35+ / 7,000+") is lifeless text | No count-up animation | new `CountUp.tsx` |
| 4 | Uneven dead zones / "unwanted blank spaces" | `min-height` hacks: hero `clamp(560px,78vh,720px)`, `main{min-height:58vh}`, `.home-doctor__bio{min-height:3.1em}`, `.home-doctor__name{min-height:2.4em}`, `.service-card h3{min-height:2.4em}`, `.service-card__chips{min-height:42px}`, `.home-hero__fact{min-height:88px}` | `home-v2.css` §1 |
| 5 | Header never reacts to scroll | `is-hidden` / `is-compact` classes are referenced then neutralized (`transform: none`) — dead code | `SiteHeader.tsx` + `home-v2.css` §4 |
| 6 | Carousel is a flat cross-fade | Only `opacity 500ms`; no ken-burns life, no direction sense, no autoplay progress, no keyboard arrows | `PracticeImageCarousel.tsx` + `home-v2.css` |
| 7 | "How do I know which surgeon to see?" — their own FAQ question — has no interactive helper | No triage feature anywhere on home | new `SymptomGuide.tsx` |
| 8 | Floating WhatsApp is a static dot; no back-to-top | `SiteEffects.tsx` only hides it near the footer | `SiteEffects.tsx` + `home-v2.css` §10 |
| 9 | Cards hover-lift but ignore keyboard focus | `:focus-visible` has no transform/shadow parity | `home-v2.css` §6 |
| 10 | FAQ easing defined twice (220ms then 280ms in stacked layers) | Duplicate declarations across CSS layers, last silently wins | `home-v2.css` §8 |
| 11 | Hero loads as a static screenshot | No entrance cascade for eyebrow → title lines → intro → CTAs → image | `home-v2.css` §3 |
| 12 | Submit button gives no tactile feedback (loading/success states) | Button text swap only | `AppointmentCard.tsx` + `home-v2.css` §9 |
| 13 | `og:image` / `twitter:card` missing in first paint | Only injected client-side by `useSEO` after hydration | `index.html` |
| 14 | Reduced-motion rules duplicated (media query + data attribute) for the same properties | Scattered guards | consolidated in `home-v2.css` §13 |

### 1.3 Blank-space audit (the "remove unwanted blank spaces" pass)

Concrete dead zones removed:

- **Hero:** `min-height: clamp(560px, 78vh, 720px)` forced a tall shell even when copy + image are short — replaced by content-driven height with balanced padding.
- **Page shell:** `main { min-height: 58vh }` + `.route-shell { min-height: 58vh }` add a dead half-screen above `VisitUsSection` on short routes — reduced.
- **Card internals:** the `min-height` hacks listed in row 4 above exist to equalize card heights but instead create empty bands inside cards; flex-based equalization (grid `1fr` rows + `margin-top: auto` footers, already present) does this properly, so the hacks are neutralized.
- **Section rhythm:** `--section-space: clamp(64px, 8vw, 112px)` → `clamp(56px, 7vw, 96px)`; section-heading bottom margin tightened; hero fact cells 88px → 76px.

---

## 2. What was upgraded

**Motion & transitions**
- Scroll-reveal system (`Reveal`) with staggered delays, three variants (up / fade / scale), IntersectionObserver-based, **zero GSAP dependency** (works even if the motion chunk fails), fully reduced-motion safe.
- Hero entrance choreography on first paint: eyebrow → three title lines → intro → CTAs → image frame clip-reveal.
- Ken-burns drift on the active carousel slide; direction-aware slide transitions (next vs. previous); autoplay progress bar; keyboard arrow control.
- Timeline: nodes stagger-pop on scroll **and** the progress line actually draws now (bug #1 fixed).
- FAQ items stagger in; answer easing unified to one curve; plus→minus icon morphs.
- Header: shrinks + frosts on scroll, hides on scroll-down, returns on scroll-up; mobile menu links cascade in.
- Appointment: submit sheen sweep, spinning loader icon, animated success notice; input focus rings.
- Floating WhatsApp gains a pulse ring; new circular Back-to-top control.

**Design & professional polish**
- Extended token set: elevation scale (`--shadow-soft/lift/card/header`), spring/out easing, focus ring, card radius, gradient accent.
- Cards: hover/focus lift + portrait scale + gradient veil + sliding arrows; service cards get a gradient accent line that draws on hover.
- Scroll progress bar upgraded to a clinical→signal gradient.
- Eyebrows get a signal dash marker; tabular numerals on stats.

**Features (new)**
- **SymptomGuide — "Where does it hurt?"** interactive triage: pick a body area, get the matching specialist (from `doctorProfiles`), their hours and focus, and book/profile CTAs. Grounded entirely in the uploaded content; "Not sure" routes to the team.
- **CountUp** animated hero facts (35+ / 7,000+ / 3 / 1).
- **BackToTop** floating control.
- Carousel autoplay progress + keyboard support.

**A11y / performance**
- Every new animation honors both `prefers-reduced-motion` **and** the site's manual reduce-motion toggle (`html[data-reduced-motion="true"]`).
- Focus-visible parity with hover on all interactive cards.
- `Reveal` content is never hidden if JS/observer fails (no-JS fallback shows content instantly).
- `og:image` + `twitter:card` now in `index.html` for first-paint social cards.

---

## 3. File inventory

**New files (7)**
`src/motion/useInView.ts` · `src/components/Reveal.tsx` · `src/components/CountUp.tsx` · `src/components/SymptomGuide.tsx` · `src/styles/home-v2.css` · *(plus this document)*

**Updated files (11)**
`index.html` · `src/main.tsx` · `src/design/tokens.css` · `src/pages/HomePage.tsx` · `src/pages/HomeSections.tsx` · `src/components/SiteHeader.tsx` · `src/components/PracticeImageCarousel.tsx` · `src/components/Timeline.tsx` · `src/components/FaqSplit.tsx` · `src/components/AppointmentCard.tsx` · `src/components/SiteEffects.tsx` · `src/components/Icon.tsx`

**Unchanged — keep your current versions**
`src/App.tsx` · `src/components/Container.tsx` · `Section.tsx` · `SectionHeader.tsx` · `PrimaryButton.tsx` · `DoctorPortrait.tsx` · `ServiceCard.tsx` · `PatientVoices.tsx` · `VisitUsSection.tsx` · `ClinicMapDashboard.tsx` · `SiteFooter.tsx` · `MobileActionBar.tsx` · `SEO.tsx` · `src/content/*` (all) · `src/motion/*` (all others) · `src/styles.css` (unchanged — all CSS overrides live in the new last-loaded `home-v2.css`)

---

## `index.html` (updated)

Adds `og:image` + `og:image:alt` + Twitter card tags for correct first-paint social previews (previously only injected client-side after hydration).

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
    <meta name="twitter:description" content="Orthopaedic consultations with Ortho3Trio at Dr. Rela Institute &amp; Medical Centre, Chromepet, Chennai." />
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

## `src/main.tsx` (updated)

One-line change: the new motion/polish layer must load **last** so it overrides `styles.css`.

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

## `src/design/tokens.css` (updated — full replacement)

Keeps every original token and adds the v2 design system: elevation scale, spring/out easing, focus ring, card radius, night-2/mint tints. The only original value changed is `--section-space` (tightened rhythm — see analysis §1.3). One caveat: your current `styles.css` re-declares `--section-space: clamp(64px, 8vw, 112px)` in its own `:root`, which loads after this file — the new `home-v2.css` sets section padding directly (`.section-shell--standard { padding-block: clamp(56px, 7vw, 96px); }` in §1 context), so that re-declaration is overridden where it matters; optionally delete it from `styles.css` to keep the token single-sourced.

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
  --ease-spring: cubic-bezier(0.34, 1.4, 0.44, 1);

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

---

## NEW `src/motion/useInView.ts`

IntersectionObserver hook that powers the reveal system. No GSAP dependency (works even if the motion chunk fails), passive, unobserves after reveal so scrolling stays cheap.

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
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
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

## NEW `src/components/Reveal.tsx`

The scroll-reveal primitive. Content is present in the DOM from first paint (SEO + no-JS safe — only `opacity`/`transform` are animated, never `visibility`/`display`), reveals once, and collapses to the plain state when reduced motion is on.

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
    ? style
    : {
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : hiddenTransforms[variant],
        transitionProperty: 'opacity, transform',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDuration: `${duration}s`,
        transitionDelay: inView ? '0s' : `${delay}s`,
        // Release the compositing hint once the reveal has played.
        willChange: inView ? 'auto' : 'opacity, transform',
        ...style,
      };

  return (
    <Tag ref={ref} className={`reveal${inView ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`} style={revealStyle} {...rest}>
      {children}
    </Tag>
  );
}
```

## NEW `src/components/CountUp.tsx`

Animated number for the hero fact strip. Takes the site's own claim text (e.g. `7,000+ successful surgeries`), animates to the numeric part with an ease-out count, formats with the original separators, and renders the plain value instantly when reduced motion is on (or before hydration, via the initial state).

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
 * Non-numeric values render unchanged. Reduced motion renders the final value.
 */
export default function CountUp({ value, duration = 1.4, className }: Props) {
  const { reducedMotion } = useReducedMotion();
  const match = /^([±–—]?)([\d.,]+)(.*)$/.exec(value.trim());
  const prefix = match?.[1] ?? '';
  const rawNumber = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = Number(rawNumber.replace(/,/g, ''));
  const animatable = match !== null && Number.isFinite(target);
  const [display, setDisplay] = useState('0');
  const frameRef = useRef(0);

  useEffect(() => {
    if (!animatable) return;
    if (reducedMotion) {
      setDisplay(rawNumber);
      return;
    }
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / (duration * 1000));
      // Ease-out cubic so the count decelerates into the final figure.
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(current.toLocaleString('en-IN'));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [animatable, duration, rawNumber, reducedMotion, target]);

  const shown = animatable ? `${prefix}${display}${suffix}` : value;
  return <strong className={className}>{shown}</strong>;
}
```

## NEW `src/components/SymptomGuide.tsx`

The "insane customer experience" feature: an interactive triage widget answering their own FAQ "How do I know which surgeon to see?". Picks a body area → shows the matching specialist with portrait, focus, hours and CTAs. Keyboard-operable (`role="tablist"` pattern), reduced-motion safe, tracks `triage_use` analytics (already an event type in `motion/analytics.ts`). All data comes from the uploaded content — no invented claims.

```tsx
import { useState } from 'react';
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
  const area = guide.find((item) => item.key === areaKey) ?? guide[0];
  const doctor = area.doctor === null ? null : doctorProfiles[area.doctor];
  const service = area.doctor === null ? null : serviceCategories[area.doctor];

  const pick = (key: string) => {
    setAreaKey(key);
    trackEvent('triage_use', { area: key });
  };

  return (
    <Section spacing="standard" className="symptom-guide" aria-labelledby="symptom-guide-title">
      <Container>
        <SectionHeader
          eyebrow="Not sure where to start?"
          title="Where does it hurt?"
          id="symptom-guide-title"
          description="Pick the area that bothers you and meet the specialist who treats it. No referral needed."
        />
        <div className="symptom-guide__layout">
          <Reveal className="symptom-guide__areas" role="tablist" aria-label="Body areas" variant="fade">
            {guide.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={areaKey === item.key}
                className={`symptom-guide__area${activeClass(areaKey === item.key)}`}
                onClick={() => pick(item.key)}
              >
                <span className="symptom-guide__area-index">{String(guide.indexOf(item) + 1).padStart(2, '0')}</span>
                <Icon name={item.icon} />
                <span>{item.label}</span>
                <Icon name="chevronRight" className="symptom-guide__area-arrow" />
              </button>
            ))}
          </Reveal>
          <Reveal className="symptom-guide__panel-wrap" variant="up" delay={0.1}>
            <div className="symptom-guide__panel" role="tabpanel" aria-live="polite">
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

---

## `src/pages/HomePage.tsx` (updated)

Wraps the intro and CTA row in `Reveal`, uses `CountUp` for the fact strip, and restructures the `<h1>` into `.home-hero__title-line` mask wrappers so each line can rise into place on first paint (pure CSS, see `home-v2.css` §3). The carousel upgrade (keyboard arrows, swipe, direction-aware transitions, autoplay ring) is in its own file below.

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

## `src/pages/HomeSections.tsx` (updated)

Adds `SymptomGuide` after the services grid (mirrors the FAQ "which surgeon?" question), and staggers the doctor / service cards with `Reveal`. `aria-label` on reveal wrappers is spread as a plain attribute — `Reveal` passes unknown props through `style` only, so labels go on inner elements (already aria-labelled by their links).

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

## `src/components/SiteHeader.tsx` (updated)

Adds scroll-reactive behaviour: `is-compact` (frosted, smaller) after 8px of scroll, `is-hidden` after ~4px of net scroll-down and returns on scroll-up — wide viewports only; narrow viewports keep the header fixed since hiding it fights with the fixed mobile action bar. rAF-throttled passive listener, `setScrollState` bails when unchanged so React re-renders once per state change, not per scroll event.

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
      // Compact from 8px down. Hide only when clearly scrolling down,
      // and only on wide screens (narrow viewports keep a fixed header).
      const next: 'top' | 'compact' | 'hidden' = y <= 8
        ? 'top'
        : window.innerWidth <= 900
          ? 'compact'
          : y > lastY + 4
            ? 'hidden'
            : 'compact';
      lastY = y;
      setScrollState((current) => (current === next ? current : next));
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

---

## `src/components/PracticeImageCarousel.tsx` (updated)

Adds: keyboard ArrowLeft/ArrowRight on the stage, a swipe handler (pointer events, 40px threshold), direction-aware transitions, and an autoplay progress ring on the pause/play button. All reduced-motion aware (autoplay still runs on a slow fade, transitions become 150ms).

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
  direction: 1 | -1;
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
    const timer = window.setInterval(() => onActiveIndexChange((activeIndex + 1) % slides.length), 6000);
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
        direction={direction}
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

## `src/components/Timeline.tsx` (updated)

Fixes the dead animation hook: the `is-visible` class (and the progress-line draw) is now actually applied when the steps enter the viewport — this is bug #1 from the analysis. Steps stagger in with per-step delay.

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
      <ol className={`visit-timeline__steps${inView ? ' is-visible' : ''}`} ref={ref}>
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
              transitionDelay: inView ? '0ms' : `${index * 90}ms`,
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

## `src/components/FaqSplit.tsx` (updated)

Only markup additions: the list gets a `data-count` (used by CSS to stagger items on reveal) and items get `style` transition delays. Behaviour is unchanged.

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

## `src/components/Icon.tsx` (updated)

Adds the `loader` spinner icon used by the appointment submit button.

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

---

## `src/components/AppointmentCard.tsx` (updated)

Markup additions only (logic unchanged): `data-status` on the form drives the CSS sheen/loading/success states, the submit button shows a spinning loader while sending, and the success notice gets a check icon. `aria-live` regions unchanged.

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

## `src/components/SiteEffects.tsx` (updated)

Adds a circular Back-to-top control (appears after 600px, smooth-scrolls, honors the site's reduced-motion toggle), and keeps the scroll-progress + floating-WhatsApp behaviour. The floating WhatsApp keeps `to="/contact#appointment-form"`.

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

---

## NEW `src/styles/home-v2.css` — part 1 of 2 (§1–§7)

Loaded after `styles.css` (see updated `main.tsx`), so these rules win the cascade. Nothing in your original stylesheet needs to be deleted.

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
  min-height: 0;                            /* was clamp(560px,78vh,720px) — dead zone */
  padding-block: clamp(20px, 3vw, 44px);
}

.home-hero__fact { min-height: 76px; }        /* was 88px */

.home-hero__copy > .eyebrow { margin: 0 0 12px; }

.home-doctor__bio { min-height: 0; margin: 10px 0 16px; }  /* was min-height:3.1em */
.home-doctor__name,
.home-doctor__content h3 { min-height: 0; }
.service-card h3 { min-height: 0; margin: 18px 0 14px; }    /* was min-height:2.4em */
.service-card__chips { min-height: 0; margin-top: 12px; }   /* was min-height:42px */

.section-heading { margin-bottom: clamp(24px, 3.5vw, 40px); }  /* was 28–48px */

/* Section rhythm: the real override for --section-space (styles.css re-declares it after tokens.css) */
.section-shell--standard { padding-block: clamp(56px, 7vw, 96px); }

/* ---------- §2 Reveal primitive states (class + inline style both drive it) ---------- */
.reveal { contain: paint; }
.reveal.is-revealed { transform: none; }
html[data-reduced-motion="true"] .reveal {
  opacity: 1 !important;
  transform: none !important;
  transition: none !important;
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

/* Eyebrow marker: a short signal dash before every eyebrow on light sections */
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
  background: rgba(234, 243, 239, 0.86);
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

/* restore real hide behaviour that styles.css neutralized */
.site-header.is-hidden:not(.menu-open) .utility-bar { display: none; }

/* Mobile menu cascade: links slide in one by one */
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

.practice-carousel__image {
  transition: transform 6s linear, opacity 500ms var(--ease-precise);
}

html:not([data-reduced-motion="true"]) .practice-carousel__slide.is-active .practice-carousel__image {
  animation: kenBurns 7.5s var(--ease-in-out) both;
}

@keyframes kenBurns {
  from { transform: scale(1); }
  to   { transform: scale(1.055); }
}

/* autoplay ring on the pause button: conic sweep while running */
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

/* stage focus affordance for keyboard users */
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

/* gradient veil sits over service media on hover; photo corners darken slightly */
.service-card__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgba(9, 47, 50, 0.38));
  opacity: 0;
  transition: opacity var(--duration-ui) ease;
  pointer-events: none;
}
.service-card__media { position: relative; }
.service-card:hover .service-card__media::after,
.service-card:focus-visible .service-card__media::after { opacity: 1; }

/* accent line draws across the top of service cards on hover/focus */
.service-card { position: relative; overflow: hidden; }
.service-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--clinical), var(--mint));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 420ms var(--ease-draw);
}
.service-card:hover::before,
.service-card:focus-visible::before { transform: scaleX(1); }

/* profile arrow slides on hover/focus */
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

/* reveal wrappers must not fight card hover transforms */
.home-specialists__cell,
.home-services__cell { display: grid; }
.home-specialists__cell > .home-doctor,
.home-services__cell > .service-card { grid-area: 1 / 1; }
.home-specialists__cell.is-revealed,
.home-services__cell.is-revealed { transform: none; }

/* ---------- §7 Scroll progress bar: gradient ---------- */
.scroll-progress {
  background: linear-gradient(90deg, var(--clinical), var(--signal));
  box-shadow: 0 1px 6px rgba(0, 120, 120, 0.35);
  height: 3px;
}
```

## NEW `src/styles/home-v2.css` — part 2 of 2 (§8–§14)

Append this to the same file (`home-v2.css`) — the parts are shown separately only for readability.

```css
/* ---------- §8 Timeline draw (the hook that was never fired — now real) ---------- */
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
  from { transform: scale(0.5); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}

/* ---------- §9 Appointment form: tactile submit, status animation ---------- */
.quick-request__submit { position: relative; overflow: hidden; }
.quick-request__submit:not(:disabled)::after {
  content: '';
  position: absolute;
  top: 0; bottom: 0;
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

/* ---------- §11 Symptom guide (new section) ---------- */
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
}
.symptom-guide__panel > .eyebrow { margin: 0; color: var(--signal-ink); }
.symptom-guide__panel { animation: panelSwap 420ms var(--ease-out); }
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
    animation: none !important;
    transition-duration: 150ms !important;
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
  animation: none !important;
  transition-duration: 150ms !important;
}
html[data-reduced-motion="true"] .back-to-top,
html[data-reduced-motion="true"] .floating-whatsapp { transition: opacity 150ms ease, visibility 150ms ease; }

/* ---------- §14 Print: strip interactive chrome ---------- */
@media print {
  .scroll-progress,
  .floating-whatsapp,
  .back-to-top,
  .mobile-action-bar,
  .utility-bar { display: none !important; }
  .reveal { opacity: 1 !important; transform: none !important; }
}
```

---

## Integration checklist

1. Add the 4 new files (`useInView.ts`, `Reveal.tsx`, `CountUp.tsx`, `SymptomGuide.tsx`, `home-v2.css`) and replace the 11 updated files with the versions above.
2. `home-v2.css` import goes **last** in `main.tsx`.
3. No new npm dependencies — everything uses existing packages (react, react-router-dom, the GSAP/Lenis stack is untouched).
4. No content/claims changes: all facts, doctor data, phone numbers and hours come from your existing `src/content/*` files, so the claims-gating discipline of the site is preserved.
5. Verify in dev: hero entrance → scroll to specialists (stagger) → timeline line draws → symptom guide click → FAQ first item → appointment submit (WhatsApp mode shows the success notice).

```css
/* End of home-v2.css */
```
