import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'jc-reduced-motion';

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // ignore
  }
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function useReducedMotionPref() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      reducedMotion ? 'true' : 'false'
    );
    try {
      window.localStorage.setItem(STORAGE_KEY, String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  return { reducedMotion, setReducedMotion, toggleReducedMotion };
}
