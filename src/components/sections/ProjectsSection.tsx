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

const PREVIEW_STYLE: Record<ProjectItem['accent'], string> = {
  sky: 'linear-gradient(135deg, var(--aero-card-a) 0%, var(--aero-card-b) 52%, var(--aero-card-c) 100%)',
  aqua: 'linear-gradient(135deg, var(--aero-card-b) 0%, var(--aero-card-a) 52%, var(--aero-card-c) 100%)',
  lime: 'linear-gradient(135deg, var(--aero-card-c) 0%, var(--aero-card-b) 52%, var(--aero-card-a) 100%)',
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
      className="relative z-10 border-t border-(--hairline) py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--aero-ink)">
              Selected Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
              Shipped interfaces &amp; systems.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 border-b border-(--hairline) pb-1"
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
                      ? 'text-(--aero-btn-text)'
                      : 'text-(--text-secondary) hover:text-(--text-primary)'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="aero-pill-active absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-(--hairline) border-y border-(--hairline) lg:col-span-6">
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
                        <span className="font-mono text-xs font-semibold text-(--aero-ink)">
                          {project.index}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-(--text-primary) sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold text-(--aero-ink-2)">
                          {project.metric}
                        </span>
                        <ArrowUpRight
                          className={cn(
                            'h-4 w-4 transition-transform duration-150',
                            isSelected
                              ? 'translate-x-0.5 -translate-y-0.5 text-(--aero-ink)'
                              : 'text-(--text-muted) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--aero-ink)'
                          )}
                        />
                      </div>
                    </div>

                    <p className="max-w-lg text-sm leading-relaxed text-(--text-secondary)">
                      {project.tagline}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-(--border-glass) bg-(--bg-elevated)/80 px-2.5 py-0.5 text-[11px] font-medium text-(--text-secondary)"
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

          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <motion.div
              key={activeProject.id}
              initial={reducedMotion ? false : { opacity: 0.4, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="aero-glass aero-gloss-cap overflow-hidden rounded-4xl p-5 sm:p-6"
            >
              <div className="relative z-10 flex items-center justify-between border-b border-(--hairline) pb-3.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: 'var(--aero-1)', boxShadow: '0 0 8px var(--aero-1)' }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: 'var(--aero-2)', boxShadow: '0 0 8px var(--aero-2)' }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: 'var(--aero-3)', boxShadow: '0 0 8px var(--aero-3)' }}
                  />
                  <span className="ml-2 font-mono text-[11px] font-medium text-(--text-muted)">
                    {activeProject.title.toLowerCase().replace(/\s+/g, '-')}.app · {activeProject.year}
                  </span>
                </div>
                <span className="aero-badge-impact rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                  {activeProject.metric}
                </span>
              </div>

              <div
                style={{ background: PREVIEW_STYLE[activeProject.accent] }}
                className="relative z-10 mt-4 overflow-hidden rounded-2xl border border-white/80 p-5 shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] dark:border-(--border-glass-strong) dark:shadow-[inset_0_1px_0_var(--specular-top)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/55 blur-2xl dark:bg-(--aero-1)/20"
                />
                <p className="relative font-mono text-[10px] uppercase tracking-widest text-(--text-secondary)">
                  System Flow Preview
                </p>
                <div className="relative mt-4 flex flex-wrap items-center gap-2">
                  {activeProject.previewNodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="rounded-xl border border-white/85 bg-(--bg-elevated-strong) px-3 py-1.5 font-mono text-xs font-semibold text-(--text-primary) shadow-sm dark:border-(--border-glass-strong)">
                        {node}
                      </span>
                      {i < activeProject.previewNodes.length - 1 && (
                        <span className="font-mono text-sm font-bold text-(--aero-ink)">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-5">
                <div className="flex items-center gap-1 border-b border-(--hairline) pb-2">
                  {(['problem', 'architecture', 'outcome'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setDetailTab(tab)}
                      className={cn(
                        'rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer',
                        detailTab === tab
                          ? 'bg-(--aero-soft) text-(--aero-ink)'
                          : 'text-(--text-muted) hover:text-(--text-primary)'
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <p className="mt-3.5 min-h-17 text-sm leading-relaxed text-(--text-primary)">
                  {activeProject[detailTab]}
                </p>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap items-center gap-3 border-t border-(--hairline) pt-4">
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
                  className="aero-glass aero-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-(--text-primary)"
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
