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
  { label: 'Stack', href: '#stack' },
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
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const id = window.setInterval(() => setTime(formatManilaHourMinute()), 15000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(id);
    };
  }, []);

  const handleThemeClick = () => {
    onToggleTheme();
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-[var(--hairline)] bg-[var(--bg-canvas)]/78 backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <div className="flex items-center gap-3.5">
          <a
            href="#top"
            className="font-display text-[15px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] whitespace-nowrap transition-colors hover:text-[#0088ff] dark:hover:text-[#42e4ff]"
          >
            {PROFILE.name}
          </a>
          <span className="hidden h-3.5 w-[1px] bg-[var(--hairline)] sm:inline-block" />
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38db3a] shadow-[0_0_8px_#38db3a]" />
            {PROFILE.location} · {time}
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>{link.label}</span>
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#00b0ff] via-[#00e6be] to-[#4ee638] transition-transform duration-250 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* Frutiger Aero Gel-Orb Theme Toggle */}
          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 bg-gradient-to-b from-[#d8f6ff] via-[#7ae4ff] to-[#26ebc4] text-[#032133] shadow-[0_6px_18px_-4px_rgba(0,180,255,0.6),inset_0_2px_2px_rgba(255,255,255,0.95)] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_24px_-2px_rgba(0,210,255,0.82)] dark:border-[#56e4ff]/50 dark:from-[#12486e] dark:via-[#082c48] dark:to-[#07403a] dark:text-[#66f2ff] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0.5 h-3.5 rounded-full bg-gradient-to-b from-white/80 to-transparent dark:from-white/25"
            />
            <motion.span
              key={theme}
              initial={{ rotate: -80, scale: 0.65, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="relative z-10 flex items-center justify-center"
            >
              {theme === 'light' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[var(--hairline)] bg-[var(--bg-elevated-strong)] px-5 py-4 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[#00b0ff]/12"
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
