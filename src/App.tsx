import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Toaster, toast } from "sonner";
import { PROFILE } from "@/data/profile";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { useTheme } from "@/hooks/useTheme";
import { useWindowResizing } from "@/hooks/useWindowResizing";
import { AmbientAeroMesh } from "@/components/layout/AmbientAeroMesh";
import { Navbar } from "@/components/layout/Navbar";
import { FooterTelemetry } from "@/components/layout/FooterTelemetry";
import { AeroCursor } from "@/components/cursor/AeroCursor";
import { Hero } from "@/components/sections/Hero";
import { StackMarquee } from "@/components/sections/StackMarquee";
import { WorkflowStudio } from "@/components/sections/WorkflowStudio";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CredentialsShowcase } from "@/components/sections/CredentialsShowcase";
import { ContactSection } from "@/components/sections/ContactSection";
import type { ScrollStoryState } from "@/components/three/AeroCodeTileScene";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_3D_MEDIA_QUERY = "(min-width: 1024px)";

const AeroCodeTileScene = lazy(
  () => import("@/components/three/AeroCodeTileScene"),
);

function matchesDesktop3D(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_3D_MEDIA_QUERY).matches;
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function App() {
  const storyRef = useRef<ScrollStoryState>({
    progress: 0,
    heroPresence: 1,
    stackHide: 0,
    contactPresence: 0,
  });

  const { reducedMotion, toggleReducedMotion } = useReducedMotionPref();
  const { theme, toggleTheme } = useTheme(reducedMotion);
  const isResizing = useWindowResizing(240);
  const wasResizingRef = useRef(false);

  // Pause GSAP timelines while resizing and refresh ScrollTrigger once settled
  useEffect(() => {
    if (isResizing) {
      wasResizingRef.current = true;
      gsap.globalTimeline.pause();
      return;
    }

    if (wasResizingRef.current) {
      wasResizingRef.current = false;
      if (!reducedMotion) {
        gsap.globalTimeline.resume();
        const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(rafId);
      }
    }
  }, [isResizing, reducedMotion]);

  const [copied, setCopied] = useState(false);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [externalRunSignal, setExternalRunSignal] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(matchesDesktop3D);
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    matchesDesktop3D() && !reducedMotion ? hasWebGLSupport() : false,
  );

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_3D_MEDIA_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (isDesktop && !reducedMotion && !webglReady) {
      setWebglReady(hasWebGLSupport());
    }
  }, [isDesktop, reducedMotion, webglReady]);

  const show3D = isDesktop && webglReady && !reducedMotion;

  // Section-accurate ScrollTriggers feeding Shard 3D Code Tile with zero React re-renders
  useEffect(() => {
    if (!show3D) return;

    const triggers: ScrollTrigger[] = [];

    triggers.push(
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          storyRef.current.progress = self.progress;
        },
      }),
    );

    const heroEl = document.getElementById("top");
    if (heroEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom 35%",
          scrub: true,
          onUpdate: (self) => {
            storyRef.current.heroPresence = 1 - self.progress;
          },
          onLeave: () => {
            storyRef.current.heroPresence = 0;
          },
          onEnterBack: () => {
            storyRef.current.heroPresence = 1;
          },
        }),
      );
    }

    // Slide the shrunk 3D Shard off-right while crossing Stack & Tooling, then slide back in on Automation Architecture!
    const stackEl = document.getElementById("stack");
    if (stackEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: stackEl,
          start: "top 86%",
          end: "bottom 28%",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            let hide = 1;
            if (p < 0.24) hide = p / 0.24;
            else if (p > 0.74) hide = (1 - p) / 0.26;
            storyRef.current.stackHide = Math.max(0, Math.min(1, hide));
          },
          onLeave: () => {
            storyRef.current.stackHide = 0;
          },
          onLeaveBack: () => {
            storyRef.current.stackHide = 0;
          },
        }),
      );
    }

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: contactEl,
          start: "top 85%",
          end: "top 30%",
          scrub: true,
          onUpdate: (self) => {
            storyRef.current.contactPresence = self.progress;
          },
          onLeaveBack: () => {
            storyRef.current.contactPresence = 0;
          },
          onLeave: () => {
            storyRef.current.contactPresence = 1;
          },
        }),
      );
    }

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      triggers.forEach((tr) => tr.kill());
    };
  }, [show3D]);

  // Preserve exact visual scroll position under the footer when toggling 3D & Motion
  // (compensates cleanly for the pinned WorkflowStudio spacer being added or removed!)
  const handleToggleReducedMotion = useCallback(() => {
    const footerEl = document.getElementById("site-footer");
    const prevFooterTop = footerEl?.getBoundingClientRect().top ?? null;

    toggleReducedMotion();

    if (prevFooterTop !== null) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh(true);
          const nextFooterTop = document
            .getElementById("site-footer")
            ?.getBoundingClientRect().top;
          if (typeof nextFooterTop === "number") {
            const delta = nextFooterTop - prevFooterTop;
            if (Math.abs(delta) > 2) {
              window.scrollTo({
                top: Math.max(0, window.scrollY + delta),
                behavior: "instant",
              });
            }
            ScrollTrigger.update();
          }
        });
      });
    }
  }, [toggleReducedMotion]);

  const handleCopyEmail = useCallback(() => {
    if (!PROFILE.email) return;
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    toast.success(`Copied ${PROFILE.email} to clipboard`);
    window.setTimeout(() => setCopied(false), 2400);
  }, []);

  const handleExploreWorkflows = useCallback(() => {
    document
      .querySelector("#workflows")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    window.setTimeout(() => {
      setExternalRunSignal((n) => n + 1);
    }, 550);
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion={reducedMotion || isResizing ? "always" : "user"}>
      <div className="relative min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-(--bg-elevated-strong) focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-(--text-primary)"
        >
          Skip to content
        </a>

        <AmbientAeroMesh reducedMotion={reducedMotion} />

        {/* Locked-in Shard Mode 3D Aurora Prism Code Tile */}
        {show3D && (
          <Suspense fallback={null}>
            <AeroCodeTileScene
              theme={theme}
              storyRef={storyRef}
              paused={isResizing}
            />
          </Suspense>
        )}

        <AeroCursor reducedMotion={reducedMotion} paused={isResizing} />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main" className="relative z-10">
          <Hero
            show3D={show3D}
            reducedMotion={reducedMotion}
            paused={isResizing}
            onExploreWorkflows={handleExploreWorkflows}
          />

          <StackMarquee reducedMotion={reducedMotion} />

          <WorkflowStudio
            activeWorkflowIdx={activeWorkflowIdx}
            setActiveWorkflowIdx={setActiveWorkflowIdx}
            activeStepIndex={activeStepIndex}
            setActiveStepIndex={setActiveStepIndex}
            isSimulating={isSimulating}
            setIsSimulating={setIsSimulating}
            externalRunSignal={externalRunSignal}
            reducedMotion={reducedMotion}
            paused={isResizing}
          />

          <ProjectsSection reducedMotion={reducedMotion} />

          <ExperienceSection reducedMotion={reducedMotion} />

          <CredentialsShowcase reducedMotion={reducedMotion} />

          <ContactSection
            show3D={show3D}
            onCopyEmail={handleCopyEmail}
            copied={copied}
            reducedMotion={reducedMotion}
            paused={isResizing}
          />
        </main>

        <FooterTelemetry
          reducedMotion={reducedMotion}
          onToggleReducedMotion={handleToggleReducedMotion}
        />

        <Toaster
          position="bottom-right"
          theme={theme}
          toastOptions={{
            style: {
              borderRadius: "16px",
              backdropFilter: "blur(16px)",
            },
          }}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
