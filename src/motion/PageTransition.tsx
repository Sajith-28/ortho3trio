import { useEffect, useRef, useState, type MouseEvent, type PropsWithChildren } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from './useReducedMotion';
import { PageTransitionContext } from './pageTransitionContext';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';
import brandLogo from '../assets/brand/ortho3trio-logo.png';

type Phase = 'idle' | 'exit' | 'enter';

const BASENAME = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** The three parts of the logo. Each is the same image clipped to one part in CSS. */
const LOGO_PIECES = ['ortho', 'three', 'trio'] as const;

/**
 * Route transition: the three parts of the logo fall into place while the page
 * fades out, then fall away as the next page fades in.
 *
 * This project mounts a plain `<BrowserRouter>`, so React Router's data-router
 * only `useBlocker` hook is unavailable. Instead we capture same-origin anchor
 * clicks in the capture phase, run the exit animation, then navigate and run the
 * enter animation. `preventDefault()` here also stops `<Link>` from navigating
 * on its own, because its handler bails out when the event is already prevented.
 */
export default function PageTransition({ children }: PropsWithChildren) {
  const location = useLocation();
  const navigate = useNavigate();
  const { runtime, ready, reducedMotion, scrollToTop, scrollToElement } = useMotionRuntime();
  const { reducedMotion: prefersReduced } = useReducedMotion();

  const [phase, setPhase] = useState<Phase>('idle');
  const dropRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);
  const pendingPathRef = useRef<string | null>(null);
  const pendingSectionRef = useRef<string | undefined>(undefined);

  const locationKey = `${location.pathname}${location.search}${location.hash}`;
  const shouldAnimate = ready && !prefersReduced && !reducedMotion;
  const shouldAnimateRef = useRef(shouldAnimate);
  shouldAnimateRef.current = shouldAnimate;

  const supportsViewTransitions =
    typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

  // ── Exit: page fades out while the three logo parts drop into place ───────
  useEffect(() => {
    if (phase !== 'exit') return;

    const drop = dropRef.current;
    const route = routeRef.current;
    const destination = pendingPathRef.current;

    const finish = () => {
      pendingPathRef.current = null;
      if (destination) {
        const section = pendingSectionRef.current;
        navigate(destination, { replace: false, state: section ? { section } : null });
      }
      setPhase('enter');
    };

    if (!drop || !runtime || !shouldAnimate) {
      finish();
      return;
    }

    const { gsap } = runtime;
    const pieces = drop.querySelectorAll('.logo-drop__piece');
    const tl = gsap.timeline({ onComplete: finish });

    // Only opacity on the route: a transform here would break the fixed header actions.
    if (route) tl.to(route, { opacity: 0, duration: 0.24, ease: 'power1.out' }, 0);
    tl.fromTo(
      pieces,
      { y: () => -window.innerHeight * 0.3, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.36, ease: 'power3.out', stagger: 0.06 },
      0.04,
    );

    return () => {
      tl.kill();
    };
  }, [phase, runtime, navigate, shouldAnimate]);

  // ── Enter: the parts fall away, incoming page resolves in ─────────────────
  useEffect(() => {
    if (phase !== 'enter') return;

    const drop = dropRef.current;
    const route = routeRef.current;

    scrollToTop();

    if (!drop || !runtime || !shouldAnimate) {
      if (route) route.style.opacity = '';
      setPhase('idle');
      return;
    }

    const { gsap, ScrollTrigger } = runtime;
    ScrollTrigger?.refresh();

    const pieces = drop.querySelectorAll('.logo-drop__piece');
    const heading = route?.querySelector<HTMLElement>('h1') ?? null;
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(pieces, { clearProps: 'opacity,transform' });
        setPhase('idle');
      },
    });

    tl.to(
      pieces,
      { y: () => window.innerHeight * 0.2, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.05 },
      0.06,
    );
    if (route) {
      tl.fromTo(
        route,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power1.out', clearProps: 'opacity' },
        0.22,
      );
    }
    if (heading) {
      tl.fromTo(
        heading,
        { opacity: 0, y: motionTokens.revealOffset },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'opacity,transform' },
        0.26,
      );
    }

    return () => {
      tl.kill();
    };
  }, [phase, runtime, scrollToTop, shouldAnimate]);

  // Safety net: if an exit is interrupted (unmount, runtime failure), never
  // leave the page faded out.
  useEffect(
    () => () => {
      const route = routeRef.current;
      if (route) route.style.opacity = '';
    },
    [],
  );

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (phase !== 'idle') {
      if (shouldAnimateRef.current) event.preventDefault();
      return;
    }
    if (!(event.target instanceof Element)) return;

    const anchor = event.target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
    const href = anchor.getAttribute('href') ?? '';
    if (href.startsWith('#')) {
      // Move within the page without adding "#..." to the address.
      const target = document.getElementById(href.slice(1));
      if (!target && href !== '#top') return;
      event.preventDefault();
      if (!target) {
        scrollToTop();
        return;
      }
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      scrollToElement(target);
      return;
    }

    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) return;

    let destPath = `${destination.pathname}${destination.search}${destination.hash}`;
    if (BASENAME && destPath.startsWith(BASENAME)) {
      destPath = destPath.slice(BASENAME.length) || '/';
    }
    if (destPath === locationKey) return;
    if (!shouldAnimateRef.current) return;

    event.preventDefault();
    pendingPathRef.current = destPath;
    pendingSectionRef.current = anchor.dataset.section;
    setPhase('exit');
  };

  return (
    <PageTransitionContext.Provider value={{ supportsViewTransitions }}>
      <div className="app-shell" onClickCapture={handleClickCapture}>
        <div className="app-route" ref={routeRef}>
          {children}
        </div>
        <div ref={dropRef} className={`logo-drop${phase === 'idle' ? '' : ' is-active'}`} aria-hidden="true">
          <div className="logo-drop__lockup">
            {LOGO_PIECES.map((piece) => (
              <span key={piece} className={`logo-drop__piece logo-drop__piece--${piece}`}>
                <img src={brandLogo} alt="" width="1012" height="250" />
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {phase === 'exit' ? 'Loading page' : phase === 'enter' ? 'Page loaded' : ''}
        </p>
      </div>
    </PageTransitionContext.Provider>
  );
}
