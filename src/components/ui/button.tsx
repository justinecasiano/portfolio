import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--ring-focus) disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        aero: 'aero-btn-primary text-[#032030]',
        glass:
          'aero-glass aero-interactive text-(--text-primary) hover:text-[#007ee6] dark:hover:text-[#2edbff]',
        ghost:
          'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-subtle)',
        outline:
          'border border-(--border-glass-strong) bg-transparent text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle) hover:shadow-(--shadow-hover)',
      },
      size: {
        sm: 'h-8 px-3.5 text-xs',
        md: 'h-10 px-5 text-sm',
        lg: 'h-12 px-7 text-sm tracking-tight',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'glass',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
