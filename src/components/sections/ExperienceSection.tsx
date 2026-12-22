import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import {
  ALL_EXPERIENCE_TECH,
  EXPERIENCE,
  type ExperienceTechItem,
} from '@/data/experience';
import { PROFILE } from '@/data/profile';
import { TechIcon, type TechIconId } from '@/components/icons/TechIcon';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

// Deterministic size & organic vertical nestling per tech logo so bubbles feel naturally stacked
const BUBBLE_METRICS: Partial<
  Record<TechIconId, { sizeClass: string; iconClass: string; offsetY: string }>
> = {
  react: { sizeClass: 'h-[60px] w-[60px]', iconClass: 'h-7 w-7', offsetY: 'translate-y-0' },
  ts: { sizeClass: 'h-[56px] w-[56px]', iconClass: 'h-6 w-6', offsetY: '-translate-y-1' },
  vite: { sizeClass: 'h-[52px] w-[52px]', iconClass: 'h-6 w-6', offsetY: 'translate-y-0.5' },
  tailwind: { sizeClass: 'h-[56px] w-[56px]', iconClass: 'h-6.5 w-6.5', offsetY: '-translate-y-0.5' },
  shadcn: { sizeClass: 'h-[50px] w-[50px]', iconClass: 'h-5.5 w-5.5', offsetY: 'translate-y-1' },
  supabase: { sizeClass: 'h-[58px] w-[58px]', iconClass: 'h-6.5 w-6.5', offsetY: '-translate-y-0.5' },
  postgres: { sizeClass: 'h-[54px] w-[54px]', iconClass: 'h-6 w-6', offsetY: 'translate-y-0.5' },
  playwright: { sizeClass: 'h-[52px] w-[52px]', iconClass: 'h-6 w-6', offsetY: '-translate-y-1' },
  flutter: { sizeClass: 'h-[58px] w-[58px]', iconClass: 'h-6.5 w-6.5', offsetY: 'translate-y-0' },
  dart: { sizeClass: 'h-[52px] w-[52px]', iconClass: 'h-6 w-6', offsetY: '-translate-y-1' },
  googleappsscript: { sizeClass: 'h-[54px] w-[54px]', iconClass: 'h-6 w-6', offsetY: 'translate-y-0.5' },
  googlesheets: { sizeClass: 'h-[56px] w-[56px]', iconClass: 'h-6 w-6', offsetY: '-translate-y-0.5' },
  roblox: { sizeClass: 'h-[58px] w-[58px]', iconClass: 'h-6.5 w-6.5', offsetY: 'translate-y-0' },
  lua: { sizeClass: 'h-[54px] w-[54px]', iconClass: 'h-6 w-6', offsetY: '-translate-y-1' },
};

const DEFAULT_METRIC = {
  sizeClass: 'h-[54px] w-[54px]',
  iconClass: 'h-6 w-6',
  offsetY: 'translate-y-0',
};

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function ExperienceSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredExpId, setHoveredExpId] = useState<string | null>(null);
  const [pinnedExpId, setPinnedExpId] = useState<string | null>(null);
  const [inspectedTech, setInspectedTech] = useState<ExperienceTechItem | null>(null);

  const activeExpId = hoveredExpId ?? pinnedExpId;

  const activeExperience = useMemo(
    () => EXPERIENCE.find((entry) => entry.id === activeExpId) ?? null,
    [activeExpId]
  );

  const visibleBubbles = useMemo(
    () => (activeExperience ? activeExperience.tech : ALL_EXPERIENCE_TECH),
    [activeExperience]
  );

  const projectsByTechId = useMemo(() => {
    const map = new Map<TechIconId, string[]>();
    for (const exp of EXPERIENCE) {
      for (const item of exp.tech) {
        const list = map.get(item.id) ?? [];
        if (!list.includes(exp.shortName)) list.push(exp.shortName);
        map.set(item.id, list);
      }
    }
    return map;
  }, []);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.ledger-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ledger-list',
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.ledger-row', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ledger-list',
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleRowToggle = (id: string) => {
    setPinnedExpId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 border-t border-(--hairline) py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Sticky Intro + Interactive Frutiger Aero Stacked Tech Bubbles */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-(--text-primary)">
              Background &amp; focus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
              {PROFILE.aboutShort}
            </p>

            {/* Stacked Frutiger Aero Tech Bubble Tray */}
            <div className="aero-glass aero-gloss-cap mt-6 overflow-hidden rounded-3xl p-4 sm:p-5">
              {/* Soft ambient aurora backdrop behind the glass spheres */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 opacity-70"
                style={{
                  background:
                    'radial-gradient(circle at 22% 82%, var(--mesh-sky), transparent 55%), radial-gradient(circle at 82% 76%, var(--mesh-lime), transparent 52%), radial-gradient(circle at 52% 28%, var(--mesh-aqua), transparent 58%)',
                }}
              />

              {/* Top Status Header */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full transition-colors duration-200"
                    style={{
                      backgroundColor: activeExperience
                        ? 'var(--aero-2)'
                        : 'var(--aero-3)',
                      boxShadow: activeExperience
                        ? '0 0 10px var(--aero-glow-1)'
                        : '0 0 10px var(--aero-glow-2)',
                    }}
                  />
                  <span className="truncate font-display text-xs font-semibold text-(--text-primary)">
                    {activeExperience ? activeExperience.shortName : 'All project stack'}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {pinnedExpId && !hoveredExpId && (
                    <button
                      type="button"
                      onClick={() => setPinnedExpId(null)}
                      aria-label="Show all technologies"
                      className="inline-flex items-center gap-1 rounded-full border border-(--border-glass-strong) bg-(--bg-elevated-strong) px-2 py-0.5 font-mono text-[10px] font-semibold text-(--aero-ink) transition-colors hover:border-(--aero-1) cursor-pointer"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      All
                    </button>
                  )}
                  <span className="rounded-full border border-(--border-glass) bg-(--bg-elevated-strong)/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-(--aero-ink)">
                    {visibleBubbles.length} {visibleBubbles.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>
              </div>

              {/* Bottom-Anchored Stacked Bubble Mound */}
              <div className="relative z-10 mt-4 flex min-h-[196px] flex-col justify-end pb-2">
                {/* Reflective glass basin floor glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-0 h-5 rounded-full opacity-60 blur-md"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--aero-1), var(--aero-2), var(--aero-3))',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 bottom-1 h-px bg-linear-to-r from-transparent via-(--specular-top) to-transparent opacity-80"
                />

                <div
                  aria-live="polite"
                  className="relative flex flex-wrap-reverse content-start items-end justify-center px-1 pb-1.5"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleBubbles.map((tech, idx) => {
                      const metric = BUBBLE_METRICS[tech.id] ?? DEFAULT_METRIC;
                      return (
                        <motion.div
                          key={tech.id}
                          layout={reducedMotion ? false : 'position'}
                          initial={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.88, y: 10 }
                          }
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.88, y: 8 }
                          }
                          transition={
                            reducedMotion
                              ? { duration: 0.12 }
                              : {
                                  opacity: { duration: 0.18, ease: EASE_OUT },
                                  scale: { duration: 0.2, ease: EASE_OUT },
                                  y: { duration: 0.2, ease: EASE_OUT },
                                  layout: {
                                    type: 'spring',
                                    duration: 0.36,
                                    bounce: 0.14,
                                  },
                                }
                          }
                          style={{ zIndex: 20 - idx }}
                          className={cn(
                            'relative -mx-1 -mt-2.5 p-0.5 hover:z-40 focus-within:z-40',
                            metric.offsetY
                          )}
                        >
                          <button
                            type="button"
                            title={tech.name}
                            aria-label={tech.name}
                            onMouseEnter={() => setInspectedTech(tech)}
                            onMouseLeave={() => setInspectedTech(null)}
                            onFocus={() => setInspectedTech(tech)}
                            onBlur={() => setInspectedTech(null)}
                            className={cn(
                              'aero-bubble flex items-center justify-center cursor-pointer',
                              metric.sizeClass
                            )}
                          >
                            <TechIcon
                              id={tech.id}
                              className={cn('relative z-10', metric.iconClass)}
                            />
                          </button>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              {/* Dynamic Readout Strip */}
              <div className="relative z-10 mt-3 min-h-[34px] border-t border-(--hairline) pt-2.5">
                {inspectedTech ? (
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <TechIcon id={inspectedTech.id} className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-semibold text-(--text-primary)">
                      {inspectedTech.name}
                    </span>
                    <span className="text-(--text-muted)">·</span>
                    <span className="truncate text-(--text-secondary)">
                      {(projectsByTechId.get(inspectedTech.id) ?? []).join(', ')}
                    </span>
                  </div>
                ) : activeExperience ? (
                  <p className="font-mono text-[11px] leading-relaxed text-(--text-secondary)">
                    {activeExperience.tech.map((t) => t.name).join(' · ')}
                  </p>
                ) : (
                  <p className="font-mono text-[11px] text-(--text-muted)">
                    Hover a project to filter bubbles · Tap on touch
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Editorial Typographic Ledger */}
        <div
          className="ledger-list lg:col-span-8"
          onMouseLeave={() => setHoveredExpId(null)}
        >
          {EXPERIENCE.map((item) => {
            const isActive = activeExpId === item.id;
            return (
              <div key={item.id} className="relative">
                <div className="ledger-line aero-ledger-line h-px w-full" />
                <article
                  tabIndex={0}
                  data-active={isActive}
                  onMouseEnter={() => setHoveredExpId(item.id)}
                  onFocus={() => setHoveredExpId(item.id)}
                  onBlur={() => setHoveredExpId(null)}
                  onClick={() => handleRowToggle(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleRowToggle(item.id);
                    }
                  }}
                  aria-pressed={pinnedExpId === item.id}
                  className="ledger-row aero-row-highlight grid grid-cols-1 gap-3 rounded-r-2xl px-4 py-6 outline-none sm:grid-cols-12 sm:px-5 cursor-pointer"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs font-semibold tabular-nums text-(--aero-ink)">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-(--text-muted)">
                      {item.type} · {item.tech.length} tools
                    </p>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-display text-lg font-semibold text-(--text-primary)">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-(--text-secondary)">
                      {item.org}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                      {item.summary}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-(--aero-ink-2)">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
          <div className="ledger-line aero-ledger-line h-px w-full" />
        </div>
      </div>
    </section>
  );
}
