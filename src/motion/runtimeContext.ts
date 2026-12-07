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
  scrollToElement: (element: HTMLElement) => void;
};

export const RuntimeContext = createContext<RuntimeContextValue | null>(null);
