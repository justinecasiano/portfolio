import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AmbientAeroMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!progressRef.current) return;
    const tween = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent">
        <div
          ref={progressRef}
          className="aero-bar-gradient h-full origin-left scale-x-0 will-change-transform"
        />
      </div>

      {/* Aurora Prism × Split Wash — Editorial left-to-right dual glass glow (closest-side, zero clipping!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background: [
            'radial-gradient(66vw 94vh at -4% 38%, var(--mesh-sky) 0%, var(--mesh-ice) 42%, transparent 76%)',
            'radial-gradient(66vw 94vh at 104% 62%, var(--mesh-lime) 0%, var(--mesh-aqua) 44%, transparent 76%)',
          ].join(', '),
        }}
      >
        {!reducedMotion && (
          <>
            <div
              className="aero-mesh-float absolute left-[-16%] top-[14%] h-[66vh] w-[48vw] opacity-55 will-change-transform dark:opacity-100"
              style={{
                background:
                  'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, transparent 100%)',
              }}
            />
            <div
              className="aero-mesh-float absolute right-[-16%] bottom-[8%] h-[66vh] w-[48vw] opacity-55 will-change-transform dark:opacity-100"
              style={{
                animationDirection: 'reverse',
                background:
                  'radial-gradient(closest-side at 50% 50%, var(--mesh-lime) 0%, transparent 100%)',
              }}
            />
          </>
        )}
      </div>
    </>
  );
}
