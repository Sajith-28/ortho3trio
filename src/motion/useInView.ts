import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isReplacingPrerendered } from './initialRender';

const useBrowserLayoutEffect = import.meta.env.SSR ? useEffect : useLayoutEffect;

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

  const [instant, setInstant] = useState(false);

  useBrowserLayoutEffect(() => {
    const element = ref.current;
    if (!enabled || !element || !isReplacingPrerendered()) return;
    const { top, bottom } = element.getBoundingClientRect();
    if (bottom > 0 && top < window.innerHeight) {
      setInView(true);
      setInstant(true);
    }
  }, [enabled]);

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
      { rootMargin: options.rootMargin ?? '0px 0px -8% 0px', threshold: options.threshold ?? 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, options.rootMargin, options.threshold]);

  return { ref, inView, instant } as const;
}
