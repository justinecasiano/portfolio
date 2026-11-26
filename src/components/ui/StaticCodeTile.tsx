import { cn } from '@/lib/utils';

interface StaticCodeTileProps {
  variant?: 'hero' | 'contact';
  className?: string;
}

// Large, commanding 2D Frutiger Aero acrylic Code Tile matched to the 3D tile's size & inward tilt
export function StaticCodeTile({ variant = 'hero', className }: StaticCodeTileProps) {
  const isContact = variant === 'contact';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative mx-auto flex h-[320px] w-full max-w-[520px] items-center justify-center select-none sm:h-[350px]',
        className
      )}
    >
      {/* Smooth closest-side glow aura (never clipped!) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(closest-side at 50% 50%, rgba(0, 180, 255, 0.28) 0%, rgba(0, 230, 190, 0.16) 56%, transparent 100%)',
        }}
      />

      {/* Top-right glossy water droplet */}
      <div className="pointer-events-none absolute right-1 top-3 z-20 h-11 w-11 rounded-full border border-white/90 bg-gradient-to-br from-[#9ef0ff] via-[#00b8ff] to-[#00d8c4] shadow-[0_10px_24px_-4px_rgba(0,176,255,0.55),inset_0_2px_4px_rgba(255,255,255,0.95)]" />

      {/* Bottom-left glossy water droplet */}
      <div className="pointer-events-none absolute bottom-4 left-2 z-20 h-8 w-8 rounded-full border border-white/85 bg-gradient-to-br from-[#a8fff0] via-[#00dfb8] to-[#4ee638] shadow-[0_8px_18px_-4px_rgba(0,223,184,0.55),inset_0_2px_3px_rgba(255,255,255,0.95)]" />

      {/* Enlarged Frosted Acrylic Code Tile angled cleanly toward the copy */}
      <div
        style={{
          transform: 'perspective(950px) rotateY(-14deg) rotateX(6deg)',
        }}
        className="relative w-full max-w-[468px] overflow-hidden rounded-[1.85rem] border border-[#00a8ff]/55 bg-gradient-to-br from-[#b4f2ff]/90 via-[#6be2ff]/82 to-[#36ecc8]/82 p-5 shadow-[0_26px_56px_-14px_rgba(0,148,230,0.46),inset_0_2px_0_rgba(255,255,255,0.92)] dark:border-[#3ee0ff]/55 dark:from-[#0f4870]/88 dark:via-[#0b3d58]/82 dark:to-[#094742]/84 dark:shadow-[0_26px_56px_-14px_rgba(0,0,0,0.68),inset_0_1.5px_0_rgba(160,242,255,0.38)]"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#0094e8]/25 bg-white/82 p-5 sm:p-6 dark:border-[#4ee6ff]/28 dark:bg-[#061e34]/82">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-white/75 to-transparent dark:from-[#96f0ff]/12" />

          {/* Header Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#0092e0]/20 pb-3 dark:border-[#4ee6ff]/20">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#00b0ff]" />
              <span className="h-3 w-3 rounded-full bg-[#00e6be]" />
              <span className="h-3 w-3 rounded-full bg-[#4ce638]" />
              <span className="ml-1.5 font-mono text-xs font-semibold text-[#082740] dark:text-[#d8f4ff]">
                {isContact ? 'connect.ts' : 'hello.ts'}
              </span>
            </div>
            <span className="rounded-full bg-[#00a8ff]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#006fd6] dark:bg-[#00dcff]/18 dark:text-[#66ecff]">
              {isContact ? 'Contact' : 'TypeScript'}
            </span>
          </div>

          {isContact ? (
            <div className="relative z-10 mt-4 space-y-2.5 font-mono text-[13px] leading-relaxed sm:text-[13.5px]">
              <p className="text-[#4e738f] dark:text-[#6e9bb8]">// Ready to collaborate</p>
              <p className="text-[#082338] dark:text-[#e4f6ff]">
                <span className="text-[#0062d6] dark:text-[#54d8ff]">await </span>
                <span className="text-[#007f99] dark:text-[#46f5d0]">connect</span>
                {'({ to: '}
                <span className="text-[#087f5b] dark:text-[#8eff6e]">&quot;Tine&quot;</span>
                {', reply: '}
                <span className="text-[#087f5b] dark:text-[#8eff6e]">&quot;&lt; 24h&quot;</span>
                {' });'}
              </p>
              <div className="mt-2.5 rounded-xl bg-[#00d2aa]/16 px-3 py-2 font-semibold text-[#007558] dark:bg-[#00e6be]/16 dark:text-[#2ef5ca]">
                → 200 OK · Let&apos;s ship it
              </div>
            </div>
          ) : (
            <div className="relative z-10 mt-4 space-y-2.5 font-mono text-[13px] leading-relaxed sm:text-[13.5px]">
              <p className="text-[#4e738f] dark:text-[#6e9bb8]">// TypeScript · Python · SQL · React</p>
              <p className="text-[#082338] dark:text-[#e4f6ff]">
                <span className="text-[#0062d6] dark:text-[#54d8ff]">const </span>
                <span className="text-[#007f99] dark:text-[#46f5d0]">greet</span>
                {' = () =>'}
              </p>
              <p className="pl-3 text-[#082338] dark:text-[#e4f6ff]">
                console.<span className="text-[#007f99] dark:text-[#46f5d0]">log</span>(
                <span className="text-[#087f5b] dark:text-[#8eff6e]">&quot;Hello World, I&apos;m Tine&quot;</span>
                );
              </p>
              <div className="mt-2.5 rounded-xl bg-[#00d2aa]/16 px-3 py-2 font-semibold text-[#007558] dark:bg-[#00e6be]/16 dark:text-[#2ef5ca]">
                → Hello World, I&apos;m Tine
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
