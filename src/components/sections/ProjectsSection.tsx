import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects';
import { TechIcon } from '@/components/icons/TechIcon';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_GRADIENT: Record<ProjectItem['accent'], string> = {
  sky: 'from-[#b8ecff]/90 via-[#cdfff4]/85 to-[#e8fbff]/90 dark:from-[#083454]/92 dark:via-[#063c42]/85 dark:to-[#082238]/92',
  aqua: 'from-[#bcffef]/90 via-[#d0f5ff]/85 to-[#e0ffd4]/85 dark:from-[#063c3e]/92 dark:via-[#08324d]/85 dark:to-[#0d3626]/92',
  lime: 'from-[#d6ffc8]/90 via-[#c4fff0]/85 to-[#ccf0ff]/90 dark:from-[#103c24]/92 dark:via-[#073a3e]/85 dark:to-[#082c47]/92',
};

export function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [detailTab, setDetailTab] = useState<'problem' | 'architecture' | 'outcome'>('architecture');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  const activeProject =
    visibleProjects.find((p) => p.id === activeId) ?? visibleProjects[0] ?? PROJECTS[0];

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('.work-row-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Clean Filter Tabs */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0088ff] dark:text-[#42e4ff]">
              Selected Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Shipped interfaces &amp; systems.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 border-b border-[var(--hairline)] pb-1"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'text-[#021e2e]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00b0ff] via-[#00e6be] to-[#52e63a] shadow-[0_4px_16px_-4px_rgba(0,180,255,0.6),inset_0_1px_0_rgba(255,255,255,0.85)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Index + Sticky Glossy Frutiger Aero Preview Window */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Clean Hairline Index (Zero boxed card clutter!) */}
          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] lg:col-span-6">
            {visibleProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <div key={project.id} className="work-row-reveal">
                  <button
                    type="button"
                    data-active={isSelected}
                    onMouseEnter={() => setActiveId(project.id)}
                    onClick={() => setActiveId(project.id)}
                    className="aero-row-highlight group flex w-full flex-col gap-2.5 px-4 py-5 text-left cursor-pointer sm:px-5"
                  >
                    <div
                      className={cn(
                        'flex items-center justify-between gap-3 transition-transform duration-150',
                        isSelected && 'translate-x-1.5'
                      )}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs font-semibold text-[#0088ff] dark:text-[#42e4ff]">
                          {project.index}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold text-[#0080eb] dark:text-[#29f8ca]">
                          {project.metric}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            'h-4 w-4 transition-transform duration-150',
                            isSelected
                              ? 'translate-x-0.5 -translate-y-0.5 text-[#0088ff] dark:text-[#42e4ff]'
                              : 'text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0088ff]'
                          )}
                        />
                      </div>
                    </div>

                    <p className="max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.tagline}
                    </p>

                    {/* Official Brand SVG Stack Icons */}
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass)] bg-[var(--bg-elevated)]/80 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                        >
                          <TechIcon id={tech.icon} className="h-3.5 w-3.5" />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Glossy Frutiger Aero OS Preview Stage (zero mode="wait" hover stall!) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <motion.div
              key={activeProject.id}
              initial={reducedMotion ? false : { opacity: 0.4, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="aero-glass aero-gloss-cap overflow-hidden rounded-[2rem] p-5 sm:p-6"
            >
                {/* Y2K / Aero Window Chrome Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-[var(--hairline)] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00b0ff] shadow-[0_0_8px_#00b0ff]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00e6be] shadow-[0_0_8px_#00e6be]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#52e63a] shadow-[0_0_8px_#52e63a]" />
                    <span className="ml-2 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      {activeProject.title.toLowerCase().replace(/\s+/g, '-')}.app · {activeProject.year}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#00e6be]/40 bg-[#00e6be]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#007a65] dark:text-[#5ffad8]">
                    {activeProject.metric}
                  </span>
                </div>

                {/* Luminous Schematic Architecture Visual */}
                <div
                  className={cn(
                    'relative z-10 mt-4 overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br p-5 shadow-[inset_0_2px_0_rgba(255,255,255,0.92)] dark:border-[#42e4ff]/28 dark:shadow-[inset_0_1px_0_rgba(148,242,255,0.2)]',
                    PREVIEW_GRADIENT[activeProject.accent]
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/55 blur-2xl dark:bg-[#34e0ff]/24"
                  />
                  <p className="relative font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                    System Flow Preview
                  </p>
                  <div className="relative mt-4 flex flex-wrap items-center gap-2">
                    {activeProject.previewNodes.map((node, i) => (
                      <div key={node} className="flex items-center gap-2">
                        <span className="rounded-xl border border-white/85 bg-white/85 px-3 py-1.5 font-mono text-xs font-semibold text-[#062034] shadow-sm backdrop-blur-md dark:border-[#42e4ff]/35 dark:bg-[#072138]/90 dark:text-[#e6f9ff]">
                          {node}
                        </span>
                        {i < activeProject.previewNodes.length - 1 && (
                          <span className="font-mono text-sm font-bold text-[#0080eb] dark:text-[#29f8ca]">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Concise Case Study Tabs (Zero clutter!) */}
                <div className="relative z-10 mt-5">
                  <div className="flex items-center gap-1 border-b border-[var(--hairline)] pb-2">
                    {(['problem', 'architecture', 'outcome'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setDetailTab(tab)}
                        className={cn(
                          'rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer',
                          detailTab === tab
                            ? 'bg-[#00b0ff]/16 text-[#0073cc] dark:bg-[#34e0ff]/20 dark:text-[#6ef0ff]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        )}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3.5 min-h-[68px] text-sm leading-relaxed text-[var(--text-primary)]">
                    {activeProject[detailTab]}
                  </p>
                </div>

                {/* Links Row */}
                <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-4">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="aero-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="CODE"
                    className="aero-glass aero-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <TechIcon id="github" className="h-3.5 w-3.5" />
                    <span>Repository</span>
                  </a>
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
