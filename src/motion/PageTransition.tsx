import { useEffect, useRef, useState, type MouseEvent, type PropsWithChildren } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from './useReducedMotion';
import { PageTransitionContext } from './pageTransitionContext';
import { useMotionRuntime } from './useMotionRuntime';
import { motionTokens } from './tokens';

type Phase = 'idle' | 'exit' | 'enter';

const BASENAME = import.meta.env.BASE_URL.replace(/\/+$/, '');

/**
 * Brand curtain route transition.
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
  const { runtime, ready, reducedMotion, scrollToTop } = useMotionRuntime();
  const { reducedMotion: prefersReduced } = useReducedMotion();

  const [phase, setPhase] = useState<Phase>('idle');
  const curtainRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);
  const pendingPathRef = useRef<string | null>(null);

  const locationKey = `${location.pathname}${location.search}${location.hash}`;
  const shouldAnimate = ready && !prefersReduced && !reducedMotion;
  const shouldAnimateRef = useRef(shouldAnimate);
  shouldAnimateRef.current = shouldAnimate;

  const supportsViewTransitions =
    typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

  // ── Exit: curtain wipes down over the screen, outgoing page dims ──────────
  useEffect(() => {
    if (phase !== 'exit') return;

    const curtain = curtainRef.current;
    const route = routeRef.current;
    const destination = pendingPathRef.current;

    const finish = () => {
      pendingPathRef.current = null;
      if (destination) navigate(destination, { replace: false });
      setPhase('enter');
    };

    if (!curtain || !runtime || !shouldAnimate) {
      finish();
      return;
    }

    const { gsap } = runtime;
    gsap.set(curtain, { clipPath: 'inset(0% 0% 100% 0%)' });
    const tl = gsap.timeline({ onComplete: finish });

    if (route) {
      tl.to(
        route,
        { opacity: 0, duration: motionTokens.durationCurtain * 0.55, ease: motionTokens.easePrecise },
        0,
      );
    }
    tl.to(
      curtain,
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: motionTokens.durationCurtain,
        ease: motionTokens.easePrecise,
      },
      0,
    );

    return () => {
      tl.kill();
    };
  }, [phase, runtime, navigate, shouldAnimate]);

  // ── Enter: curtain lifts, incoming page resolves in ───────────────────────
  useEffect(() => {
    if (phase !== 'enter') return;

    const curtain = curtainRef.current;
    const route = routeRef.current;

    scrollToTop();

    if (!curtain || !runtime || !shouldAnimate) {
      if (route) {
        route.style.opacity = '';
        route.style.transform = '';
      }
      setPhase('idle');
      return;
    }

    const { gsap, ScrollTrigger } = runtime;
    ScrollTrigger?.refresh();

    // Restore the page before revealing it (the exit tween left it dimmed).
    if (route) gsap.set(route, { opacity: 1, y: 0 });

    const heading = route?.querySelector<HTMLElement>('h1') ?? null;
    const tl = gsap.timeline({ onComplete: () => setPhase('idle') });

    tl.to(
      curtain,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: motionTokens.durationCurtain,
        ease: motionTokens.easePrecise,
      },
      0,
    );
    if (heading) {
      tl.fromTo(
        heading,
        { opacity: 0, y: motionTokens.revealOffset },
        { opacity: 1, y: 0, duration: motionTokens.durationReveal, ease: motionTokens.easePrecise },
        motionTokens.durationCurtain * 0.4,
      );
    }

    return () => {
      tl.kill();
    };
  }, [phase, runtime, scrollToTop, shouldAnimate]);

  // Safety net: if an exit is interrupted (unmount, runtime failure), never
  // leave the curtain covering the page.
  useEffect(
    () => () => {
      const curtain = curtainRef.current;
      const route = routeRef.current;
      if (curtain) curtain.style.clipPath = '';
      if (route) {
        route.style.opacity = '';
        route.style.transform = '';
      }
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
    if (anchor.getAttribute('href')?.startsWith('#')) return;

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
    setPhase('exit');
  };

  return (
    <PageTransitionContext.Provider value={{ supportsViewTransitions }}>
      <div className="app-shell" onClickCapture={handleClickCapture}>
        <div className="app-route" ref={routeRef}>
          {children}
        </div>
        <div
          ref={curtainRef}
          id="ortho3trio-page-curtain"
          className={`page-curtain${phase === 'idle' ? ' page-curtain--hidden' : ''}`}
          aria-hidden="true"
        >
          <span className="page-curtain__edge" aria-hidden="true" />
        </div>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {phase === 'exit' ? 'Loading page' : phase === 'enter' ? 'Page loaded' : ''}
        </p>
      </div>
    </PageTransitionContext.Provider>
  );
}
