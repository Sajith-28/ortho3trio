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
