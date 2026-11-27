import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AeroBackdropId } from '@/data/backgrounds';

gsap.registerPlugin(ScrollTrigger);

interface AmbientAeroMeshProps {
  reducedMotion: boolean;
  backdropId: AeroBackdropId;
}

const BACKDROP_BASE_GRADIENTS: Record<AeroBackdropId, string> = {
  triad: [
    'radial-gradient(62vw 58vh at 14% 8%, var(--mesh-sky) 0%, var(--mesh-aqua) 36%, transparent 72%)',
    'radial-gradient(58vw 64vh at 88% 46%, var(--mesh-aqua) 0%, var(--mesh-lime) 38%, transparent 74%)',
    'radial-gradient(64vw 56vh at 36% 96%, var(--mesh-ice) 0%, var(--mesh-aqua) 34%, var(--mesh-lime) 58%, transparent 80%)',
  ].join(', '),

  horizon: [
    'radial-gradient(125vw 62vh at 50% -6%, var(--mesh-sky) 0%, var(--mesh-aqua) 42%, transparent 76%)',
    'radial-gradient(115vw 48vh at 50% 106%, var(--mesh-lime) 0%, var(--mesh-aqua) 38%, transparent 76%)',
    'linear-gradient(180deg, var(--mesh-ice) 0%, transparent 32%, transparent 68%, var(--mesh-aqua) 100%)',
  ].join(', '),

  'aurora-ribbon': [
    'linear-gradient(128deg, transparent 6%, var(--mesh-sky) 26%, var(--mesh-aqua) 48%, var(--mesh-lime) 68%, transparent 88%)',
    'linear-gradient(218deg, transparent 18%, var(--mesh-ice) 44%, var(--mesh-aqua) 60%, transparent 84%)',
    'radial-gradient(68vw 54vh at 82% 16%, var(--mesh-sky) 0%, transparent 72%)',
  ].join(', '),

  'center-halo': [
    'radial-gradient(56vw 58vh at 50% 44%, var(--mesh-aqua) 0%, var(--mesh-sky) 36%, var(--mesh-lime) 60%, transparent 82%)',
    'radial-gradient(74vw 38vh at 50% 0%, var(--mesh-ice) 0%, transparent 72%)',
  ].join(', '),

  'split-duotone': [
    'radial-gradient(66vw 94vh at -4% 38%, var(--mesh-sky) 0%, var(--mesh-ice) 42%, transparent 76%)',
    'radial-gradient(66vw 94vh at 104% 62%, var(--mesh-lime) 0%, var(--mesh-aqua) 44%, transparent 76%)',
  ].join(', '),

  'top-canopy': [
    'radial-gradient(96vw 62vh at 50% -14%, var(--mesh-sky) 0%, var(--mesh-aqua) 40%, var(--mesh-lime) 64%, transparent 84%)',
    'radial-gradient(46vw 42vh at 14% 2%, var(--mesh-ice) 0%, transparent 72%)',
    'radial-gradient(46vw 42vh at 86% 2%, var(--mesh-aqua) 0%, transparent 72%)',
  ].join(', '),

  'bubble-bokeh': [
    'radial-gradient(38vw 38vw at 12% 18%, var(--mesh-sky) 0%, transparent 72%)',
    'radial-gradient(34vw 34vw at 88% 24%, var(--mesh-aqua) 0%, transparent 72%)',
    'radial-gradient(36vw 36vw at 78% 84%, var(--mesh-lime) 0%, transparent 72%)',
    'radial-gradient(30vw 30vw at 18% 82%, var(--mesh-ice) 0%, transparent 72%)',
  ].join(', '),
};

export function AmbientAeroMesh({
  reducedMotion,
  backdropId,
}: AmbientAeroMeshProps) {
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

      {/* Zero-lag palette-aware Frutiger Aero background distribution */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ background: BACKDROP_BASE_GRADIENTS[backdropId] }}
      >
        {/* Subtle floating layer tailored per distribution (all closest-side -> zero clipping!) */}
        {!reducedMotion && backdropId === 'triad' && (
          <div
            className="aero-mesh-float absolute right-[-14%] top-[-16%] h-[68vh] w-[62vw] will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, transparent 100%)',
            }}
          />
        )}

        {!reducedMotion && backdropId === 'horizon' && (
          <div
            className="aero-mesh-float absolute inset-x-[-10%] bottom-[-14%] h-[42vh] will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-aqua) 0%, transparent 100%)',
            }}
          />
        )}

        {!reducedMotion && backdropId === 'aurora-ribbon' && (
          <div
            className="aero-mesh-float absolute left-[-12%] top-[18%] h-[54vh] w-[124vw] -rotate-12 will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-aqua) 0%, var(--mesh-sky) 46%, transparent 100%)',
            }}
          />
        )}

        {!reducedMotion && backdropId === 'center-halo' && (
          <div
            className="aero-mesh-float absolute left-1/2 top-[42%] h-[64vh] w-[58vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, var(--mesh-aqua) 45%, transparent 100%)',
            }}
          />
        )}

        {!reducedMotion && backdropId === 'split-duotone' && (
          <>
            <div
              className="aero-mesh-float absolute left-[-16%] top-[14%] h-[66vh] w-[48vw] will-change-transform"
              style={{
                background:
                  'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, transparent 100%)',
              }}
            />
            <div
              className="aero-mesh-float absolute right-[-16%] bottom-[8%] h-[66vh] w-[48vw] will-change-transform"
              style={{
                animationDirection: 'reverse',
                background:
                  'radial-gradient(closest-side at 50% 50%, var(--mesh-lime) 0%, transparent 100%)',
              }}
            />
          </>
        )}

        {!reducedMotion && backdropId === 'top-canopy' && (
          <div
            className="aero-mesh-float absolute left-[18%] top-[-22%] h-[52vh] w-[64vw] will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-aqua) 0%, transparent 100%)',
            }}
          />
        )}

        {backdropId === 'bubble-bokeh' && (
          <>
            {[
              { pos: 'left-[7%] top-[14%] h-44 w-44', c1: 'var(--mesh-sky)', c2: 'var(--mesh-aqua)', rev: false },
              { pos: 'right-[9%] top-[18%] h-52 w-52', c1: 'var(--mesh-aqua)', c2: 'var(--mesh-lime)', rev: true },
              { pos: 'left-[14%] bottom-[14%] h-36 w-36', c1: 'var(--mesh-ice)', c2: 'var(--mesh-sky)', rev: true },
              { pos: 'right-[14%] bottom-[16%] h-48 w-48', c1: 'var(--mesh-lime)', c2: 'var(--mesh-aqua)', rev: false },
              { pos: 'left-[52%] top-[56%] h-32 w-32', c1: 'var(--mesh-aqua)', c2: 'var(--mesh-ice)', rev: false },
            ].map((orb, i) => (
              <div
                key={i}
                className={`absolute rounded-full border border-white/35 dark:border-white/12 ${orb.pos} ${!reducedMotion ? 'aero-mesh-float will-change-transform' : ''}`}
                style={{
                  animationDirection: orb.rev ? 'reverse' : 'normal',
                  background: `radial-gradient(closest-side at 34% 28%, rgba(255,255,255,0.45) 0%, ${orb.c1} 42%, ${orb.c2} 78%, transparent 100%)`,
                }}
              />
            ))}
          </>
        )}
      </div>
    </>
  );
}
