import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Medal,
  Pause,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { AWARDS, EDUCATION } from '@/data/experience';
import { TechIcon, type TechIconId } from '@/components/icons/TechIcon';
import { cn } from '@/lib/utils';

type SlideAccent = 'sapphire-mint' | 'champion-gold' | 'orchid-crystal' | 'mint-azure';

interface CredentialSlide {
  id: string;
  kind: 'Education' | 'Recognition';
  dockTitle: string;
  dockMeta: string;
  badge: string;
  crestCaption: string;
  period: string;
  title: string;
  subtitle: string;
  location: string;
  detail: string;
  chips: string[];
  accent: SlideAccent;
  icon: 'graduation' | 'trophy' | 'medal' | 'award';
  techIcon?: TechIconId;
}

const SLIDES: CredentialSlide[] = [
  {
    id: 'cred-umak',
    kind: 'Education',
    dockTitle: 'University of Makati',
    dockMeta: "Dean's Lister · BSCS",
    badge: EDUCATION[0].honor,
    crestCaption: "DEAN'S LIST",
    period: EDUCATION[0].period,
    title: EDUCATION[0].school,
    subtitle: EDUCATION[0].program,
    location: EDUCATION[0].location,
    detail: EDUCATION[0].detail,
    chips: ['BSCS Application Dev', "Consistent Dean's Lister", 'Expected 2027'],
    accent: 'sapphire-mint',
    icon: 'graduation',
  },
  {
    id: 'cred-java',
    kind: 'Recognition',
    dockTitle: 'Java Champion',
    dockMeta: '1st Place · 2024',
    badge: AWARDS[0].rank,
    crestCaption: '1ST PLACE',
    period: AWARDS[0].period,
    title: AWARDS[0].event,
    subtitle: AWARDS[0].category,
    location: 'University of Makati',
    detail: AWARDS[0].summary,
    chips: ['Java', '1st Place Champion', 'Timed Pair-Programming'],
    accent: 'champion-gold',
    icon: 'trophy',
    techIcon: AWARDS[0].techIcon,
  },
  {
    id: 'cred-csharp',
    kind: 'Recognition',
    dockTitle: 'C# 2nd Runner-Up',
    dockMeta: 'Podium · 2025',
    badge: AWARDS[1].rank,
    crestCaption: 'TOP 3 PODIUM',
    period: AWARDS[1].period,
    title: AWARDS[1].event,
    subtitle: AWARDS[1].category,
    location: 'University of Makati',
    detail: AWARDS[1].summary,
    chips: ['C#', '2nd Runner-Up', 'Timed Pair-Programming'],
    accent: 'orchid-crystal',
    icon: 'medal',
    techIcon: AWARDS[1].techIcon,
  },
  {
    id: 'cred-hsu',
    kind: 'Education',
    dockTitle: 'Higher School ng UMak',
    dockMeta: 'High Honors · SHS',
    badge: EDUCATION[1].honor,
    crestCaption: 'HIGH HONORS',
    period: EDUCATION[1].period,
    title: EDUCATION[1].school,
    subtitle: EDUCATION[1].program,
    location: EDUCATION[1].location,
    detail: EDUCATION[1].detail,
    chips: ['Computer Programming', 'High Honors', '2021 - 2023'],
    accent: 'mint-azure',
    icon: 'award',
  },
];

const ACCENT_STYLES: Record<
  SlideAccent,
  {
    topBar: string;
    orbGradient: string;
    halo: string;
    ringBorder: string;
    iconColor: string;
    badgeClass: string;
  }
> = {
  'sapphire-mint': {
    topBar: 'linear-gradient(90deg, var(--aero-1) 0%, var(--aero-2) 52%, var(--aero-3) 100%)',
    orbGradient:
      'radial-gradient(125% 125% at 30% 22%, rgba(255,255,255,0.95) 0%, rgba(191,219,254,0.88) 38%, rgba(167,243,208,0.82) 76%, rgba(196,181,253,0.9) 100%)',
    halo: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.28), rgba(45,212,191,0.18) 46%, transparent 72%)',
    ringBorder: 'border-(--aero-1)/35',
    iconColor: 'text-[#1d4ed8] dark:text-[#1e1b4b]',
    badgeClass: 'aero-badge-impact',
  },
  'champion-gold': {
    topBar: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 42%, var(--aero-2) 100%)',
    orbGradient:
      'radial-gradient(125% 125% at 30% 22%, rgba(255,255,255,0.96) 0%, rgba(254,243,199,0.94) 36%, rgba(252,211,77,0.86) 72%, rgba(216,180,254,0.88) 100%)',
    halo: 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.28), rgba(168,85,247,0.18) 48%, transparent 72%)',
    ringBorder: 'border-amber-400/45',
    iconColor: 'text-[#92400e] dark:text-[#78350f]',
    badgeClass:
      'border border-amber-500/45 bg-amber-500/14 text-amber-800 dark:border-amber-400/45 dark:bg-amber-400/15 dark:text-amber-300',
  },
  'orchid-crystal': {
    topBar: 'linear-gradient(90deg, var(--aero-2) 0%, var(--aero-1) 55%, var(--aero-3) 100%)',
    orbGradient:
      'radial-gradient(125% 125% at 30% 22%, rgba(255,255,255,0.96) 0%, rgba(233,213,255,0.9) 40%, rgba(191,219,254,0.86) 76%, rgba(167,243,208,0.84) 100%)',
    halo: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.28), rgba(59,130,246,0.18) 46%, transparent 72%)',
    ringBorder: 'border-(--aero-2)/40',
    iconColor: 'text-[#6d28d9] dark:text-[#3b0764]',
    badgeClass:
      'border border-(--border-glass-strong) bg-(--aero-soft) text-(--aero-ink)',
  },
  'mint-azure': {
    topBar: 'linear-gradient(90deg, var(--aero-3) 0%, var(--aero-1) 60%, var(--aero-2) 100%)',
    orbGradient:
      'radial-gradient(125% 125% at 30% 22%, rgba(255,255,255,0.96) 0%, rgba(204,251,241,0.92) 40%, rgba(186,230,253,0.86) 76%, rgba(221,214,254,0.84) 100%)',
    halo: 'radial-gradient(circle at 50% 50%, rgba(45,212,191,0.28), rgba(59,130,246,0.18) 46%, transparent 72%)',
    ringBorder: 'border-(--aero-3)/45',
    iconColor: 'text-[#0f766e] dark:text-[#134e4a]',
    badgeClass: 'aero-badge-impact',
  },
};

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const AUTO_ADVANCE_MS = 4000;

function SlideIcon({
  icon,
  className,
}: {
  icon: CredentialSlide['icon'];
  className?: string;
}) {
  if (icon === 'graduation') return <GraduationCap className={className} />;
  if (icon === 'trophy') return <Trophy className={className} />;
  if (icon === 'medal') return <Medal className={className} />;
  return <Award className={className} />;
}

export function CredentialsShowcase({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(true);

  const total = SLIDES.length;
  const current = SLIDES[activeIndex];
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;
  const prevSlideData = SLIDES[prevIdx];
  const nextSlideData = SLIDES[nextIdx];
  const accent = ACCENT_STYLES[current.accent];
  const isTimerPaused = !autoPlay || isCardHovered || !inView;

  const stepBy = useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  const goTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      const forwardDist = (targetIdx - activeIndex + total) % total;
      const backwardDist = (activeIndex - targetIdx + total) % total;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIndex(targetIdx);
    },
    [activeIndex, total]
  );

  // Only advance while the section is visible on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const remainingMsRef = useRef(AUTO_ADVANCE_MS);
  const lastSlideRef = useRef(activeIndex);

  // Automatically advance every 4s, staying perfectly synced with the CSS progress bar across pauses
  useEffect(() => {
    if (lastSlideRef.current !== activeIndex) {
      lastSlideRef.current = activeIndex;
      remainingMsRef.current = AUTO_ADVANCE_MS;
    }

    if (isTimerPaused) return;

    const startedAt = performance.now();
    const id = window.setTimeout(() => {
      remainingMsRef.current = AUTO_ADVANCE_MS;
      stepBy(1);
    }, Math.max(120, remainingMsRef.current));

    return () => {
      window.clearTimeout(id);
      const elapsed = performance.now() - startedAt;
      remainingMsRef.current = Math.max(120, remainingMsRef.current - elapsed);
    };
  }, [activeIndex, isTimerPaused, stepBy]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      stepBy(1);
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      stepBy(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const cardVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * 64, scale: 0.94 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir * -64, scale: 0.94 },
  };

  return (
    <section
      id="credentials"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Education and recognition"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative z-10 border-t border-(--hairline) py-20 outline-none sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
              Education &amp; recognition
            </h2>
            <p className="mt-2 max-w-lg text-sm text-(--text-secondary)">
              Academic honors and competitive programming awards.
            </p>
          </div>

          {/* Glossy Aero Controls Pill */}
          <div className="aero-glass inline-flex items-center gap-1 self-start rounded-full p-1.5 sm:self-auto">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'Pause auto-advance' : 'Resume auto-advance'}
              title={autoPlay ? 'Pause auto-advance' : 'Resume auto-advance'}
              className="flex h-9 w-9 items-center justify-center rounded-full text-(--text-muted) transition-colors hover:bg-(--aero-soft) hover:text-(--text-primary) cursor-pointer"
            >
              {autoPlay ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full text-(--text-secondary) transition-colors hover:bg-(--aero-soft) hover:text-(--text-primary) cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[46px] text-center font-mono text-xs font-semibold tabular-nums text-(--text-primary)">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full text-(--text-secondary) transition-colors hover:bg-(--aero-soft) hover:text-(--text-primary) cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D-Inspired Perspective Stage with Peeking Side Cards */}
        <div className="relative mt-10">
          {/* Dynamic Aurora Stage Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-full opacity-45 transition-opacity duration-300 dark:opacity-90"
            style={{ background: accent.halo }}
          />

          <div className="relative flex items-center justify-center">
            {/* Left Peeking Frosted Card (Desktop) */}
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label={`Previous: ${prevSlideData.title}`}
              className="aero-glass aero-carousel-peek hidden lg:flex lg:w-[270px] shrink-0 flex-col justify-between rounded-3xl p-5 text-left opacity-65 -mr-14 z-10 scale-[0.9] -rotate-2 cursor-pointer"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border-glass) bg-(--bg-elevated-strong)/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-(--aero-ink)">
                  <SlideIcon icon={prevSlideData.icon} className="h-3 w-3" />
                  {prevSlideData.badge}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-(--text-primary) line-clamp-1">
                  {prevSlideData.title}
                </h3>
                <p className="mt-0.5 text-xs text-(--text-secondary) line-clamp-2">
                  {prevSlideData.subtitle}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-(--text-muted)">
                {prevSlideData.period}
              </p>
            </button>

            {/* Center Spotlight Carousel Stage */}
            <div
              className="relative z-20 w-full max-w-3xl"
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
            >
              <div className="relative min-h-[380px] sm:min-h-[328px]">
                <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                  <motion.article
                    key={current.id}
                    custom={direction}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: reducedMotion ? 0.14 : 0.28,
                      ease: EASE_OUT,
                    }}
                    drag={reducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.16}
                    onDragEnd={handleDragEnd}
                    className="aero-glass aero-gloss-cap w-full overflow-hidden rounded-[2rem] shadow-(--shadow-hover) cursor-grab active:cursor-grabbing"
                  >
                    {/* Top Prism Accent Rail */}
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full"
                      style={{ background: accent.topBar }}
                    />

                    {/* Subtle Floating Aero Glass Droplets Inside Card */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-10 h-56 w-56 rounded-full opacity-50 blur-2xl"
                      style={{ background: accent.halo }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-14 left-1/3 h-40 w-40 rounded-full opacity-35 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, var(--mesh-lime), transparent 70%)',
                      }}
                    />

                    <div className="relative z-10 grid grid-cols-1 gap-7 p-6 sm:grid-cols-12 sm:items-center sm:p-9">
                      {/* Left Content Column */}
                      <div className="sm:col-span-7 lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold',
                              accent.badgeClass
                            )}
                          >
                            <SlideIcon icon={current.icon} className="h-3.5 w-3.5" />
                            {current.badge}
                          </span>
                          <span className="font-mono text-xs font-medium tabular-nums text-(--text-muted)">
                            {current.period}
                          </span>
                        </div>

                        <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-(--text-muted)">
                          {current.kind} · {current.location}
                        </p>

                        <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-[32px] sm:leading-[1.15]">
                          {current.title}
                        </h3>

                        <p className="mt-1.5 text-sm font-semibold text-(--aero-ink) sm:text-[15px]">
                          {current.subtitle}
                        </p>

                        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-(--text-secondary)">
                          {current.detail}
                        </p>

                        {/* Credential Micro-Chips */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {current.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border border-(--border-glass) bg-(--bg-elevated-strong)/75 px-3 py-1 font-mono text-[11px] font-medium text-(--text-secondary)"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Visual Glossy Crest Medallion */}
                      <div className="flex flex-col items-center justify-center sm:col-span-5 lg:col-span-4">
                        <div className="relative flex h-44 w-44 items-center justify-center">
                          {/* Outer Concentric Glass Halo Ring */}
                          <div
                            aria-hidden="true"
                            className={cn(
                              'absolute inset-0 rounded-full border bg-(--bg-elevated)/30',
                              accent.ringBorder
                            )}
                          />
                          {/* Inner Dashed Orbit Ring */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-3.5 rounded-full border border-dashed border-(--border-glass-strong)/70"
                          />

                          {/* Decorative Tiny Glass Droplets */}
                          <span
                            aria-hidden="true"
                            className="aero-bubble pointer-events-none absolute left-2 top-6 h-4 w-4 opacity-85"
                          />
                          <span
                            aria-hidden="true"
                            className="aero-bubble pointer-events-none absolute bottom-7 right-1.5 h-3.5 w-3.5 opacity-80"
                          />

                          {/* Floating Mini Tech/Sparkle Orb on Top-Right */}
                          <div
                            aria-hidden="true"
                            className="aero-bubble pointer-events-none absolute right-1.5 top-2 z-20 flex h-11 w-11 items-center justify-center"
                          >
                            {current.techIcon ? (
                              <TechIcon
                                id={current.techIcon}
                                className="relative z-10 h-5.5 w-5.5"
                              />
                            ) : (
                              <Sparkles className="relative z-10 h-4.5 w-4.5 text-(--aero-ink)" />
                            )}
                          </div>

                          {/* Central 3D Frutiger Aero Jewel Orb */}
                          <div
                            className="aero-crest-orb relative z-10 flex h-28 w-28 items-center justify-center"
                            style={{ background: accent.orbGradient }}
                          >
                            <SlideIcon
                              icon={current.icon}
                              className={cn('relative z-10 h-11 w-11', accent.iconColor)}
                            />
                          </div>

                          {/* Glossy Ribbon Tag at Bottom of Crest */}
                          <span className="aero-glass absolute -bottom-1.5 z-20 rounded-full px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-(--text-primary)">
                            {current.crestCaption}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Peeking Frosted Card (Desktop) */}
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label={`Next: ${nextSlideData.title}`}
              className="aero-glass aero-carousel-peek hidden lg:flex lg:w-[270px] shrink-0 flex-col justify-between rounded-3xl p-5 text-left opacity-65 -ml-14 z-10 scale-[0.9] rotate-2 cursor-pointer"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border-glass) bg-(--bg-elevated-strong)/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-(--aero-ink)">
                  <SlideIcon icon={nextSlideData.icon} className="h-3 w-3" />
                  {nextSlideData.badge}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-(--text-primary) line-clamp-1">
                  {nextSlideData.title}
                </h3>
                <p className="mt-0.5 text-xs text-(--text-secondary) line-clamp-2">
                  {nextSlideData.subtitle}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-(--text-muted)">
                {nextSlideData.period}
              </p>
            </button>
          </div>
        </div>

        {/* Bottom Interactive Slide Dock */}
        <div
          role="tablist"
          aria-label="Select credential slide"
          className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goTo(idx)}
                className={cn(
                  'relative overflow-hidden rounded-2xl border px-3.5 py-3 text-left transition-[border-color,background-color,color] duration-200 cursor-pointer',
                  active
                    ? 'border-(--aero-1) text-(--text-primary)'
                    : 'border-(--border-glass) bg-(--bg-elevated)/65 text-(--text-secondary) hover:border-(--border-hover) hover:text-(--text-primary)'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="credentials-dock-active"
                    transition={
                      reducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', duration: 0.36, bounce: 0.14 }
                    }
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-(--bg-elevated-strong)"
                    style={{
                      boxShadow:
                        '0 8px 22px -10px var(--aero-glow-1), inset 0 1px 0 var(--specular-top)',
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-2">
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border',
                      active
                        ? 'border-(--aero-1)/50 bg-(--aero-soft) text-(--aero-ink)'
                        : 'border-(--border-glass) bg-(--bg-elevated) text-(--text-muted)'
                    )}
                  >
                    <SlideIcon icon={slide.icon} className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-(--text-primary)">
                      {slide.dockTitle}
                    </p>
                    <p className="truncate font-mono text-[10px] text-(--aero-ink)">
                      {slide.dockMeta}
                    </p>
                  </div>
                </div>

                {/* Active Bottom Prism Auto-Advance Progress Track */}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full bg-(--border-glass)"
                  >
                    <span
                      key={`${slide.id}-${activeIndex}`}
                      data-paused={isTimerPaused ? 'true' : 'false'}
                      style={
                        {
                          '--carousel-duration': `${AUTO_ADVANCE_MS}ms`,
                        } as CSSProperties
                      }
                      className={cn(
                        'aero-bar-gradient block h-full w-full rounded-full',
                        autoPlay && !reducedMotion
                          ? 'aero-carousel-progress-bar'
                          : 'scale-x-100'
                      )}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
