import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Zap,
} from "lucide-react";
import { WORKFLOWS } from "@/data/workflows";
import { WorkflowCanvas } from "@/components/workflow/WorkflowCanvas";
import { TechIcon } from "@/components/icons/TechIcon";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface WorkflowStudioProps {
  activeWorkflowIdx: number;
  setActiveWorkflowIdx: React.Dispatch<React.SetStateAction<number>>;
  activeStepIndex: number;
  setActiveStepIndex: React.Dispatch<React.SetStateAction<number>>;
  isSimulating: boolean;
  setIsSimulating: React.Dispatch<React.SetStateAction<boolean>>;
  externalRunSignal: number;
  reducedMotion: boolean;
  paused?: boolean;
}

export function WorkflowStudio({
  activeWorkflowIdx,
  setActiveWorkflowIdx,
  activeStepIndex,
  setActiveStepIndex,
  isSimulating,
  setIsSimulating,
  externalRunSignal,
  reducedMotion,
  paused = false,
}: WorkflowStudioProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const safeIdx = Math.min(activeWorkflowIdx, WORKFLOWS.length - 1);
  const workflow = WORKFLOWS[safeIdx] ?? WORKFLOWS[0];
  const maxStage = workflow.nodes.length * 2;

  const [revealStage, setRevealStage] = useState(() =>
    reducedMotion ? maxStage : 0,
  );
  const timerRef = useRef<number | null>(null);
  const userInteractedRef = useRef(false);

  const activeNode =
    workflow.nodes[Math.min(activeStepIndex, workflow.nodes.length - 1)];

  // Smooth progressive scroll-triggered reveal as the user scrolls into the workflow canvas
  useEffect(() => {
    if (reducedMotion) {
      setRevealStage(maxStage);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "center 42%",
      scrub: 0.25,
      onUpdate: (self) => {
        if (userInteractedRef.current) return;
        const stage = Math.round(self.progress * maxStage);
        setRevealStage((prev) => Math.max(prev, stage));
        const nextIdx = Math.min(
          workflow.nodes.length - 1,
          Math.floor(self.progress * workflow.nodes.length),
        );
        setActiveStepIndex(nextIdx);
      },
    });

    return () => trigger.kill();
  }, [reducedMotion, maxStage, workflow.nodes.length, setActiveStepIndex]);

  const stopSimulation = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsSimulating(false);
  }, [setIsSimulating]);

  const runSimulation = useCallback(() => {
    userInteractedRef.current = true;
    stopSimulation();
    setIsSimulating(true);
    setActiveStepIndex(0);
    setRevealStage(1);

    let step = 0;
    const totalNodes = (WORKFLOWS[safeIdx] ?? WORKFLOWS[0]).nodes.length;
    const stageCap = totalNodes * 2;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= totalNodes) {
        stopSimulation();
        return;
      }
      setActiveStepIndex(step);
      setRevealStage(Math.min(stageCap, step * 2 + 1));
    }, 850);
  }, [stopSimulation, setIsSimulating, setActiveStepIndex, safeIdx]);

  useEffect(() => {
    if (externalRunSignal > 0) runSimulation();
  }, [externalRunSignal, runSimulation]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (progressBarRef.current) {
      const ratio = (activeStepIndex + 1) / workflow.nodes.length;
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    }
  }, [activeStepIndex, workflow.nodes.length]);

  const handleSelectWorkflow = useCallback(
    (idx: number) => {
      stopSimulation();
      setActiveWorkflowIdx(idx);
      setActiveStepIndex(0);
      setRevealStage((WORKFLOWS[idx] ?? WORKFLOWS[0]).nodes.length * 2);
    },
    [stopSimulation, setActiveWorkflowIdx, setActiveStepIndex],
  );

  const handleSelectNode = useCallback(
    (idx: number) => {
      userInteractedRef.current = true;
      stopSimulation();
      setActiveStepIndex(idx);
      setRevealStage((prev) => Math.max(prev, Math.min(maxStage, idx * 2 + 1)));
    },
    [stopSimulation, setActiveStepIndex, maxStage],
  );

  return (
    <section
      id="workflows"
      ref={sectionRef}
      className="relative z-10 flex flex-col justify-center border-t border-(--hairline) py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              How my AI automation runs
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
              {workflow.summary} Click any step to inspect.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={runSimulation}
              className="aero-btn-primary inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold cursor-pointer"
            >
              {isSimulating ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5 animate-spin" />
                  <span>Stepping through flow…</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Run walkthrough</span>
                </>
              )}
            </button>

            {workflow.repoUrl && (
              <a
                href={workflow.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="aero-glass aero-interactive inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold text-(--text-primary)"
              >
                <TechIcon id="github" className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            <div className="aero-glass inline-flex items-center rounded-full p-1">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() =>
                  handleSelectNode(
                    (activeStepIndex - 1 + workflow.nodes.length) %
                      workflow.nodes.length,
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full text-(--text-secondary) transition-colors hover:bg-(--aero-soft) hover:text-(--text-primary) cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs font-semibold tabular-nums text-(--text-secondary)">
                {activeStepIndex + 1}/{workflow.nodes.length}
              </span>
              <button
                type="button"
                aria-label="Next step"
                onClick={() =>
                  handleSelectNode(
                    (activeStepIndex + 1) % workflow.nodes.length,
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full text-(--text-secondary) transition-colors hover:bg-(--aero-soft) hover:text-(--text-primary) cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Workflow Pill + Real Tools + Headline Impact */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-(--hairline) pt-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="AI automation workflows"
            className="flex flex-wrap items-center gap-1.5"
          >
            {WORKFLOWS.map((wf, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={wf.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectWorkflow(idx)}
                  className={cn(
                    "relative min-h-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "text-(--aero-btn-text)"
                      : "text-(--text-secondary) hover:bg-(--aero-soft) hover:text-(--aero-ink)",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="workflow-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="aero-pill-active absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{wf.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {workflow.tools.map((t) => (
              <span
                key={t.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-(--border-glass) bg-(--bg-elevated) px-2.5 py-1 text-[11px] font-medium text-(--text-secondary)"
              >
                <TechIcon id={t.icon} className="h-3.5 w-3.5" />
                <span>{t.name}</span>
              </span>
            ))}
            <span className="font-mono text-xs font-semibold text-(--aero-ink-2)">
              {workflow.headlineMetric}
            </span>
          </div>
        </div>

        {/* Architecture telemetry strip */}
        <div className="mt-3.5 hidden items-center gap-3 lg:flex">
          <span className="font-mono text-xs tabular-nums text-(--text-muted)">
            {workflow.nodeSummary}
          </span>
          <div className="h-0.75 flex-1 overflow-hidden rounded-full bg-(--hairline)">
            <div
              ref={progressBarRef}
              style={{ transform: `scaleX(${1 / workflow.nodes.length})` }}
              className="aero-bar-gradient h-full w-full origin-left rounded-full transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Wide Frosted Aero Flowchart Canvas */}
      <div className="mx-auto mt-5 w-full max-w-7xl px-5 sm:px-8">
        <WorkflowCanvas
          workflow={workflow}
          activeStepIndex={activeStepIndex}
          revealStage={revealStage}
          isSimulating={isSimulating}
          reducedMotion={reducedMotion}
          paused={paused}
          onSelectNode={handleSelectNode}
        />
      </div>

      {/* Active Node Inspector */}
      <div className="mx-auto mt-4 w-full max-w-7xl px-5 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.16 }}
            className="border-t border-(--hairline) pt-4"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-(--border-glass-strong) bg-(--bg-elevated-strong) shadow-sm">
                  <TechIcon id={activeNode.icon} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-(--aero-ink)">
                      STEP {activeNode.step}
                    </span>
                    <h3 className="font-display text-base font-semibold text-(--text-primary)">
                      {activeNode.title}
                    </h3>
                    <span className="font-mono text-xs text-(--text-muted)">
                      · {activeNode.tool}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-(--text-secondary)">
                    {activeNode.purpose}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <span className="aero-badge-impact inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                  <Zap className="h-3.5 w-3.5" />
                  {activeNode.impact}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
