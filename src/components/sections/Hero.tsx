import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StaticCodeTile } from "@/components/ui/StaticCodeTile";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  show3D: boolean;
  reducedMotion: boolean;
  paused?: boolean;
  onExploreWorkflows: () => void;
}

export function Hero({
  show3D,
  reducedMotion,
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
      className="relative z-10 flex min-h-[82svh] flex-col justify-center pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div ref={parallaxRef}>
            <h1 className="hero-fade font-display text-[clamp(2rem,4.1vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-(--text-primary)">
              AI automation and{' '}
              <span className="aero-gradient-text">
                <span className="whitespace-nowrap">full-stack</span> software.
              </span>
            </h1>
          </div>

          <p className="hero-fade mt-5 max-w-lg text-base leading-relaxed text-(--text-secondary) sm:text-lg">
            {PROFILE.subline}
          </p>

          {/* Mobile/tablet 2D Code Tile placed between subtext and CTA buttons */}
          {!show3D && (
            <div className="hero-fade my-5 lg:hidden">
              <StaticCodeTile variant="hero" className="min-h-0 py-3 sm:h-auto" />
            </div>
          )}

          <div className="hero-fade mt-6 flex flex-wrap items-center gap-6 lg:mt-8">
            <MagneticButton
              variant="aero"
              reducedMotion={reducedMotion}
              onClick={onExploreWorkflows}
            >
              <span>Inspect workflows</span>
            </MagneticButton>

            <a
              href="#projects"
              className="inline-flex min-h-11 items-center border-b border-(--border-glass-strong) pb-1 text-sm font-semibold text-(--text-primary) transition-colors hover:border-(--aero-1) hover:text-(--aero-ink)"
            >
              Selected work
            </a>
          </div>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-(--hairline) pt-4 text-xs text-(--text-muted)">
            <span className="inline-flex items-center gap-2 text-(--text-secondary)">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--aero-3)' }}
              />
              Open for AI Automation &amp; Full-Stack Software roles · {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Desktop 2D Frutiger Aero Code Tile when 3D & Motion is off */}
        {!show3D && (
          <div className="hero-fade hidden lg:col-span-6 lg:block">
            <StaticCodeTile variant="hero" />
          </div>
        )}
      </div>
    </section>
  );
}
