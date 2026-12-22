import type { ProjectItem } from '@/data/projects';

const SURFACE_BG: Record<ProjectItem['accent'], string> = {
  sky: 'linear-gradient(135deg, var(--aero-card-a) 0%, var(--aero-card-b) 55%, var(--aero-card-c) 100%)',
  aqua: 'linear-gradient(135deg, var(--aero-card-b) 0%, var(--aero-card-a) 55%, var(--aero-card-c) 100%)',
  lime: 'linear-gradient(135deg, var(--aero-card-c) 0%, var(--aero-card-b) 55%, var(--aero-card-a) 100%)',
};

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      style={{ background: SURFACE_BG[project.accent] }}
      className="relative overflow-hidden rounded-2xl border border-white/80 p-4 shadow-[inset_0_2px_0_rgba(255,255,255,0.88)] dark:border-(--border-glass-strong) dark:shadow-[inset_0_1px_0_var(--specular-top)] sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-(--text-secondary)">
        <span className="font-mono text-[11px] font-medium text-(--text-primary)">
          {project.title.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
        <span className="font-mono text-[11px] text-(--text-muted)">
          {project.kind} · {project.year}
        </span>
      </div>

      {project.id === 'flowpulse' && (
        <div className="space-y-2.5 rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong) p-3.5 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-(--hairline) pb-2 text-[11px] text-(--text-muted)">
            <span>Queue stream · sample payload</span>
            <span className="font-semibold text-(--aero-ink-2)">Idempotent replay</span>
          </div>
          {[
            { route: 'POST /hooks/crm-sync', state: '200 OK', note: 'Replayed' },
            { route: 'POST /hooks/llm-score', state: '429 -> 200', note: 'Backoff ok' },
            { route: 'POST /hooks/slack-card', state: '200 OK', note: 'Delivered' },
          ].map((row) => (
            <div
              key={row.route}
              className="flex items-center justify-between gap-3 rounded-lg bg-(--bg-elevated) px-3 py-2"
            >
              <span className="truncate text-(--text-primary)">{row.route}</span>
              <span className="shrink-0 tabular-nums text-(--aero-ink)">{row.state}</span>
            </div>
          ))}
        </div>
      )}

      {project.id === 'aerodocs-ai' && (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong) p-3.5 sm:grid-cols-12">
          <div className="space-y-2 sm:col-span-7">
            <p className="text-xs font-semibold text-(--text-primary)">
              How do webhook retries avoid duplicate inserts?
            </p>
            <p className="text-xs leading-relaxed text-(--text-secondary)">
              Incoming deliveries carry an idempotency key checked in Redis before enqueueing a replay worker [1].
            </p>
          </div>
          <div className="rounded-lg border border-(--border-glass) bg-(--bg-elevated) p-2.5 font-mono text-[11px] sm:col-span-5">
            <p className="font-semibold text-(--aero-ink)">[1] docs/retries.md</p>
            <p className="mt-1 text-(--text-muted)">Matched via BM25 + pgvector</p>
            <p className="mt-2 font-semibold text-(--aero-ink-2)">Citation verified</p>
          </div>
        </div>
      )}

      {project.id === 'opspilot' && (
        <div className="space-y-2.5 rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong) p-3.5 text-xs">
          <div className="flex items-center justify-between border-b border-(--hairline) pb-2">
            <span className="font-semibold text-(--text-primary)">Slack Review · Sample PO Check</span>
            <span className="font-mono text-[11px] text-(--aero-ink)">Human review</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-(--text-secondary)">
            <div className="rounded-lg bg-(--bg-elevated) p-2.5">
              <div className="text-(--text-muted)">Document</div>
              <div className="mt-0.5 font-semibold text-(--text-primary)">INV-2041.pdf</div>
            </div>
            <div className="rounded-lg bg-(--bg-elevated) p-2.5">
              <div className="text-(--text-muted)">PO Match</div>
              <div className="mt-0.5 font-semibold text-(--aero-ink-2)">Within tolerance</div>
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <span className="rounded-lg bg-(--aero-soft-2) px-3 py-1 font-medium text-(--aero-ink-2)">
              Approve entry
            </span>
            <span className="rounded-lg border border-(--border-glass) px-3 py-1 font-medium text-(--text-secondary)">
              Flag mismatch
            </span>
          </div>
        </div>
      )}

      {project.id === 'syncdesk' && (
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-(--border-glass) bg-(--bg-elevated-strong) p-3.5 text-xs">
          {[
            { col: 'Scoped', item: 'Auth & RLS rules' },
            { col: 'In Progress', item: 'Realtime milestones' },
            { col: 'Shipped', item: 'Digest webhook' },
          ].map((lane) => (
            <div key={lane.col} className="rounded-lg bg-(--bg-elevated) p-2.5">
              <div className="font-mono text-[10px] font-semibold text-(--aero-ink)">{lane.col}</div>
              <div className="mt-1.5 text-[11px] leading-snug text-(--text-primary)">{lane.item}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
