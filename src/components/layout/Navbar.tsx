import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import {
  AERO_PALETTE_LIST,
  AERO_PALETTES,
  type AeroPaletteId,
} from '@/data/palettes';
import {
  AERO_BACKDROP_LIST,
  AERO_BACKDROPS,
  type AeroBackdropId,
} from '@/data/backgrounds';
import type { ThemeMode } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  paletteId: AeroPaletteId;
  onSelectPalette: (id: AeroPaletteId) => void;
  backdropId: AeroBackdropId;
  onSelectBackdrop: (id: AeroBackdropId) => void;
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

function GlossyOrbSwatch({
  swatch,
  size = 'sm',
}: {
  swatch: [string, string, string];
  size?: 'sm' | 'md';
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 overflow-hidden rounded-full border border-white/85 dark:border-white/35',
        size === 'sm' ? 'h-4.5 w-4.5' : 'h-6 w-6'
      )}
      style={{
        background: `linear-gradient(135deg, ${swatch[0]} 0%, ${swatch[1]} 52%, ${swatch[2]} 100%)`,
        boxShadow: `0 3px 10px -2px ${swatch[0]}80, inset 0 1.5px 2px rgba(255,255,255,0.9)`,
      }}
    >
      <span className="pointer-events-none absolute inset-x-0.5 top-0.5 h-[44%] rounded-full bg-linear-to-b from-white/85 to-transparent" />
    </span>
  );
}

function BackdropMiniPreview({
  background,
  size = 'sm',
}: {
  background: string;
  size?: 'sm' | 'md';
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 overflow-hidden border border-(--border-glass-strong) bg-(--bg-canvas)',
        size === 'sm' ? 'h-4.5 w-6 rounded-md' : 'h-7 w-10 rounded-lg'
      )}
    >
      <span
        className="absolute inset-0 opacity-85"
        style={{ background }}
      />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-linear-to-b from-white/55 to-transparent dark:from-white/18" />
    </span>
  );
}

export function Navbar({
  theme,
  onToggleTheme,
  paletteId,
  onSelectPalette,
  backdropId,
  onSelectBackdrop,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'palette' | 'backdrop' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(formatManilaHourMinute);
  const controlsRef = useRef<HTMLDivElement>(null);

  const activePalette = AERO_PALETTES[paletteId];
  const activeBackdrop = AERO_BACKDROPS[backdropId];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const id = window.setInterval(
      () => setTime(formatManilaHourMinute()),
      15000
    );
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (controlsRef.current && !controlsRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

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
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-(--text-muted) whitespace-nowrap sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: 'var(--aero-3)',
                boxShadow: '0 0 8px var(--aero-3)',
              }}
            />
            {PROFILE.location} · {time}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-5">
          <ul className="hidden items-center gap-5 md:flex lg:gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1 text-[13px] font-medium text-(--text-secondary) transition-colors hover:text-(--text-primary)"
                >
                  <span>{link.label}</span>
                  <span className="aero-bar-gradient absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-250 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div ref={controlsRef} className="flex items-center gap-1.5 sm:gap-2">
            {/* 6-Palette Frutiger Aero Color Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'palette' ? null : 'palette'))
                }
                aria-haspopup="listbox"
                aria-expanded={openMenu === 'palette'}
                aria-label={`Color palette: ${activePalette.name}`}
                title={`Color palette: ${activePalette.name}`}
                className="aero-glass aero-interactive flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-(--text-primary) cursor-pointer"
              >
                <GlossyOrbSwatch swatch={activePalette.swatch} size="sm" />
                <span className="hidden text-[11px] font-semibold tracking-tight xl:inline">
                  {activePalette.name}
                </span>
                <ChevronDown
                  className={cn(
                    'h-3 w-3 text-(--text-muted) transition-transform duration-200',
                    openMenu === 'palette' && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'palette' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    role="listbox"
                    aria-label="Choose Frutiger Aero color palette"
                    className="aero-glass aero-gloss-cap absolute right-0 mt-2.5 w-68 overflow-hidden rounded-3xl p-2 shadow-xl"
                  >
                    <div className="relative z-10 flex items-center justify-between px-3 pt-1.5 pb-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
                        Color Palette
                      </span>
                      <span className="font-mono text-[10px] text-(--aero-ink)">
                        6 themes
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      {AERO_PALETTE_LIST.map((item) => {
                        const selected = item.id === paletteId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => onSelectPalette(item.id)}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors cursor-pointer',
                              selected
                                ? 'bg-(--aero-soft) text-(--text-primary)'
                                : 'text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)'
                            )}
                          >
                            <GlossyOrbSwatch swatch={item.swatch} size="md" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate font-display text-xs font-semibold text-(--text-primary)">
                                  {item.name}
                                </span>
                                {selected && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-(--aero-ink)" />
                                )}
                              </div>
                              <p className="truncate text-[11px] text-(--text-muted)">
                                {item.tagline}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 7-Layout Background Color Distribution Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === 'backdrop' ? null : 'backdrop'
                  )
                }
                aria-haspopup="listbox"
                aria-expanded={openMenu === 'backdrop'}
                aria-label={`Background distribution: ${activeBackdrop.name}`}
                title={`Background layout: ${activeBackdrop.name}`}
                className="aero-glass aero-interactive flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-(--text-primary) cursor-pointer"
              >
                <BackdropMiniPreview
                  background={activeBackdrop.previewBackground}
                  size="sm"
                />
                <ChevronDown
                  className={cn(
                    'h-3 w-3 text-(--text-muted) transition-transform duration-200',
                    openMenu === 'backdrop' && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'backdrop' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    role="listbox"
                    aria-label="Choose background color distribution"
                    className="aero-glass aero-gloss-cap absolute right-0 mt-2.5 w-72 overflow-hidden rounded-3xl p-2 shadow-xl"
                  >
                    <div className="relative z-10 flex items-center justify-between px-3 pt-1.5 pb-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
                        Background Flow
                      </span>
                      <span className="font-mono text-[10px] text-(--aero-ink)">
                        7 layouts
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      {AERO_BACKDROP_LIST.map((item) => {
                        const selected = item.id === backdropId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => onSelectBackdrop(item.id)}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition-colors cursor-pointer',
                              selected
                                ? 'bg-(--aero-soft) text-(--text-primary)'
                                : 'text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)'
                            )}
                          >
                            <BackdropMiniPreview
                              background={item.previewBackground}
                              size="md"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate font-display text-xs font-semibold text-(--text-primary)">
                                  {item.name}
                                </span>
                                {selected && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-(--aero-ink)" />
                                )}
                              </div>
                              <p className="truncate text-[11px] text-(--text-muted)">
                                {item.tagline}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Frutiger Aero Gel-Orb Light/Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="aero-orb-btn relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 transition-transform duration-200 hover:scale-110 dark:border-(--border-glass-strong) cursor-pointer"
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-(--border-glass) bg-(--bg-elevated) text-(--text-primary) md:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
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
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-(--text-primary) hover:bg-(--aero-soft)"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-3 border-t border-(--hairline) pt-3">
              <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-widest text-(--text-muted)">
                Palette · {activePalette.name}
              </p>
              <div className="flex flex-wrap items-center gap-2 px-3">
                {AERO_PALETTE_LIST.map((item) => {
                  const selected = item.id === paletteId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectPalette(item.id)}
                      aria-label={item.name}
                      className={cn(
                        'rounded-full p-1 transition-transform cursor-pointer',
                        selected
                          ? 'scale-110 ring-2 ring-(--aero-1)'
                          : 'opacity-80 hover:opacity-100'
                      )}
                    >
                      <GlossyOrbSwatch swatch={item.swatch} size="md" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 border-t border-(--hairline) pt-3">
              <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-widest text-(--text-muted)">
                Background Flow · {activeBackdrop.name}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 px-3">
                {AERO_BACKDROP_LIST.map((item) => {
                  const selected = item.id === backdropId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectBackdrop(item.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                        selected
                          ? 'border-(--aero-1) bg-(--aero-soft) text-(--text-primary)'
                          : 'border-(--border-glass) bg-(--bg-elevated) text-(--text-secondary)'
                      )}
                    >
                      <BackdropMiniPreview
                        background={item.previewBackground}
                        size="sm"
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
