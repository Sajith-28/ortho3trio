import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent as ReactFocusEvent, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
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
  /** One array entry per visual line, staggered on reveal. */
  headline: readonly string[];
  intro: string;
  objectPosition: string;
};

const slides: readonly Slide[] = [
  {
    image: 'team-banner.webp',
    alt: 'The three Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre, Chromepet.',
    eyebrow: 'Orthopaedics · Chromepet, Chennai',
    headline: ['Orthopaedic care.', 'At <em>Ortho3Trio</em>.'],
    intro: 'Meet the Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre, Chromepet.',
    objectPosition: '68% 50%',
  },
  {
    image: 'joint-pain-banner.webp',
    alt: 'Spine, shoulder and knee care at the Chromepet clinic.',
    eyebrow: 'Spine · Shoulder · Knee',
    headline: ['Spine, shoulder', 'and knee care.'],
    intro: 'Explore the clinic’s spine, sports injury and joint replacement services.',
    objectPosition: 'center 15%',
  },
  {
    image: 'knee-examination-banner.webp',
    alt: 'Sports injury and arthroscopy assessment at Dr. Rela Institute & Medical Centre.',
    eyebrow: 'Sports injury & arthroscopy',
    headline: ['Sports injury', 'and arthroscopy.'],
    intro: 'Find out more about these services and contact the clinic to discuss an appointment.',
    objectPosition: 'center 30%',
  },
] as const;

const AUTOPLAY_MS = 6000;

export default function HeroBanner() {
  const { reducedMotion } = useReducedMotion();
  const { runtime, ready, scrollToElement } = useMotionRuntime();
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLImageElement | null>>([]);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pointerStartRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 760px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  const goTo = (index: number) => {
    setActive((current) => {
      const nextIndex = (index + slides.length) % slides.length;
      return nextIndex === current ? current : nextIndex;
    });
  };
  const next = useCallback(() => {
    setActive((current) => (current + 1) % slides.length);
  }, []);
  const prev = () => goTo(active - 1);

  const restartAnimations = useCallback(() => {
    if (!ready || !runtime || reducedMotion || isMobile) return undefined;
    const { gsap } = runtime;

    // Keep the supplied posters static so their embedded faces and wordmarks
    // remain undistorted during slide changes.
    const img = slideRefs.current[active];
    if (img) gsap.set(img, { clearProps: 'transform' });

    const bar = progressRef.current;
    if (!bar) return undefined;

    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    return gsap.to(bar, {
      scaleX: 1,
      duration: AUTOPLAY_MS / 1000,
      ease: 'none',
      paused: paused || hovered || focused,
    });
  }, [active, ready, runtime, reducedMotion, isMobile, paused, hovered, focused]);

  // Advance the slide and restart its progress tween.
  useEffect(() => {
    const tween = restartAnimations();
    return () => {
      tween?.kill();
    };
  }, [active, restartAnimations]);

  // Autoplay clock.
  useEffect(() => {
    if (isMobile || reducedMotion || paused || hovered || focused) return;
    autoplayRef.current = window.setInterval(next, AUTOPLAY_MS);
    return () => {
      if (autoplayRef.current) window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    };
  }, [active, isMobile, paused, hovered, focused, reducedMotion, next]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Swipes start on the image; presses on the carousel controls must keep their
    // own target — capturing the pointer here retargets the click to the stage
    // and the buttons never fire.
    if ((event.target as HTMLElement).closest('button, a, [role="tab"]')) return;
    pointerStartRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || start.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      goTo(dx < 0 ? active + 1 : active - 1);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); prev(); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
  };

  const handleBlurCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!event.currentTarget.contains(nextTarget)) setFocused(false);
  };

  const slide = slides[active];

  const handleSpecialistsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Keep browser defaults for opening the anchor in another tab/window.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById('home-specialists-title');
    if (!target) return;

    event.preventDefault();
    if (window.location.hash !== '#home-specialists') {
      window.history.pushState(null, '', '#home-specialists');
    }
    target.focus({ preventScroll: true });
    scrollToElement(target);
  };

  return (
    <section className="home-hero" aria-label="Featured care">
      <div className="home-hero__banner">
        <div
          className={`home-hero__stage${reducedMotion ? ' is-reduced' : ''}`}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStartRef.current = null; }}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={handleBlurCapture}
          role="region"
          aria-label="Featured care imagery"
        >
          {slides.map((item, index) => (
            <div
              key={item.image}
              className={`home-hero__slide${index === active ? ' is-active' : ''}`}
              id={`hero-slide-${index}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== active}
            >
              <picture>
                <source
                  media="(max-width: 760px)"
                  type="image/webp"
                  srcSet={`${base}${item.image.replace('.webp', '-800.webp')} 800w, ${base}${item.image.replace('.webp', '-1200.webp')} 1200w, ${base}${item.image} 1600w`}
                  sizes="100vw"
                />
                <img
                  ref={(el) => { slideRefs.current[index] = el; }}
                  className={`home-hero__image home-hero__image--${item.image.split('.')[0]}`}
                  src={`${base}${item.image}`}
                  srcSet={`${base}${item.image.replace('.webp', '-800.webp')} 800w, ${base}${item.image.replace('.webp', '-1200.webp')} 1200w, ${base}${item.image} 1600w`}
                  sizes="100vw"
                  width="1600"
                  height="900"
                  style={{
                    '--hero-image-position': item.objectPosition,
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
          <div className="home-hero__controls">
            <button
              type="button"
              className="home-hero__control home-hero__control--prev"
              onClick={prev}
              aria-label="Previous image"
            >
              <Icon name="chevronLeft" />
            </button>
            <div className="home-hero__control-group">
              <div className="home-hero__progress-wrap" aria-hidden="true">
                <div ref={progressRef} className="home-hero__progress" />
              </div>
              <div className="home-hero__dots" role="tablist" aria-label="Choose a featured image">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    aria-controls={`hero-slide-${index}`}
                    aria-label={`Show slide ${index + 1} of ${slides.length}`}
                    className={index === active ? 'is-active' : undefined}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <span className="home-hero__counter" aria-live="polite">
                {`0${active + 1}`}<span aria-hidden="true"> / </span>{`0${slides.length}`}
              </span>
              <button
                type="button"
                className={`home-hero__control home-hero__control--pause${paused ? ' is-paused' : ''}`}
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                aria-pressed={paused}
              >
                <Icon name={paused ? 'play' : 'pause'} />
              </button>
            </div>
            <button
              type="button"
              className="home-hero__control home-hero__control--next"
              onClick={next}
              aria-label="Next image"
            >
              <Icon name="chevronRight" />
            </button>
          </div>
        </div>
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow">{slide.eyebrow}</p>
          <h1 id="home-hero-title" className="home-hero__title">
            {slide.headline.map((line, lineIndex) => (
              <span key={lineIndex} className="home-hero__title-line">
                <span dangerouslySetInnerHTML={{ __html: line }} />
              </span>
            ))}
          </h1>
          <p className="home-hero__intro">{slide.intro}</p>
          <div className="home-hero__actions">
            <PrimaryButton size="regular" className="home-hero__primary" to="/contact">
              Book an appointment
              <Icon name="arrow" className="cta-icon" />
            </PrimaryButton>
            <a className="home-hero__secondary" href="#home-specialists" onClick={handleSpecialistsClick}>
              Meet the specialists
              <Icon name="arrowDown" className="cta-icon" />
            </a>
          </div>
        </div>
        {isMobile && (
          <picture className="home-hero__mobile-poster">
            <source
              type="image/webp"
              srcSet={`${base}team-poster-mobile-480.webp 480w, ${base}team-poster-mobile-720.webp 720w, ${base}team-poster-mobile.webp 941w`}
              sizes="100vw"
            />
            <img
              src={`${base}team-poster-mobile.webp`}
              width="941"
              height="1672"
              alt="The three Ortho3Trio surgeons at Dr. Rela Institute & Medical Centre, with the practice and hospital branding."
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        )}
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
              <span>No. 7, CLC Works Road, Chennai 600044</span>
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
    </section>
  );
}
