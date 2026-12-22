import { FileDown, Mail } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { StaticCodeTile } from '@/components/ui/StaticCodeTile';
import { TechIcon } from '@/components/icons/TechIcon';

interface ContactSectionProps {
  show3D: boolean;
  onCopyEmail: () => void;
  copied: boolean;
  reducedMotion: boolean;
  paused?: boolean;
}

export function ContactSection({ show3D }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-(--hairline) py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.035em] text-(--text-primary) sm:text-5xl">
            Let&apos;s build something{' '}
            <span className="aero-gradient-text">clean &amp; reliable.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Open to AI automation projects, software engineering internships, and full-stack web or mobile builds.
          </p>

          {/* Mobile/tablet 2D Code Tile placed between subtext and action buttons */}
          {!show3D && (
            <div className="my-5 lg:hidden">
              <StaticCodeTile variant="contact" className="min-h-0 py-3 sm:h-auto" />
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3.5 lg:mt-8">
            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="aero-btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold select-none"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
            )}

            <a
              href={PROFILE.resumeUrl}
              download="Justine_Casiano_CV.pdf"
              className="aero-glass aero-interactive inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-(--text-primary) select-none"
            >
              <FileDown className="h-4 w-4 text-(--aero-ink)" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="aero-glass aero-interactive inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-(--text-primary)"
              >
                <TechIcon id={s.id} className="h-3.5 w-3.5" />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-normal text-(--text-muted)">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Desktop 2D Frutiger Aero Code Tile when 3D & Motion is off */}
        {!show3D && (
          <div className="hidden lg:col-span-6 lg:block">
            <StaticCodeTile variant="contact" />
          </div>
        )}
      </div>
    </section>
  );
}
