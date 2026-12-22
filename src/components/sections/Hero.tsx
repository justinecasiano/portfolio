import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StaticCodeTile } from "@/components/ui/StaticCodeTile";
import { TypewriterWords } from '@/components/ui/TypewriterWords';

gsap.registerPlugin(ScrollTrigger);

const HERO_TYPED_PHRASES = [
  'full-stack apps',
  'AI systems',
  'smart workflows',
  'AI agents',
  'web platforms',
];

interface HeroProps {
  show3D: boolean;
  reducedMotion: boolean;
  paused?: boolean;
  onExploreWorkflows: () => void;
}

export function Hero({
  show3D,
  reducedMotion,
  paused = false,
  onExploreWorkflows,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      // One-shot entrance animation (never conflicts with scroll parallax!)
      gsap.fromTo(
        '.hero-fade',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      // Dedicated wrapper parallax (pure Y offset only — NEVER touches opacity so scrolling back up always shows full crisp text!)
      if (parallaxRef.current) {
        gsap.fromTo(
          parallaxRef.current,
          { y: 0 },
          {
            y: -24,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex min-h-[82vh] flex-col justify-center pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="hero-fade font-mono text-[11px] uppercase tracking-[0.18em] text-(--text-muted)">
            Full-Stack · AI Engineering · Automation
          </div>

          <div ref={parallaxRef}>
            <h1 className="hero-fade mt-5 min-h-[3.25em] font-display text-[clamp(2.25rem,4.1vw,3.95rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-(--text-primary)">
              I build{' '}
              <TypewriterWords
                words={HERO_TYPED_PHRASES}
                reducedMotion={reducedMotion}
                paused={paused}
                className="aero-gradient-text"
              />{' '}
              that run on their own.
            </h1>
          </div>

          <p className="hero-fade mt-5 max-w-lg text-base leading-relaxed text-(--text-secondary) sm:text-lg">
            {PROFILE.subline}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-6">
            <MagneticButton
              variant="aero"
              reducedMotion={reducedMotion}
              onClick={onExploreWorkflows}
            >
              <span>See Live Workflows</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 border-b border-(--border-glass-strong) pb-1 text-sm font-semibold text-(--text-primary) transition-colors hover:border-(--aero-1) hover:text-(--aero-ink)"
            >
              <span>Selected Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-(--hairline) pt-4 font-mono text-[11px] text-(--text-muted)">
            <span className="inline-flex items-center gap-2 text-(--text-secondary)">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--aero-3)', boxShadow: '0 0 8px var(--aero-3)' }}
              />
              Open for Full-Stack, AI &amp; Automation Roles ·{" "}
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* 2D Frutiger Aero Code Tile on viewports < 1024px or when 3D & Motion is off */}
        {!show3D && (
          <div className="hero-fade lg:col-span-6">
            <StaticCodeTile variant="hero" />
          </div>
        )}
      </div>
    </section>
  );
}
