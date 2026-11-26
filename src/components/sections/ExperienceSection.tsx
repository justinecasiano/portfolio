import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE } from '@/data/experience';
import { PROFILE } from '@/data/profile';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.ledger-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ledger-list',
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.ledger-row', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ledger-list',
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 border-t border-[var(--hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Crisp Human Bio (No generic KPI boxes!) */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0088ff] dark:text-[#42e4ff]">
              Background
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
              College student, real shipping habits.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.aboutShort}
            </p>
          </div>
        </div>

        {/* Right: Clean Editorial Typographic Ledger */}
        <div className="ledger-list lg:col-span-8">
          {EXPERIENCE.map((item) => (
            <div key={item.id} className="relative">
              <div className="ledger-line h-[1px] w-full bg-gradient-to-r from-[#00b0ff]/45 via-[#00e6be]/30 to-transparent" />
              <div className="ledger-row aero-row-highlight grid grid-cols-1 gap-3 px-4 py-6 sm:grid-cols-12 sm:px-5">
                <div className="sm:col-span-4">
                  <p className="font-mono text-xs font-semibold text-[#0080eb] dark:text-[#42e4ff]">
                    {item.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.type}
                  </p>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {item.org}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#007a65] dark:text-[#5ffad8]">
                    {item.highlights.map((h) => (
                      <span key={h}>↗ {h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="ledger-line h-[1px] w-full bg-gradient-to-r from-[#00b0ff]/45 via-[#00e6be]/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
