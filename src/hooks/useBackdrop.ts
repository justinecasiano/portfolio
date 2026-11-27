import { useCallback, useEffect, useState } from 'react';
import {
  AERO_BACKDROPS,
  isAeroBackdropId,
  type AeroBackdropId,
} from '@/data/backgrounds';

const STORAGE_KEY = 'justine-backdrop';

function getInitialBackdrop(): AeroBackdropId {
  if (typeof window === 'undefined') return 'triad';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isAeroBackdropId(saved) ? saved : 'triad';
  } catch {
    return 'triad';
  }
}

export function useBackdrop() {
  const [backdropId, setBackdropIdState] =
    useState<AeroBackdropId>(getInitialBackdrop);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, backdropId);
    } catch {
      // Ignore storage errors
    }
  }, [backdropId]);

  const setBackdropId = useCallback((next: AeroBackdropId) => {
    setBackdropIdState(next);
  }, []);

  return {
    backdropId,
    backdrop: AERO_BACKDROPS[backdropId],
    setBackdropId,
  };
}
