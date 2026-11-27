import { useCallback, useEffect, useState } from 'react';
import {
  AERO_PALETTES,
  isAeroPaletteId,
  type AeroPaletteId,
} from '@/data/palettes';
import type { ThemeMode } from '@/hooks/useTheme';

const STORAGE_KEY = 'justine-palette';

function getInitialPalette(): AeroPaletteId {
  if (typeof window === 'undefined') return 'aqua';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isAeroPaletteId(saved) ? saved : 'aqua';
  } catch {
    return 'aqua';
  }
}

export function usePalette(theme: ThemeMode) {
  const [paletteId, setPaletteIdState] =
    useState<AeroPaletteId>(getInitialPalette);

  const applyPalette = useCallback(
    (next: AeroPaletteId, mode: ThemeMode) => {
      const root = document.documentElement;
      root.setAttribute('data-palette', next);
      const cfg = AERO_PALETTES[next];
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute(
          'content',
          mode === 'dark' ? cfg.themeColorDark : cfg.themeColorLight
        );
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  useEffect(() => {
    applyPalette(paletteId, theme);
  }, [paletteId, theme, applyPalette]);

  const setPaletteId = useCallback(
    (next: AeroPaletteId) => {
      setPaletteIdState(next);
      applyPalette(next, theme);
    },
    [applyPalette, theme]
  );

  return {
    paletteId,
    palette: AERO_PALETTES[paletteId],
    setPaletteId,
  };
}
