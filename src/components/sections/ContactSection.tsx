import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { StaticCodeTile } from '@/components/ui/StaticCodeTile';
import { TypewriterWords } from '@/components/ui/TypewriterWords';
import { TechIcon } from '@/components/icons/TechIcon';

const CONTACT_TYPED_PHRASES = [
  'fast & automated.',
  'clean & scalable.',
  'smart & reliable.',
  'built to ship.',
  'that saves hours.',
];

interface ContactSectionProps {
  show3D: boolean;
  onCopyEmail: () => void;
  copied: boolean;
  reducedMotion: boolean;
  paused?: boolean;
}

export function ContactSection({
  show3D,
  onCopyEmail,
  copied,
  reducedMotion,
  paused = false,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-(--hairline) py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--aero-ink)">
            Contact
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.035em] text-(--text-primary) sm:text-5xl">
            <span className="block">Let’s build something</span>
            <span className="block min-h-[1.15em]">
              <TypewriterWords
                words={CONTACT_TYPED_PHRASES}
                reducedMotion={reducedMotion}
                paused={paused}
                className="aero-gradient-text"
              />
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Open to internships, full-stack web roles, AI engineering, and automation builds. Click below to copy my email or reach out on socials.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="aero"
              reducedMotion={reducedMotion}
              onClick={onCopyEmail}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied to Clipboard' : PROFILE.email}</span>
            </MagneticButton>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="aero-glass aero-interactive group inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-(--text-primary)"
              >
                <TechIcon id={s.id} className="h-3.5 w-3.5" />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-normal text-(--text-muted)">
                  {s.handle}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-(--aero-1) transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* 2D Frutiger Aero Code Tile on viewports < 1024px or when 3D & Motion is off */}
        {!show3D && (
          <div className="lg:col-span-6">
            <StaticCodeTile variant="contact" />
          </div>
        )}
      </div>
    </section>
  );
}
