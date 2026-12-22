import { Maximize2 } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { TechIcon } from '@/components/icons/TechIcon';

const SURFACE_BG: Record<ProjectItem['accent'], string> = {
  sky: 'linear-gradient(135deg, var(--aero-card-a) 0%, var(--aero-card-b) 55%, var(--aero-card-c) 100%)',
  aqua: 'linear-gradient(135deg, var(--aero-card-b) 0%, var(--aero-card-a) 55%, var(--aero-card-c) 100%)',
  lime: 'linear-gradient(135deg, var(--aero-card-c) 0%, var(--aero-card-b) 55%, var(--aero-card-a) 100%)',
};

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      style={{ background: SURFACE_BG[project.accent] }}
      className="relative overflow-hidden rounded-2xl border border-white/80 p-3.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.88)] dark:border-(--border-glass-strong) dark:shadow-[inset_0_1px_0_var(--specular-top)] sm:p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-(--text-secondary)">
        <span className="truncate font-mono text-[11px] font-medium text-(--text-primary)">
          {project.demoMedia?.badge ?? `${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.flow`}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[11px] text-(--text-muted)">
            {project.kind} · {project.year}
          </span>
          {project.demoMedia && (
            <a
              href={project.demoMedia.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full size ${project.title} preview`}
              title="Open full size"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-(--border-glass-strong) bg-(--bg-elevated-strong) text-(--text-secondary) transition-colors hover:text-(--aero-ink)"
            >
              <Maximize2 className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {project.demoMedia ? (
        <div className="relative overflow-hidden rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong)">
          <img
            key={project.demoMedia.src}
            src={project.demoMedia.src}
            alt={project.demoMedia.alt}
            loading="lazy"
            decoding="async"
            className="max-h-72 w-full object-contain bg-(--bg-canvas)/60"
          />
        </div>
      ) : project.previewNodes ? (
        <div className="space-y-3 rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong) p-4">
          <div className="flex items-center justify-between border-b border-(--hairline) pb-2 font-mono text-[11px] text-(--text-muted)">
            <span>VoiceOps · 27 n8n nodes</span>
            <span className="font-semibold text-(--aero-ink-2)">4 canvas groups</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.previewNodes.map((node, idx) => (
              <div
                key={node.label}
                className="flex items-center gap-2.5 rounded-xl border border-(--border-glass) bg-(--bg-elevated) px-3 py-2.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--border-glass) bg-(--bg-elevated-strong)">
                  <TechIcon id={node.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-semibold text-(--aero-ink)">
                      0{idx + 1}
                    </span>
                    <span className="truncate font-display text-xs font-semibold text-(--text-primary)">
                      {node.label}
                    </span>
                  </div>
                  <p className="truncate font-mono text-[10px] text-(--text-muted)">
                    {node.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-(--aero-soft-2) px-3 py-1.5 font-mono text-[11px] font-medium text-(--aero-ink-2)">
            <span>Linked: [00] Shared Global Error Handler</span>
            <span>Draft-only safety</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
