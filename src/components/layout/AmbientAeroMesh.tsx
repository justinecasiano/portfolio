import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AmbientAeroMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!progressRef.current) return;
    const tween = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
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
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#00b0ff] via-[#00e6be] to-[#52e63a] will-change-transform"
        />
      </div>

      {/* Seamless blended Frutiger Aero washes — uses closest-side so NO radial wash ever clips or jags at container bounds! */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{
          background: [
            'radial-gradient(62vw 58vh at 14% 8%, var(--mesh-sky) 0%, var(--mesh-aqua) 36%, transparent 72%)',
            'radial-gradient(58vw 64vh at 88% 46%, var(--mesh-aqua) 0%, var(--mesh-lime) 38%, transparent 74%)',
            'radial-gradient(64vw 56vh at 36% 96%, var(--mesh-ice) 0%, var(--mesh-aqua) 34%, var(--mesh-lime) 58%, transparent 80%)',
          ].join(', '),
        }}
      >
        {!reducedMotion && (
          <div
            className="aero-mesh-float absolute -right-[14%] -top-[16%] h-[68vh] w-[62vw] will-change-transform"
            style={{
              background:
                'radial-gradient(closest-side at 50% 50%, var(--mesh-sky) 0%, transparent 100%)',
            }}
          />
        )}
      </div>
    </>
  );
}
