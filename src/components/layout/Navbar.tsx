import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import type { ThemeMode } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'Work', href: '#projects' },
  { label: 'Background', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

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

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(formatManilaHourMinute);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    const id = window.setInterval(
      () => setTime(formatManilaHourMinute()),
      15000
    );
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.clearInterval(id);
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
        scrolled ? 'bg-(--bg-canvas)/78 backdrop-blur-xl' : 'bg-transparent'
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <div className="flex items-center gap-3.5">
          <a
            href="#top"
            className="font-display text-[15px] font-semibold tracking-[-0.03em] text-(--text-primary) whitespace-nowrap transition-colors hover:text-(--aero-ink)"
          >
            {PROFILE.name}
          </a>
          <span className="hidden h-3.5 w-px bg-(--hairline) sm:inline-block" />
          <span className="hidden items-center gap-1.5 font-mono text-xs tabular-nums text-(--text-muted) whitespace-nowrap sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: 'var(--aero-3)',
              }}
            />
            {PROFILE.location} · {time}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1 text-[15px] font-medium text-(--text-secondary) transition-colors hover:text-(--text-primary)"
                >
                  <span>{link.label}</span>
                  <span className="aero-bar-gradient absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-250 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* Aurora Prism Gel-Orb Light/Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="aero-orb-btn relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 transition-transform duration-200 hover:scale-105 dark:border-(--border-glass-strong) cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0.5 h-3.5 rounded-full bg-linear-to-b from-white/80 to-transparent dark:from-white/25"
            />
            <motion.span
              key={theme}
              initial={{ rotate: -80, scale: 0.65, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="relative z-10 flex items-center justify-center"
            >
              {theme === 'light' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-(--border-glass) bg-(--bg-elevated) text-(--text-primary) md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="bg-(--bg-elevated-strong) px-5 py-4 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-(--text-primary) hover:bg-(--aero-soft)"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
