import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { AWARDS, EDUCATION } from '@/data/experience';
import { TechIcon, type TechIconId } from '@/components/icons/TechIcon';
import { cn } from '@/lib/utils';

type PanelVariant = 'umak' | 'java' | 'csharp' | 'hsu';

interface CredentialSlide {
  id: string;
  variant: PanelVariant;
  category: string;
  location: string;
  period: string;
  title: string;
  subtitle: string;
  detail: string;
  footerLabel: string;
  visualKicker: string;
  visualHeadline: string;
  visualSub: string;
  techIcon?: TechIconId;
  panelWashLight: string;
  panelWashDark: string;
}

const SLIDES: CredentialSlide[] = [
  {
    id: 'slide-umak',
    variant: 'umak',
    category: 'Education',
    location: EDUCATION[0].location,
    period: EDUCATION[0].period,
    title: EDUCATION[0].school,
    subtitle: EDUCATION[0].program,
    detail: EDUCATION[0].detail,
    footerLabel: EDUCATION[0].honor,
    visualKicker: 'BS Computer Science',
    visualHeadline: "Dean's Lister",
    visualSub: 'Consistent academic standing · 2023 - 2027',
    panelWashLight:
      'radial-gradient(120% 110% at 15% 15%, rgba(59,130,246,0.16) 0%, rgba(168,85,247,0.08) 48%, rgba(45,212,191,0.12) 100%)',
    panelWashDark:
      'radial-gradient(120% 110% at 15% 15%, rgba(96,165,250,0.24) 0%, rgba(192,132,252,0.14) 48%, rgba(94,234,212,0.16) 100%)',
  },
  {
    id: 'slide-java',
    variant: 'java',
    category: 'Competition',
    location: 'University of Makati',
    period: AWARDS[0].period,
    title: AWARDS[0].event,
    subtitle: AWARDS[0].category,
    detail: AWARDS[0].summary,
    footerLabel: 'Timed pair-programming competition',
    visualKicker: 'Java Programming',
    visualHeadline: '1st Place',
    visualSub: 'Champion · Oct - Nov 2024',
    techIcon: AWARDS[0].techIcon,
    panelWashLight:
      'radial-gradient(120% 110% at 15% 15%, rgba(245,158,11,0.17) 0%, rgba(251,191,36,0.08) 48%, rgba(168,85,247,0.1) 100%)',
    panelWashDark:
      'radial-gradient(120% 110% at 15% 15%, rgba(251,191,36,0.22) 0%, rgba(245,158,11,0.12) 48%, rgba(192,132,252,0.14) 100%)',
  },
  {
    id: 'slide-csharp',
    variant: 'csharp',
    category: 'Competition',
    location: 'University of Makati',
    period: AWARDS[1].period,
    title: AWARDS[1].event,
    subtitle: AWARDS[1].category,
    detail: AWARDS[1].summary,
    footerLabel: 'Timed pair-programming competition',
    visualKicker: 'C# Programming',
    visualHeadline: '2nd Runner-Up',
    visualSub: 'Podium finish · Oct 2025',
    techIcon: AWARDS[1].techIcon,
    panelWashLight:
      'radial-gradient(120% 110% at 15% 15%, rgba(168,85,247,0.16) 0%, rgba(59,130,246,0.1) 52%, rgba(45,212,191,0.1) 100%)',
    panelWashDark:
      'radial-gradient(120% 110% at 15% 15%, rgba(192,132,252,0.24) 0%, rgba(96,165,250,0.16) 52%, rgba(94,234,212,0.12) 100%)',
  },
  {
    id: 'slide-hsu',
    variant: 'hsu',
    category: 'Education',
    location: EDUCATION[1].location,
    period: EDUCATION[1].period,
    title: EDUCATION[1].school,
    subtitle: EDUCATION[1].program,
    detail: EDUCATION[1].detail,
    footerLabel: EDUCATION[1].honor,
    visualKicker: 'Senior High School',
    visualHeadline: 'High Honors',
    visualSub: 'Computer Programming Track · 2021 - 2023',
    panelWashLight:
      'radial-gradient(120% 110% at 15% 15%, rgba(45,212,191,0.16) 0%, rgba(56,189,248,0.1) 52%, rgba(168,85,247,0.08) 100%)',
    panelWashDark:
      'radial-gradient(120% 110% at 15% 15%, rgba(94,234,212,0.22) 0%, rgba(96,165,250,0.14) 52%, rgba(192,132,252,0.12) 100%)',
  },
];

const AUTO_ADVANCE_MS = 4500;
const DESKTOP_GAP_PX = 28;
const MOBILE_GAP_PX = 20;

export function CredentialsShowcase({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(true);
  const [metrics, setMetrics] = useState({
    viewportWidth: 1280,
    cardWidth: 820,
    gap: DESKTOP_GAP_PX,
    isMobile: false,
  });

  const total = SLIDES.length;
  const isTimerPaused = !autoPlay || isHovered || !inView;

  // Measure full-bleed carousel stage so the active slide stays cleanly centered without hard clipping
  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const update = () => {
      const vw = el.clientWidth;
      if (!vw) return;
      const mobile = vw < 768;
      const gap = mobile ? MOBILE_GAP_PX : DESKTOP_GAP_PX;
      // On mobile: clean single full card matching page px-5 margins. On desktop: crisp ~820px exhibit centered with soft-feathered side slides.
      const cardWidth = mobile
        ? Math.max(260, vw - 40)
        : Math.min(820, Math.round(vw * 0.72));
      setMetrics({
        viewportWidth: vw,
        cardWidth,
        gap,
        isMobile: mobile,
      });
    };

    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  // Pause auto-advance when scrolled out of view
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

  // Always center the active slide cleanly inside the full-bleed stage
  const { viewportWidth, cardWidth, gap, isMobile } = metrics;
  const stride = cardWidth + gap;
  const baseCenterX = (viewportWidth - cardWidth) / 2;
  const trackX = baseCenterX - activeIndex * stride;
  const maxDragX = baseCenterX;
  const minDragX = baseCenterX - (total - 1) * stride;

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -340) {
      stepBy(1);
    } else if (info.offset.x > 50 || info.velocity.x > 340) {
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
        {/* Clean Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
              Education &amp; recognition
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-(--text-secondary)">
              Academic standing and timed programming competition placements.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous slide"
              className="aero-glass flex h-10 w-10 items-center justify-center rounded-full text-(--text-secondary) transition-[transform,border-color,color] duration-150 ease-out hover:border-(--aero-1) hover:text-(--text-primary) active:scale-[0.97] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next slide"
              className="aero-glass flex h-10 w-10 items-center justify-center rounded-full text-(--text-secondary) transition-[transform,border-color,color] duration-150 ease-out hover:border-(--aero-1) hover:text-(--text-primary) active:scale-[0.97] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Horizontal Carousel Track with Soft Edge Feathering (Zero Hard Clipping) */}
      <div
        ref={viewportRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={
          isMobile
            ? undefined
            : {
                maskImage:
                  'linear-gradient(90deg, transparent 0%, black 11%, black 89%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 0%, black 11%, black 89%, transparent 100%)',
              }
        }
        className="relative mt-8 w-full overflow-x-clip py-6"
      >
        <motion.div
          animate={{ x: trackX }}
          transition={
            reducedMotion
              ? { duration: 0.16, ease: [0.23, 1, 0.32, 1] }
              : { type: 'spring', stiffness: 280, damping: 32, mass: 0.9 }
          }
          drag={reducedMotion ? false : 'x'}
          dragConstraints={{ left: minDragX, right: maxDragX }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
          style={{ gap: `${gap}px` }}
          className="flex cursor-grab items-stretch active:cursor-grabbing"
        >
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={slide.id}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={!isActive ? () => setActiveIndex(idx) : undefined}
                  style={{ width: `${cardWidth}px` }}
                  className={cn(
                    'aero-carousel-card aero-gloss-cap shrink-0 overflow-hidden rounded-[1.75rem]',
                    !isActive && 'cursor-pointer'
                  )}
                >
                  <div className="relative z-10 grid h-full min-h-[296px] grid-cols-1 md:grid-cols-12">
                    {/* Left Frosted Glass Visual Exhibit Panel */}
                    <div className="relative flex flex-col justify-between overflow-hidden border-b border-(--hairline) p-6 md:col-span-5 md:border-r md:border-b-0 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 dark:hidden"
                        style={{ background: slide.panelWashLight }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 hidden dark:block"
                        style={{ background: slide.panelWashDark }}
                      />

                      {/* Subtle optical prism arc line inside the glass panel */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 260 220"
                        fill="none"
                        className="pointer-events-none absolute -bottom-8 -right-8 h-48 w-48 opacity-35 dark:opacity-25"
                      >
                        <circle
                          cx="190"
                          cy="170"
                          r="128"
                          stroke="currentColor"
                          strokeWidth="1"
                          className="text-(--aero-1)"
                        />
                        <circle
                          cx="190"
                          cy="170"
                          r="86"
                          stroke="currentColor"
                          strokeWidth="1"
                          className="text-(--aero-2)"
                        />
                      </svg>

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-(--text-secondary)">
                          {slide.visualKicker}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-(--text-muted)">
                          0{idx + 1} / 0{total}
                        </span>
                      </div>

                      <div className="relative z-10 my-6 flex items-center gap-4 md:my-0">
                        {slide.techIcon && (
                          <div className="aero-bubble flex h-14 w-14 shrink-0 items-center justify-center">
                            <TechIcon
                              id={slide.techIcon}
                              className="relative z-10 h-7 w-7"
                            />
                          </div>
                        )}
                        <div>
                          <p
                            className={cn(
                              'font-display text-3xl font-semibold tracking-tight sm:text-[34px] sm:leading-[1.08]',
                              slide.variant === 'java'
                                ? 'text-amber-700 dark:text-amber-300'
                                : 'aero-gradient-text'
                            )}
                          >
                            {slide.visualHeadline}
                          </p>
                          <p className="mt-1.5 text-xs text-(--text-secondary)">
                            {slide.visualSub}
                          </p>
                        </div>
                      </div>

                      <div className="relative z-10 hidden md:block">
                        <span className="font-mono text-[11px] tabular-nums text-(--text-muted)">
                          {slide.period}
                        </span>
                      </div>
                    </div>

                    {/* Right Clean Editorial Details Panel */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                      <div>
                        <p className="text-xs font-medium text-(--text-muted)">
                          {slide.category} · {slide.location}
                        </p>

                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-[28px] sm:leading-[1.15]">
                          {slide.title}
                        </h3>

                        <p className="mt-1.5 text-sm font-medium text-(--aero-ink) sm:text-[15px]">
                          {slide.subtitle}
                        </p>

                        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-(--text-secondary)">
                          {slide.detail}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-(--hairline) pt-4 text-xs">
                        <span className="font-medium text-(--text-primary)">
                          {slide.footerLabel}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-(--text-muted) md:hidden">
                          {slide.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>

        {/* Centered Apple-Style Scrubber Capsule + Play/Pause Control */}
        <div className="mx-auto mt-2 flex max-w-6xl items-center justify-center gap-2.5 px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="Choose credential slide"
            className="aero-glass inline-flex items-center gap-2 rounded-full px-4 py-2.5"
          >
            {SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${slide.title} - ${slide.visualHeadline}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex h-6 items-center px-0.5 cursor-pointer"
                >
                  <span
                    className={cn(
                      'relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-200 ease-out',
                      active
                        ? 'w-11 bg-(--border-glass)'
                        : 'w-2 bg-(--border-glass-strong) group-hover:bg-(--aero-1)'
                    )}
                  >
                    {active && (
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
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause auto-advance' : 'Resume auto-advance'}
            title={autoPlay ? 'Pause auto-advance' : 'Resume auto-advance'}
            className="aero-glass flex h-9 w-9 items-center justify-center rounded-full text-(--text-secondary) transition-[transform,border-color,color] duration-150 ease-out hover:border-(--aero-1) hover:text-(--text-primary) active:scale-[0.97] cursor-pointer"
          >
            {autoPlay ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
    </section>
  );
}
