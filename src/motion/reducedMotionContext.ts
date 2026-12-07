import { createContext } from 'react';

export type ReducedMotionContextValue = {
  reducedMotion: boolean;
  preferenceSource: 'system' | 'manual';
  setReducedMotion: (reduced: boolean) => void;
  useSystemPreference: () => void;
};

export const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(null);
