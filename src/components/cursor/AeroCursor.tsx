import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// Custom Glossy Aurora Prism Aero Pointer (zero-lag translucent sapphire-orchid-mint glass arrow)
export function AeroCursor({
  reducedMotion,
  paused = false,
}: {
  reducedMotion: boolean;
  paused?: boolean;
}) {
  const pointerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [over3D, setOver3D] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused || typeof window === 'undefined') {
      setEnabled(false);
      document.documentElement.classList.remove('aero-pointer-active');
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => {
      const ok = finePointer.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('aero-pointer-active', ok);
    };
    sync();
    finePointer.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      document.documentElement.classList.remove('aero-pointer-active');
    };
  }, [reducedMotion, paused]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const is3D = Boolean(target?.closest('[data-cursor-zone="3d"]'));
      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], [role="tab"], input, textarea, select')
      );
      setOver3D(is3D);
      setHovered(isInteractive || is3D);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={pointerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed left-0 top-0 z-80 will-change-transform transition-opacity duration-150',
        visible ? 'opacity-100' : 'opacity-0'
      )}
    >
      <span
        className={cn(
          'absolute -left-2.5 -top-2.5 h-6 w-6 rounded-full border transition-all duration-200 ease-out',
          hovered
            ? over3D
              ? 'scale-125 border-[#5eead4] bg-[#a855f7]/16 opacity-100 shadow-[0_0_16px_rgba(168,85,247,0.68)]'
              : 'scale-100 border-[#5eead4] bg-[#a855f7]/16 opacity-100 shadow-[0_0_14px_rgba(168,85,247,0.62)]'
            : 'scale-50 border-transparent opacity-0'
        )}
      />

      <svg
        width="26"
        height="28"
        viewBox="0 0 26 28"
        fill="none"
        className={cn(
          '-ml-0.5 -mt-0.5 origin-top-left transition-transform duration-150 ease-out',
          pressed ? 'scale-90' : hovered ? 'scale-110' : 'scale-100'
        )}
        style={{
          filter: hovered
            ? 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.85)) drop-shadow(0 3px 6px rgba(45, 212, 191, 0.35))'
            : 'drop-shadow(0 3px 7px rgba(139, 92, 246, 0.45))',
        }}
      >
        <defs>
          <linearGradient id="aero-ptr-fill" x1="2" y1="2" x2="20" y2="23" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="36%" stopColor="#C7B8FF" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#9B6BFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id="aero-ptr-gloss" x1="3" y1="3" x2="14" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M2.2 2.2L21.5 14.2L13.1 15.6L16.3 23.2L13.1 24.6L9.8 16.9L3.8 21.8L2.2 2.2Z"
          fill="url(#aero-ptr-fill)"
          stroke={hovered ? '#5EEAD4' : '#FFFFFF'}
          strokeWidth={hovered ? '1.75' : '1.35'}
          strokeLinejoin="round"
        />

        <path
          d="M3.6 4.4L17.4 13.1L10.9 14.1L4.4 18.9L3.6 4.4Z"
          fill="url(#aero-ptr-gloss)"
        />
      </svg>
    </div>
  );
}
