import { useEffect, useRef } from 'react';
import type React from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'aero' | 'glass';
  strength?: number;
  cursorLabel?: string;
  reducedMotion?: boolean;
}

export function MagneticButton({
  children,
  className,
  variant = 'aero',
  strength = 0.26,
  cursorLabel,
  reducedMotion = false,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    xTo.current = gsap.quickTo(ref.current, 'x', { duration: 0.45, ease: 'power3.out' });
    yTo.current = gsap.quickTo(ref.current, 'y', { duration: 0.45, ease: 'power3.out' });
    return () => {
      xTo.current = null;
      yTo.current = null;
    };
  }, [reducedMotion]);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ref.current || !xTo.current || !yTo.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    xTo.current(dx);
    yTo.current(dy);
  };

  const handleLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  return (
    <button
      ref={ref}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)]',
        variant === 'aero'
          ? 'aero-btn-primary text-[#021d2d]'
          : 'aero-glass aero-interactive text-[var(--text-primary)] hover:text-[#0077db] dark:hover:text-[#44e5ff]',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
