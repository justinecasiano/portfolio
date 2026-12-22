import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/profile';

interface FooterTelemetryProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

function formatManilaHourMinute() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '08:00 AM';
  }
}

export function FooterTelemetry({
  reducedMotion,
  onToggleReducedMotion,
}: FooterTelemetryProps) {
  const [manilaTime, setManilaTime] = useState(formatManilaHourMinute);

  useEffect(() => {
    const id = window.setInterval(() => setManilaTime(formatManilaHourMinute()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer
      id="site-footer"
      className="relative z-10 border-t border-(--hairline) bg-(--bg-canvas)/70 backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs tabular-nums text-(--text-muted)">
          <span className="inline-flex items-center gap-2 text-(--text-primary)">
            <span
              className="relative inline-flex h-2 w-2 rounded-full aero-beacon"
              style={{ backgroundColor: 'var(--aero-3)', color: 'var(--aero-3)' }}
            />
            <span>{PROFILE.location}</span>
            <span className="text-(--text-secondary)">{manilaTime} PHT</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-(--text-muted)">
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-(--border-glass) bg-(--bg-elevated) px-3.5 py-1.5 font-mono text-xs text-(--text-secondary) transition-colors hover:border-(--border-hover) hover:text-(--text-primary) cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-(--aero-1)" />
            <span>3D &amp; Motion: {reducedMotion ? 'Off' : 'On'}</span>
          </button>

          <span className="font-mono text-xs">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
