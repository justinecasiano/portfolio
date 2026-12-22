import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  // Reveal full diagram naturally when scrolling into view (keeps native scroll rhythm — no scroll-jacking pin)
  const [revealStage, setRevealStage] = useState(8);

  const timerRef = useRef<number | null>(null);

  const workflow = WORKFLOWS[activeWorkflowIdx] ?? WORKFLOWS[0];
  const activeNode =
    workflow.nodes[Math.min(activeStepIndex, workflow.nodes.length - 1)];

  const stopSimulation = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsSimulating(false);
  }, [setIsSimulating]);

  const runSimulation = useCallback(() => {
    stopSimulation();
    setIsSimulating(true);
    setActiveStepIndex(0);
    setRevealStage(1);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= WORKFLOWS[activeWorkflowIdx].nodes.length) {
        stopSimulation();
        return;
      }
      setActiveStepIndex(step);
      setRevealStage(Math.min(8, step * 2 + 1));
    }, 850);
  }, [stopSimulation, setIsSimulating, setActiveStepIndex, activeWorkflowIdx]);

  useEffect(() => {
    if (externalRunSignal > 0) runSimulation();
  }, [externalRunSignal, runSimulation]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  // Sync progress indicator cleanly using GPU-composited scaleX (zero scroll-jacking pin!)
  useEffect(() => {
    if (progressBarRef.current) {
      const ratio = (activeWorkflowIdx + 1) / WORKFLOWS.length;
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    }
  }, [activeWorkflowIdx]);

  // Instant, zero-lag tab switch
  const handleSelectWorkflow = useCallback(
    (idx: number) => {
      stopSimulation();
      setActiveWorkflowIdx(idx);
      setActiveStepIndex(0);
      setRevealStage(8);
    },
    [stopSimulation, setActiveWorkflowIdx, setActiveStepIndex],
  );

  const handleSelectNode = useCallback(
    (idx: number) => {
      stopSimulation();
      setActiveStepIndex(idx);
      setRevealStage((prev) => Math.max(prev, Math.min(8, idx * 2 + 1)));
    },
    [stopSimulation, setActiveStepIndex],
  );

  const cumulativeMs = workflow.nodes
    .slice(0, activeStepIndex + 1)
    .reduce((sum, n) => sum + n.latencyMs, 0);

  return (
    <section
      id="workflows"
      ref={sectionRef}
      className="relative z-10 flex flex-col justify-center border-t border-(--hairline) py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              How my AI workflows run
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
              Interactive architecture walkthroughs across {WORKFLOWS.length} automation blueprints. Click any step to inspect its role or run a scripted sample trace.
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
                  <span>Running sample trace…</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Run sample trace</span>
                </>
              )}
            </button>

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

        {/* Workflow Selector Tabs + Tool List */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-(--hairline) pt-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Workflow blueprints"
            className="flex flex-wrap items-center gap-1.5"
          >
            {WORKFLOWS.map((wf, idx) => {
              const active = idx === activeWorkflowIdx;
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

        {/* Smooth GPU-composited progress indicator */}
        <div className="mt-3.5 hidden items-center gap-3 lg:flex">
          <span className="font-mono text-xs tabular-nums text-(--text-muted)">
            Blueprint {activeWorkflowIdx + 1} of {WORKFLOWS.length} · Simulated sample trace
          </span>
          <div className="h-0.75 flex-1 overflow-hidden rounded-full bg-(--hairline)">
            <div
              ref={progressBarRef}
              style={{ transform: `scaleX(${1 / WORKFLOWS.length})` }}
              className="aero-bar-gradient h-full w-full origin-left rounded-full transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* Wide, Spacious Progressive Flowchart Stage */}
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

      {/* Live Execution Trace Ribbon + Active Node Inspector */}
      <div className="mx-auto mt-5 w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--hairline) pb-3.5 font-mono text-[11px] text-(--text-muted)">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {workflow.nodes.map((n, idx) => {
              const reached = idx <= activeStepIndex;
              const current = idx === activeStepIndex;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleSelectNode(idx)}
                  className={cn(
                    "inline-flex items-center gap-1 transition-colors cursor-pointer",
                    current
                      ? "font-semibold text-(--aero-ink)"
                      : reached
                        ? "text-(--text-primary)"
                        : "text-(--text-muted) hover:text-(--text-secondary)",
                  )}
                >
                  <span>
                    {idx < activeStepIndex ? "✓" : current ? "●" : "○"}
                  </span>
                  <span>{n.step}</span>
                  <span>{n.title}</span>
                  {idx < workflow.nodes.length - 1 && (
                    <span className="mx-1 opacity-40">→</span>
                  )}
                </button>
              );
            })}
          </div>
          <span className="tabular-nums text-(--aero-ink-2)">
            Sample trace: {cumulativeMs}ms
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.16 }}
            className="pt-4"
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
                      · {activeNode.tool} ({activeNode.latencyMs}ms)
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
