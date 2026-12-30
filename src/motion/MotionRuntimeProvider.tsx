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

  const scrollToElement = useCallback((element: HTMLElement) => {
    const headerHeight = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
    ) || 0;
    const offset = -(headerHeight + 20);

    // Give Lenis a number: for an element it also adds the CSS scroll margin and padding.
    const top = element.getBoundingClientRect().top + window.scrollY + offset;
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(top);
      return;
    }

    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  const value = useMemo<RuntimeContextValue>(() => ({
    runtime: reducedMotion ? null : runtime,
    ready: !reducedMotion && runtime !== null,
    reducedMotion,
    scrollToTop,
    scrollToElement,
  }), [reducedMotion, runtime, scrollToTop, scrollToElement]);

  return <RuntimeContext.Provider value={value}>{children}</RuntimeContext.Provider>;
}
