import { Icon } from '@iconify/react';
import { BRAND_ICONS, type TechIconId } from './brandIconData';
import { cn } from '@/lib/utils';

export type { TechIconId };

const INVERT_IN_DARK = new Set<TechIconId>([
  'nextjs',
  'langgraph',
  'openai',
  'three',
  'github',
  'x',
  'zendesk',
]);

interface TechIconProps {
  id: TechIconId;
  className?: string;
}

export function TechIcon({ id, className }: TechIconProps) {
  const iconData = BRAND_ICONS[id];
  const needsDarkInvert = INVERT_IN_DARK.has(id);

  return (
    <span
      className={cn(
        'inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center',
        className
      )}
    >
      <Icon
        icon={iconData}
        aria-hidden="true"
        className={cn(
          'max-h-full max-w-full h-full w-full object-contain',
          needsDarkInvert && 'dark:invert dark:brightness-110'
        )}
      />
    </span>
  );
}
