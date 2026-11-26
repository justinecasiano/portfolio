import * as React from 'react';
import { cn } from '@/lib/utils';
import { useSpecularHover } from '@/hooks/useSpecularHover';

interface GlossyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  glossCap?: boolean;
  cursorLabel?: string;
}

export const GlossyCard = React.forwardRef<HTMLDivElement, GlossyCardProps>(
  ({ className, children, interactive = true, glossCap = true, cursorLabel, onMouseMove, onMouseLeave, ...props }, ref) => {
    const specular = useSpecularHover();

    return (
      <div
        ref={ref}
        data-cursor={cursorLabel}
        onMouseMove={(e) => {
          if (interactive) specular.onMouseMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          if (interactive) specular.onMouseLeave();
          onMouseLeave?.(e);
        }}
        className={cn(
          'aero-glass rounded-3xl',
          glossCap && 'aero-gloss-cap',
          interactive && 'aero-interactive',
          className
        )}
        {...props}
      >
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }
);

GlossyCard.displayName = 'GlossyCard';
