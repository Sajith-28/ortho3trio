# Ortho3Trio hero, header and carousel update

This document contains the complete replacement code for the home hero and the stylesheet that aligns it with the existing header and page container. It keeps the current routes, verified clinic details, supplied banner images and CTA component.

## Files to add or replace

1. Replace `src/components/HeroBanner.tsx` with the complete source below.
2. Add `src/styles/hero-header.css` with the complete stylesheet below.
3. Replace `src/main.tsx` with the complete source below. The new stylesheet is imported after the existing sheets so it can resolve the legacy hero rules.

`src/pages/HomePage.tsx`, `src/components/SiteHeader.tsx`, `src/components/PrimaryButton.tsx`, and `index.html` already provide the required page wrapper, navigation, shared CTA variants, and first-slide preload. The new styles use their existing class names and tokens.

## `src/components/HeroBanner.tsx`

```tsx
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { useMotionRuntime } from '../motion/useMotionRuntime';
import PrimaryButton from './PrimaryButton';
import Icon from './Icon';
import Container from './Container';

const base = `${import.meta.env.BASE_URL}images/landing/`;

type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  headline: readonly ReactNode[];
  intro: string;
  objectPosition: string;
  objectPositionXs: string;
};

const slides: readonly Slide[] = [
  {
    image: 'team-banner.webp',
    alt: 'The three Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre, Chromepet.',
    eyebrow: 'Orthopaedics · Chromepet, Chennai',
    headline: [
      <>Orthopaedic care.</>,
      <>At Ortho3Trio.</>,
    ],
    intro: 'Meet the Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre. Find clinic details and request an appointment.',
    objectPosition: '68% 50%',
    objectPositionXs: '78% 32%',
  },
  {
    image: 'joint-pain-banner.webp',
    alt: 'Spine, shoulder and knee care at the Chromepet clinic.',
    eyebrow: 'Spine · Shoulder · Knee',
    headline: [<>Spine, shoulder</>, <>and knee care.</>],
    intro: 'Find information about spine care, sports injury and joint replacement at the Chromepet clinic.',
    objectPosition: 'center 15%',
    objectPositionXs: 'center 35%',
  },
  {
    image: 'knee-examination-banner.webp',
    alt: 'Sports injury and arthroscopy assessment at Dr. Rela Institute & Medical Centre.',
    eyebrow: 'Sports injury & arthroscopy',
    headline: [<>Sports injury</>, <>and arthroscopy.</>],
    intro: 'Explore the listed services and contact the clinic to discuss appointment options and next steps.',
    objectPosition: 'center 30%',
    objectPositionXs: 'center 40%',
  },
];

const AUTOPLAY_MS = 6000;

export default function HeroBanner() {
  const { reducedMotion } = useReducedMotion();
  const { runtime, ready } = useMotionRuntime();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const shouldAutoPlay = !reducedMotion && !paused && !hovered && !focused;

  const goTo = (index: number) => {
    setActive((current) => (index + slides.length) % slides.length);
  };

  const previous = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, shouldAutoPlay]);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress || !ready || !runtime || reducedMotion) return;

    const tween = runtime.gsap.fromTo(
      progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTOPLAY_MS / 1000,
        ease: 'none',
        paused: !shouldAutoPlay,
        transformOrigin: 'left center',
      },
    );
    return () => tween.kill();
  }, [active, ready, runtime, reducedMotion, shouldAutoPlay]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
      goTo(active + (deltaX < 0 ? 1 : -1));
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previous();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    }
  };

  const handleBlurCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!event.currentTarget.contains(nextTarget)) setFocused(false);
  };

  const slide = slides[active];

  return (
    <>
      <div
        className="home-hero__container container"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={handleBlurCapture}
        onKeyDown={handleKeyDown}
      >
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow">{slide.eyebrow}</p>
          <h1 id="home-hero-title" className="home-hero__title">
            {slide.headline.map((line, index) => (
              <span className="home-hero__title-line" key={index}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="home-hero__intro">{slide.intro}</p>
          <div className="home-hero__actions">
            <PrimaryButton size="regular" className="home-hero__primary" to="/contact">
              Book an appointment
              <Icon name="arrow" className="cta-icon" />
            </PrimaryButton>
            <a className="home-hero__secondary" href="#home-specialists">
              <span className="home-hero__secondary-inner">
                Meet the specialists
                <Icon name="arrowDown" className="cta-icon" />
              </span>
            </a>
          </div>
        </div>

        <div className="home-hero__carousel" role="group" aria-roledescription="carousel" aria-label="Featured care">
          <div
            className="home-hero__photo-area practice-carousel__stage"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { pointerStartRef.current = null; }}
            aria-label="Featured image"
          >
            {slides.map((item, index) => (
              <div
                className={`practice-carousel__slide${index === active ? ' is-active' : ''}`}
                id={`hero-slide-${index}`}
                key={item.image}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${slides.length}`}
                aria-hidden={index !== active}
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${base}${item.image.replace('.webp', '-800.webp')} 800w, ${base}${item.image.replace('.webp', '-1200.webp')} 1200w, ${base}${item.image} 1600w`}
                    sizes="(max-width: 1024px) calc(100vw - 2rem), 44vw"
                  />
                  <img
                    className={`practice-carousel__image practice-carousel__image--${index + 1}`}
                    src={`${base}${item.image}`}
                    srcSet={`${base}${item.image.replace('.webp', '-800.webp')} 800w, ${base}${item.image.replace('.webp', '-1200.webp')} 1200w, ${base}${item.image} 1600w`}
                    sizes="(max-width: 1024px) calc(100vw - 2rem), 44vw"
                    width="1600"
                    height="900"
                    style={{
                      '--hero-image-position': item.objectPosition,
                      '--hero-image-position-mobile': item.objectPositionXs,
                    } as CSSProperties}
                    alt={index === active ? item.alt : ''}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              </div>
            ))}
          </div>

          <div className="home-hero__controls" aria-label="Carousel controls">
            <button className="practice-carousel-controls__nav" type="button" onClick={previous} aria-label="Previous slide">
              <Icon name="chevronLeft" className="practice-carousel-controls__icon" />
            </button>
            <div className="practice-carousel-controls__group">
              <div className="practice-carousel-controls__progress" aria-hidden="true">
                <div ref={progressRef} className="practice-carousel-controls__progress-fill" />
              </div>
              <div className="practice-carousel-controls__dots" aria-label="Choose a slide">
                {slides.map((item, index) => (
                  <button
                    key={item.image}
                    type="button"
                    className={index === active ? 'is-active' : undefined}
                    aria-label={`Show slide ${index + 1} of ${slides.length}`}
                    aria-controls={`hero-slide-${index}`}
                    aria-current={index === active ? 'true' : undefined}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <span className="practice-carousel-controls__count" aria-live="polite" aria-atomic="true">
                {`0${active + 1}`}<span aria-hidden="true"> / </span>{`0${slides.length}`}
              </span>
            </div>
            <button
              className="practice-carousel-controls__pause"
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation'}
              aria-pressed={paused}
            >
              <Icon name={paused ? 'play' : 'pause'} className="practice-carousel-controls__icon" />
            </button>
            <button className="practice-carousel-controls__nav" type="button" onClick={next} aria-label="Next slide">
              <Icon name="chevronRight" className="practice-carousel-controls__icon" />
            </button>
          </div>
        </div>
      </div>

      <div className="home-hero__trust-strip">
        <Container className="home-hero__trust-strip__inner">
          <div className="home-hero__trust-strip__item">
            <Icon name="care" className="home-hero__trust-strip__icon" />
            <div className="home-hero__trust-strip__copy">
              <strong>Orthopaedic specialists</strong>
              <span>Dr. Rela Institute &amp; Medical Centre</span>
            </div>
          </div>
          <div className="home-hero__trust-strip__item">
            <Icon name="pin" className="home-hero__trust-strip__icon" />
            <div className="home-hero__trust-strip__copy">
              <strong>Chromepet, Chennai</strong>
              <span>No. 7, CLC Works Road, 600044</span>
            </div>
          </div>
          <div className="home-hero__trust-strip__item">
            <Icon name="clock" className="home-hero__trust-strip__icon" />
            <div className="home-hero__trust-strip__copy">
              <strong>Mon–Sat, 9:00 AM–8:00 PM</strong>
              <span>Clinic hours</span>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
```

## `src/styles/hero-header.css`

```css
/* One shared page measure for the header, hero and information strip. */
.container.site-container,
.home-hero__container.container {
  width: min(calc(100% - 2 * var(--gutter)), var(--content-width));
  max-width: var(--content-width);
  margin-inline: auto;
  padding-inline: 0;
}

/* Header */
.utility-bar {
  min-height: 32px;
  padding: 0;
}

.utility-bar__inner {
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;
}

.site-header {
  height: var(--header-height);
  color: var(--ink);
  background: var(--bone);
  border-bottom: 1px solid var(--line);
}

.site-header .header-inner {
  width: min(calc(100% - 2 * var(--gutter)), var(--content-width));
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(18px, 2vw, 30px);
  margin-inline: auto;
  padding-inline: 0;
}

.site-header .wordmark {
  flex: 0 0 auto;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  color: var(--ink);
  text-decoration: none;
}

.site-header .wordmark-logo {
  display: block;
  width: auto;
  height: 42px;
  padding: 0;
  background: transparent;
}

.site-header .wordmark-sub {
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: 0.01em;
}

.site-header .primary-nav {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: clamp(20px, 2.2vw, 32px);
}

.site-header .primary-nav__links,
.site-header .primary-nav__actions {
  display: flex;
  align-items: center;
}

.site-header .primary-nav__links { gap: 32px; }
.site-header .primary-nav__actions { gap: 20px; }

.site-header .nav-link {
  position: relative;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
}

.site-header .nav-link.is-active { font-weight: 500; }

.site-header .nav-link::after {
  position: absolute;
  right: 0;
  bottom: 4px;
  left: 0;
  height: 2px;
  content: '';
  background: var(--signal-ink);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--duration-micro) var(--ease-precise);
}

.site-header .nav-link:hover::after,
.site-header .nav-link.is-active::after { transform: scaleX(1); }

.site-header .nav-index {
  color: var(--signal-ink);
  font-size: 11px;
  font-weight: 500;
}

.site-header .btn-primary.nav-appointment {
  min-height: 44px;
  padding-inline: 18px;
  color: var(--paper);
  background: var(--clinical);
  border: 1px solid var(--clinical);
  border-radius: var(--radius-control);
  box-shadow: none;
  font-size: 14px;
}

.site-header .btn-primary.nav-appointment::before,
.site-header .btn-primary.nav-appointment::after,
.home-hero .btn-primary.home-hero__primary::before,
.home-hero .btn-primary.home-hero__primary::after { content: none; }

.site-header .btn-primary.nav-appointment:hover,
.home-hero .btn-primary.home-hero__primary:hover {
  color: var(--paper);
  background: var(--clinical-hover);
  border-color: var(--clinical-hover);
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

.site-header .header-phone__icon { width: 16px; height: 16px; color: var(--clinical); }
.site-header .menu-toggle { display: none; }

/* Hero frame and two-column desktop grid. */
.home-hero.section-shell--none {
  position: relative;
  display: block;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: visible;
  background: var(--bone);
}

.home-hero > .home-hero__container {
  min-height: clamp(560px, 78vh, 720px);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: clamp(32px, 5vw, 72px);
  row-gap: 24px;
  align-content: center;
  align-items: center;
  padding-block: clamp(24px, 3.5vw, 48px);
}

.home-hero .home-hero__copy {
  grid-column: 1;
  grid-row: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  transform: none;
  text-align: left;
}

.home-hero .home-hero__eyebrow {
  margin: 0 0 14px;
  color: var(--signal-ink);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.home-hero .home-hero__title {
  max-width: none;
  margin: 0;
  color: var(--ink);
  font-size: var(--type-h1);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.home-hero .home-hero__title-line { display: block; overflow: visible; }
.home-hero .home-hero__title-line > span { display: block; animation: none; }
.home-hero .home-hero__title em { color: var(--signal-ink); font-size: inherit; font-weight: inherit; }

.home-hero .home-hero__intro {
  max-width: 52ch;
  margin: 18px 0 0;
  color: var(--ink-2);
  font-size: clamp(18px, 1.15vw, 20px);
  font-weight: 400;
  line-height: 1.6;
}

.home-hero .home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 22px;
  margin-top: 26px;
}

.home-hero .btn-primary.home-hero__primary {
  min-height: 54px;
  gap: 10px;
  padding-inline: 28px;
  color: var(--paper);
  background: var(--clinical);
  border: 1px solid var(--clinical);
  border-radius: var(--radius-control);
  box-shadow: none;
  font-size: 16px;
}

.home-hero .home-hero__secondary {
  min-height: 54px;
  display: inline-flex;
  align-items: center;
  padding-inline: 4px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
}

.home-hero .home-hero__secondary-inner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 2px;
  border-bottom: 1px solid currentColor;
}

.home-hero .home-hero__primary .cta-icon,
.home-hero .home-hero__secondary .cta-icon { width: 16px; height: 16px; flex-basis: 16px; }

/* The image and controls are independent grid items. The image has no spare
   wrapper height, tint panel, decorative mask, or vertical grid guide. */
.home-hero .home-hero__carousel { display: contents; }

.home-hero .home-hero__photo-area.practice-carousel__stage {
  position: relative;
  inset: auto;
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  width: 100%;
  height: auto;
  min-width: 0;
  min-height: 0;
  aspect-ratio: 16 / 9;
  margin: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--radius-card);
  background: transparent;
  touch-action: pan-y;
}

.home-hero .practice-carousel__slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 500ms var(--ease-precise), visibility 500ms;
}

.home-hero .practice-carousel__slide.is-active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.home-hero .practice-carousel__slide picture { display: block; width: 100%; height: 100%; }

.home-hero .practice-carousel__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  mask-image: none;
  object-position: var(--hero-image-position, center);
}

.home-hero .home-hero__controls {
  grid-column: 1;
  grid-row: 2;
  justify-self: start;
  position: static;
  z-index: 1;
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

.home-hero .practice-carousel-controls__nav,
.home-hero .practice-carousel-controls__pause {
  width: 44px;
  min-width: 44px;
  height: 44px;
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

.home-hero .practice-carousel-controls__nav:hover,
.home-hero .practice-carousel-controls__pause:hover {
  color: var(--paper);
  background: var(--clinical);
  border-color: var(--clinical);
}

.home-hero .practice-carousel-controls__pause[aria-pressed='true'] {
  color: var(--paper);
  background: var(--ink);
  border-color: var(--ink);
}

.home-hero .practice-carousel-controls__icon { width: 18px; height: 18px; }

.home-hero .practice-carousel-controls__group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  background: transparent;
  border: 0;
}

.home-hero .practice-carousel-controls__progress {
  width: 56px;
  height: 2px;
  overflow: hidden;
  background: var(--line);
}

.home-hero .practice-carousel-controls__progress-fill {
  width: 100%;
  height: 100%;
  background: var(--clinical);
  transform: scaleX(0);
  transform-origin: left center;
}

.home-hero .practice-carousel-controls__dots { display: inline-flex; align-items: center; gap: 2px; }

.home-hero .practice-carousel-controls__dots button {
  width: 28px;
  min-width: 28px;
  height: 44px;
  min-height: 44px;
  display: grid;
  place-items: center;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.home-hero .practice-carousel-controls__dots button::before {
  width: 8px;
  height: 8px;
  content: '';
  border-radius: 50%;
  background: #7D9692;
  transition: width var(--duration-micro) var(--ease-precise), background-color var(--duration-micro) ease;
}

.home-hero .practice-carousel-controls__dots button[aria-current='true']::before {
  width: 20px;
  border-radius: 999px;
  background: var(--clinical);
}

.home-hero .practice-carousel-controls__count {
  min-width: 52px;
  color: var(--ink-2);
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* The current clinic information remains in normal flow beneath the hero. */
.home-hero .home-hero__trust-strip {
  position: relative;
  inset: auto;
  z-index: 1;
  width: 100%;
  background: var(--paper);
  border-block: 1px solid var(--line);
  box-shadow: none;
}

.home-hero .home-hero__trust-strip__inner {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
}

.home-hero .home-hero__trust-strip__item {
  min-width: 0;
  min-height: 76px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  border-left: 1px solid var(--line);
}

.home-hero .home-hero__trust-strip__item:first-child { padding-left: 0; border-left: 0; }
.home-hero .home-hero__trust-strip__icon { width: 22px; height: 22px; flex: 0 0 22px; color: var(--clinical); }
.home-hero .home-hero__trust-strip__copy strong { display: block; color: var(--ink); font-size: 14px; font-weight: 600; }
.home-hero .home-hero__trust-strip__copy span { color: var(--ink-2); font-size: 12px; line-height: 1.4; }

.site-header :is(a, button):focus-visible,
.home-hero :is(a, button, [tabindex]):focus-visible {
  outline: 2px solid var(--signal);
  outline-offset: 3px;
}

/* Stack text, image and controls in that order on tablets. */
@media (max-width: 1024px) {
  .utility-bar { display: none; }

  .site-header .menu-toggle {
    position: relative;
    z-index: 103;
    min-width: 44px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 10px;
    color: var(--ink);
    background: transparent;
    border: 1px solid var(--line);
    border-radius: var(--radius-control);
    cursor: pointer;
  }

  .site-header .primary-nav {
    position: fixed;
    z-index: 102;
    inset: var(--header-height) 0 0;
    width: 100%;
    height: calc(100dvh - var(--header-height));
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 24px;
    padding: clamp(24px, 6vw, 56px) var(--gutter) 32px;
    overflow-y: auto;
    color: var(--bone);
    background: var(--night);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    clip-path: inset(0 0 0 100%);
    transition: clip-path 280ms var(--ease-precise), opacity 150ms ease, visibility 150ms;
  }

  .site-header .primary-nav.is-open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    clip-path: inset(0);
  }

  .site-header .primary-nav__links { width: 100%; display: grid; gap: 0; }
  .site-header .nav-link { min-height: 56px; color: var(--bone); border-bottom: 1px solid rgba(234, 243, 239, 0.22); font-size: 22px; }
  .site-header .nav-link::after { display: none; }
  .site-header .nav-index { color: var(--signal-on-dark); }
  .site-header .primary-nav__actions { align-items: flex-start; flex-direction: column; gap: 12px; }
  .site-header .header-phone { color: var(--bone); }
  .site-header .mobile-menu-actions { display: flex; flex-wrap: wrap; gap: 8px 20px; }
  .site-header .mobile-menu-actions a { min-height: 44px; display: inline-flex; align-items: center; color: var(--bone); }
  .site-header.menu-open { z-index: 101; }

  .home-hero > .home-hero__container {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto auto;
    row-gap: 22px;
    padding-block: 32px;
  }

  .home-hero .home-hero__copy { grid-column: 1; grid-row: 1; max-width: 68ch; }
  .home-hero .home-hero__title { font-size: min(var(--type-h1), 3.375rem); }
  .home-hero .home-hero__photo-area.practice-carousel__stage {
    grid-column: 1;
    grid-row: 2;
    width: 100%;
    max-height: 420px;
    aspect-ratio: 4 / 3;
  }
  .home-hero .home-hero__controls { grid-column: 1; grid-row: 3; }
  .home-hero .home-hero__trust-strip__item { padding-inline: 14px; }
}

@media (max-width: 640px) {
  .home-hero > .home-hero__container { row-gap: 18px; padding-block: 26px 30px; }
  .home-hero .home-hero__title { max-width: 14ch; font-size: min(var(--type-h1), 2.5rem); }
  .home-hero .home-hero__intro { margin-top: 15px; font-size: 18px; }
  .home-hero .home-hero__actions { flex-direction: column; align-items: stretch; gap: 10px; margin-top: 20px; }
  .home-hero .home-hero__actions .btn-primary,
  .home-hero .home-hero__secondary { width: 100%; justify-content: center; }
  .home-hero .home-hero__photo-area.practice-carousel__stage { max-height: none; aspect-ratio: 16 / 10; }
  .home-hero .practice-carousel__image { object-position: var(--hero-image-position-mobile, center); }
  .home-hero .home-hero__controls { width: 100%; flex-wrap: wrap; gap: 6px; }
  .home-hero .practice-carousel-controls__progress { display: none; }
  .home-hero .home-hero__trust-strip__inner { grid-template-columns: minmax(0, 1fr); }
  .home-hero .home-hero__trust-strip__item,
  .home-hero .home-hero__trust-strip__item:first-child { min-height: 60px; padding-inline: 0; border-left: 0; border-bottom: 1px solid var(--line); }
  .home-hero .home-hero__trust-strip__item:last-child { border-bottom: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .home-hero .practice-carousel__slide,
  .home-hero .practice-carousel__dots button::before { transition-duration: 150ms; }
  .site-header .primary-nav { transition: opacity 150ms ease, visibility 150ms; clip-path: none; }
}

html[data-reduced-motion='true'] .home-hero .practice-carousel__slide,
html[data-reduced-motion='true'] .home-hero .practice-carousel-controls__dots button::before {
  transition-duration: 150ms;
}

html[data-reduced-motion='true'] .site-header .primary-nav {
  transition: opacity 150ms ease, visibility 150ms;
  clip-path: none;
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
import './styles/foundation.css';
import './styles/home-v2.css';
import './styles/corrections.css';
import './styles/hero-header.css';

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

## Notes

- `index.html` already preloads `team-banner-1200.webp` with responsive image candidates and high fetch priority, so it does not need a change for the first-slide LCP image.
- The supplied banners are used as-is. The layout keeps the desktop artwork in a 16:9 frame and uses a contained grid for controls. The mobile frame is 16:10; review the image crops with the clinic at 390px and 360px before publishing.
- The clinic-information strip below the hero uses existing verified practice details. Unverified metrics and patient stories are not added.
