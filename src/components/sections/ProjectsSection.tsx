import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Workflow } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from '@/data/projects';
import { TechIcon } from '@/components/icons/TechIcon';
import { ProjectVisualPreview } from '@/components/ui/ProjectVisualPreview';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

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
        stagger: 0.06,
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
            <h2 className="font-display text-3xl font-semibold tracking-tight text-(--text-primary) sm:text-4xl">
              Selected projects &amp; systems
            </h2>
            <p className="mt-2 max-w-xl text-sm text-(--text-secondary)">
              Production web apps, native mobile platforms, AI workflow automations, cloud architectures, and thesis builds.
            </p>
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
                    'relative min-h-10 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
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
                    className="aero-row-highlight group flex w-full flex-col gap-2 px-4 py-4 text-left cursor-pointer sm:px-5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-(--text-primary) sm:text-xl">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-(--aero-ink-2)">
                        {project.focusLabel} · {project.year}
                      </span>
                    </div>

                    <p className="max-w-lg text-sm leading-relaxed text-(--text-secondary)">
                      {project.tagline}
                    </p>

                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-(--text-muted)">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span key={tech.name} className="inline-flex items-center gap-1.5">
                          <TechIcon id={tech.icon} className="h-3.5 w-3.5" />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="font-mono text-[11px] text-(--text-muted)">
                          +{project.stack.length - 5}
                        </span>
                      )}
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
              <div className="relative z-10">
                <ProjectVisualPreview project={activeProject} />
              </div>

              <div className="relative z-10 mt-5">
                <div
                  role="tablist"
                  aria-label="Project details"
                  className="flex items-center gap-1.5 border-b border-(--hairline) pb-2"
                >
                  {(['problem', 'architecture', 'outcome'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={detailTab === tab}
                      onClick={() => setDetailTab(tab)}
                      className={cn(
                        'min-h-10 rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer',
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

              <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2.5 border-t border-(--hairline) pt-4">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="aero-btn-primary inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <span>Open live site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {activeProject.workflowAnchor && (
                  <a
                    href={activeProject.workflowAnchor}
                    className="aero-btn-primary inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <Workflow className="h-3.5 w-3.5" />
                    <span>Inspect interactive nodes</span>
                  </a>
                )}

                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="aero-glass aero-interactive inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-(--text-primary)"
                  >
                    <TechIcon id="github" className="h-3.5 w-3.5" />
                    <span>View repository</span>
                  </a>
                )}

                {activeProject.relatedRepos?.map((rel) => (
                  <a
                    key={rel.url}
                    href={rel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="aero-glass aero-interactive inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-(--text-secondary) hover:text-(--text-primary)"
                  >
                    <span>{rel.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
