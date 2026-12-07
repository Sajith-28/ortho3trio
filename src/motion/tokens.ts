export const motionTokens = {
  easePrecise: 'cubic-bezier(0.22, 1, 0.36, 1)',
  easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  easeDraw: 'cubic-bezier(0.45, 0, 0.15, 1)',
  durationMicro: 0.15,
  durationUI: 0.28,
  durationReveal: 0.8,
  durationSection: 1.1,
  durationHero: 1.6,
  durationCurtain: 0.62,
  staggerLines: 0.08,
  staggerList: 0.06,
  staggerImages: 0.12,
  revealOffset: 14,
} as const;

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
