import { cn } from '@/lib/utils';

interface StaticCodeTileProps {
  variant?: 'hero' | 'contact';
  className?: string;
}

// Large, palette-aware 2D Frutiger Aero acrylic Code Tile matched to the 3D tile's size & inward tilt
export function StaticCodeTile({ variant = 'hero', className }: StaticCodeTileProps) {
  const isContact = variant === 'contact';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative mx-auto flex min-h-68 w-full max-w-130 items-center justify-center py-5 select-none sm:h-87.5 sm:py-0',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, var(--mesh-aqua) 56%, transparent 100%)',
        }}
      />

      {/* Top-right glossy water droplet */}
      <div
        className="pointer-events-none absolute right-1 top-3 z-20 h-11 w-11 rounded-full border border-white/85"
        style={{
          background: 'linear-gradient(135deg, var(--aero-orb-1) 0%, var(--aero-1) 55%, var(--aero-2) 100%)',
          boxShadow: '0 10px 24px -4px var(--aero-glow-1), inset 0 2px 4px rgba(255,255,255,0.9)',
        }}
      />

      {/* Bottom-left glossy water droplet */}
      <div
        className="pointer-events-none absolute bottom-4 left-2 z-20 h-8 w-8 rounded-full border border-white/85"
        style={{
          background: 'linear-gradient(135deg, var(--aero-orb-2) 0%, var(--aero-2) 55%, var(--aero-3) 100%)',
          boxShadow: '0 8px 18px -4px var(--aero-glow-2), inset 0 2px 3px rgba(255,255,255,0.9)',
        }}
      />

      {/* Enlarged Frosted Acrylic Code Tile */}
      <div
        style={{
          transform: 'perspective(950px) rotateY(-14deg) rotateX(6deg)',
          background: 'linear-gradient(135deg, var(--aero-card-a) 0%, var(--aero-card-b) 55%, var(--aero-card-c) 100%)',
          boxShadow: '0 26px 56px -14px var(--aero-glow-1), inset 0 2px 0 var(--specular-top)',
        }}
        className="relative w-full max-w-117 overflow-hidden rounded-[1.85rem] border border-(--border-glass-strong) p-3.5 sm:p-5"
      >
        <div className="relative overflow-hidden rounded-2xl border border-(--border-glass) bg-(--bg-elevated-strong) p-4 sm:p-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-linear-to-b from-white/65 to-transparent dark:from-white/10" />

          {/* Header Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-(--hairline) pb-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--aero-1)' }} />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--aero-2)' }} />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--aero-3)' }} />
              <span className="ml-1.5 font-mono text-xs font-semibold text-(--text-primary)">
                {isContact ? 'connect.ts' : 'hello.ts'}
              </span>
            </div>
            <span className="rounded-full bg-(--aero-soft) px-3 py-0.5 font-mono text-[11px] font-semibold text-(--aero-ink)">
              {isContact ? 'Contact' : 'TypeScript'}
            </span>
          </div>

          {isContact ? (
            <div className="relative z-10 mt-4 space-y-2.5 font-mono text-[12px] leading-relaxed sm:text-[13.5px]">
              <p className="text-(--text-muted)">// Ready to collaborate</p>
              <p className="text-(--text-primary)">
                <span className="text-(--aero-ink)">await </span>
                <span className="text-(--aero-ink-2)">connect</span>
                {'({ to: '}
                <span className="text-(--aero-badge-text)">&quot;Tine&quot;</span>
                {', reply: '}
                <span className="text-(--aero-badge-text)">&quot;&lt; 24h&quot;</span>
                {' });'}
              </p>
              <div className="mt-2.5 rounded-xl bg-(--aero-soft-2) px-3 py-2 font-semibold text-(--aero-ink-2)">
                → 200 OK · Let&apos;s ship it
              </div>
            </div>
          ) : (
            <div className="relative z-10 mt-4 space-y-2.5 font-mono text-[12px] leading-relaxed sm:text-[13.5px]">
              <p className="text-(--text-muted)">// TypeScript · Python · SQL · React</p>
              <p className="text-(--text-primary)">
                <span className="text-(--aero-ink)">const </span>
                <span className="text-(--aero-ink-2)">greet</span>
                {' = () =>'}
              </p>
              <p className="pl-3 text-(--text-primary)">
                console.<span className="text-(--aero-ink-2)">log</span>(
                <span className="text-(--aero-badge-text)">&quot;Hello World, I&apos;m Tine&quot;</span>
                );
              </p>
              <div className="mt-2.5 rounded-xl bg-(--aero-soft-2) px-3 py-2 font-semibold text-(--aero-ink-2)">
                → Hello World, I&apos;m Tine
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
