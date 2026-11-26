import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        sky: 'border-[#00a8ff]/30 bg-[#00a8ff]/10 text-[#0073cc] dark:border-[#2edbff]/35 dark:bg-[#2edbff]/12 dark:text-[#6ee8ff]',
        aqua: 'border-[#00dfb8]/35 bg-[#00dfb8]/12 text-[#007d68] dark:border-[#26f5c8]/35 dark:bg-[#26f5c8]/12 dark:text-[#5ffad8]',
        lime: 'border-[#44d936]/35 bg-[#44d936]/12 text-[#1f7d18] dark:border-[#7cff59]/35 dark:bg-[#7cff59]/12 dark:text-[#98ff7d]',
        glass:
          'border-[var(--border-glass)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] backdrop-blur-md',
      },
    },
    defaultVariants: {
      variant: 'glass',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
