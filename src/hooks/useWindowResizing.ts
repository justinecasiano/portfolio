import { useEffect, useRef, useState } from 'react';

const RESIZING_ATTR = 'data-resizing';

/**
 * Temporarily pauses CSS animations, JS motion, and 3D rendering while the user
 * drags the window edge, then restores whatever motion mode was active once
 * resizing settles. Ignores vertical-only mobile URL-bar resizes on touch devices.
 */
export function useWindowResizing(debounceMs = 240): boolean {
  const [isResizing, setIsResizing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const lastSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 0,
    h: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const coarseQuery = window.matchMedia?.('(pointer: coarse)');

    const onResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      const prev = lastSizeRef.current;

      // Ignore identical dimensions or mobile address-bar height-only changes
      if (nextW === prev.w && nextH === prev.h) return;
      if (coarseQuery?.matches && nextW === prev.w) {
        lastSizeRef.current = { w: nextW, h: nextH };
        return;
      }

      lastSizeRef.current = { w: nextW, h: nextH };
      document.documentElement.setAttribute(RESIZING_ATTR, 'true');
      setIsResizing((curr) => (curr ? curr : true));

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        document.documentElement.removeAttribute(RESIZING_ATTR);
        setIsResizing(false);
      }, debounceMs);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      document.documentElement.removeAttribute(RESIZING_ATTR);
    };
  }, [debounceMs]);

  return isResizing;
}
