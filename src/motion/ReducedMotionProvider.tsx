import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { reducedMotionQuery } from './tokens';
import { ReducedMotionContext, type ReducedMotionContextValue } from './reducedMotionContext';

const STORAGE_KEY = 'ortho3trio:reduced-motion';

function readStoredPreference(): boolean | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
  return null;
}

export function ReducedMotionProvider({ children }: PropsWithChildren) {
  const [systemPreference, setSystemPreference] = useState(
    // Pre-rendered HTML uses the reduced-motion state, in which all content is visible.
    () => import.meta.env.SSR || window.matchMedia(reducedMotionQuery).matches,
  );
  const [override, setOverride] = useState<boolean | null>(readStoredPreference);

  useEffect(() => {
    const media = window.matchMedia(reducedMotionQuery);
    const syncPreference = () => setSystemPreference(media.matches);
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  const setReducedMotion = useCallback((reduced: boolean) => {
    setOverride(reduced);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(reduced));
    } catch {
      // The in-memory preference still applies if persistence is unavailable.
    }
  }, []);

  const useSystemPreference = useCallback(() => {
    setOverride(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The in-memory preference still applies if persistence is unavailable.
    }
  }, []);

  const reducedMotion = override ?? systemPreference;
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [reducedMotion]);

  const value = useMemo<ReducedMotionContextValue>(() => ({
    reducedMotion,
    preferenceSource: override === null ? 'system' : 'manual',
    setReducedMotion,
    useSystemPreference,
  }), [override, reducedMotion, setReducedMotion, useSystemPreference]);

  return <ReducedMotionContext.Provider value={value}>{children}</ReducedMotionContext.Provider>;
}
