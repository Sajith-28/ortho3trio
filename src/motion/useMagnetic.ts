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
