import { memo } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import type { WorkflowBlueprint, WorkflowNodeData } from "@/data/workflows";
import { TechIcon } from "@/components/icons/TechIcon";
import { cn } from "@/lib/utils";

interface WorkflowCanvasProps {
  workflow: WorkflowBlueprint;
  activeStepIndex: number;
  /** Quantized stage 0..8 driving progressive line-first -> node reveal smoothly at 60fps */
  revealStage: number;
  isSimulating: boolean;
  reducedMotion: boolean;
  onSelectNode: (index: number) => void;
}

// Wide 1200x430 coordinate space matching our wide max-w-7xl canvas
function buildBezierPath(from: WorkflowNodeData, to: WorkflowNodeData) {
  const x1 = (from.x / 100) * 1200 + 92;
  const y1 = (from.y / 100) * 430;
  const x2 = (to.x / 100) * 1200 - 92;
  const y2 = (to.y / 100) * 430;
  const dx = Math.max((x2 - x1) * 0.52, 60);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

// Progressive reveal per edge (0..3):
// Stage 0: Node 1 visible + Edge 0 starts glowing
// Stage 1: Edge 0 fully drawn -> Stage 2: Node 2 reveals
// Stage 3: Edge 1 fully drawn -> Stage 4: Node 3 reveals
// Stage 5: Edge 2 fully drawn -> Stage 6: Node 4A reveals
// Stage 7: Edge 3 fully drawn -> Stage 8: Node 4B reveals
function getEdgeDrawProgress(
  edgeIdx: number,
  stage: number,
  reducedMotion: boolean,
) {
  if (reducedMotion) return 1;
  const drawStage = edgeIdx * 2 + 1;
  if (stage >= drawStage) return 1;
  if (stage === drawStage - 1) return 0.55;
  return 0;
}

function isNodeRevealed(
  nodeIdx: number,
  stage: number,
  reducedMotion: boolean,
) {
  if (reducedMotion || nodeIdx === 0) return true;
  return stage >= nodeIdx * 2;
}

export const WorkflowCanvas = memo(function WorkflowCanvas({
  workflow,
  activeStepIndex,
  revealStage,
  isSimulating,
  reducedMotion,
  onSelectNode,
}: WorkflowCanvasProps) {
  const nodeMap = new Map(
    workflow.nodes.map((n, idx) => [n.id, { node: n, idx }]),
  );

  return (
    <div className="relative">
      {/* Wide, Spacious Frosted Aero Canvas (GPU-light, zero SVG Gaussian blur lag!) */}
      <div className="relative hidden overflow-hidden rounded-3xl border border-[var(--border-glass)] bg-[var(--bg-elevated)]/54 px-6 py-6 shadow-[var(--shadow-glass),inset_0_1px_0_var(--specular-top)] backdrop-blur-xl sm:px-8 sm:py-7 md:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 50%, var(--mesh-sky) 0%, var(--mesh-aqua) 42%, transparent 78%)",
          }}
        />

        <div className="relative z-10 mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <span>
            Workflow {workflow.code} · {workflow.nodes.length} steps
          </span>
          <span className="text-[#0088ff] dark:text-[#42e4ff]">
            {isSimulating
              ? "● Executing live trace"
              : "Scroll to reveal step by step · Click any node"}
          </span>
        </div>

        <div className="relative z-10 h-[390px] w-full xl:h-[430px]">
          <svg
            viewBox="0 0 1200 430"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`aero-pipe-${workflow.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#00b0ff" />
                <stop offset="52%" stopColor="#00e6be" />
                <stop offset="100%" stopColor="#52e63a" />
              </linearGradient>
            </defs>

            {workflow.edges.map((edge, edgeIdx) => {
              const fromEntry = nodeMap.get(edge.from);
              const toEntry = nodeMap.get(edge.to);
              if (!fromEntry || !toEntry) return null;

              const pathD = buildBezierPath(fromEntry.node, toEntry.node);
              const drawProgress = getEdgeDrawProgress(
                edgeIdx,
                revealStage,
                reducedMotion,
              );
              const isConnected = drawProgress >= 0.99;

              const midX =
                ((fromEntry.node.x + toEntry.node.x) / 2 / 100) * 1200;
              const midY =
                ((fromEntry.node.y + toEntry.node.y) / 2 / 100) * 430 - 12;

              return (
                <g key={edge.id}>
                  {/* Whisper-faint preview guide track */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeDasharray="5 6"
                    className="text-[#00a8ff]/18 dark:text-[#34e0ff]/16"
                  />

                  {/* Zero-lag soft outer luminous halo stroke (replaces expensive feGaussianBlur!) */}
                  <path
                    d={pathD}
                    pathLength={1}
                    fill="none"
                    stroke="#00e6be"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    strokeDashoffset={1 - drawProgress}
                    style={{
                      opacity: drawProgress > 0.01 ? 0.22 : 0,
                      transition:
                        "stroke-dashoffset 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
                    }}
                  />

                  {/* Crisp vibrant Sky -> Aqua -> Lime progressive line */}
                  <path
                    d={pathD}
                    pathLength={1}
                    fill="none"
                    stroke={`url(#aero-pipe-${workflow.id})`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    strokeDashoffset={1 - drawProgress}
                    style={{
                      opacity: drawProgress > 0.01 ? 1 : 0,
                      transition:
                        "stroke-dashoffset 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
                    }}
                  />

                  {/* Fast, smooth traveling luminous light orbs (dual-circle glow, zero filter overhead!) */}
                  {!reducedMotion && drawProgress > 0.2 && (
                    <>
                      <g>
                        <circle r="10" fill="#00e6be" opacity="0.28" />
                        <circle
                          r="4.8"
                          fill="#ffffff"
                          stroke="#00d8ff"
                          strokeWidth="2"
                        />
                        <animateMotion
                          dur={isSimulating ? "1.05s" : "2.1s"}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </g>
                      {isConnected && (
                        <g>
                          <circle r="7" fill="#52e63a" opacity="0.22" />
                          <circle r="3.2" fill="#d8ffff" />
                          <animateMotion
                            dur={isSimulating ? "1.05s" : "2.1s"}
                            begin="1.05s"
                            repeatCount="indefinite"
                            path={pathD}
                          />
                        </g>
                      )}
                    </>
                  )}

                  {edge.label && (
                    <g
                      transform={`translate(${midX}, ${midY})`}
                      style={{
                        opacity: drawProgress > 0.45 ? 1 : 0.2,
                        transition: "opacity 0.28s ease",
                      }}
                    >
                      <rect
                        x="-36"
                        y="-12"
                        width="72"
                        height="22"
                        rx="11"
                        className="fill-white/95 stroke-[#00b0ff]/45 dark:fill-[#072036]/95 dark:stroke-[#34e0ff]/55"
                      />
                      <text
                        textAnchor="middle"
                        y="3"
                        className="fill-[#0073cc] font-mono text-[10px] font-semibold dark:fill-[#68f0ff]"
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Fast CSS-accelerated Interactive Nodes */}
          {workflow.nodes.map((node, index) => {
            const revealed = isNodeRevealed(index, revealStage, reducedMotion);
            const isActive = index === activeStepIndex && revealed;
            const isDone = index < activeStepIndex && revealed;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectNode(index)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                }}
                className={cn(
                  'group absolute w-[186px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-4 text-left transition-[transform,border-color,background-color,opacity] duration-180 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] hover:opacity-100 hover:-translate-y-[calc(50%+4px)] hover:scale-[1.03]',
                  revealed ? 'opacity-100 scale-100' : 'opacity-25 scale-95',
                  isActive
                    ? 'z-20 border-[#00b4ff] bg-white/95 shadow-[0_14px_30px_-8px_rgba(0,188,255,0.52),0_0_0_2px_rgba(0,230,190,0.42)] dark:border-[#34e0ff] dark:bg-[#0c2742]/96'
                    : isDone
                      ? 'z-10 border-[#00e6be]/65 bg-white/90 shadow-[0_8px_20px_-10px_rgba(0,230,190,0.38)] hover:border-[#00b0ff] dark:bg-[#0b2339]/90'
                      : revealed
                        ? 'z-10 border-[var(--border-glass-strong)] bg-white/90 shadow-[var(--shadow-glass)] hover:border-[var(--border-hover)] dark:bg-[#0b2339]/90'
                        : 'z-10 border-dashed border-[var(--border-glass-strong)] bg-white/55 hover:border-solid hover:border-[var(--border-hover)] dark:bg-[#0b2339]/55'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--bg-elevated-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <TechIcon id={node.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#30cc38] dark:text-[#7fff5c]" />
                    ) : isActive ? (
                      <span className="relative flex h-2 w-2 rounded-full bg-[#00e6be] text-[#00e6be] aero-beacon" />
                    ) : null}
                    <span className="font-semibold text-[var(--text-muted)]">
                      {node.step}
                    </span>
                  </div>
                </div>

                <p className="mt-3 font-display text-[13px] font-semibold leading-tight text-[var(--text-primary)]">
                  {node.title}
                </p>
                <p className="mt-1 truncate text-[11px] text-[var(--text-secondary)]">
                  {node.subtitle}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--hairline)] pt-2 font-mono text-[10px] text-[var(--text-muted)]">
                  <span className="max-w-[100px] truncate">{node.tool}</span>
                  <span className="inline-flex items-center gap-0.5 text-[#0080eb] dark:text-[#42e4ff]">
                    <Clock className="h-2.5 w-2.5" />
                    {node.latencyMs}ms
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Clean Vertical Flowchart */}
      <div className="flex flex-col divide-y divide-[var(--hairline)] rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)]/65 md:hidden">
        {workflow.nodes.map((node, index) => {
          const isActive = index === activeStepIndex;
          const isDone = index < activeStepIndex;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(index)}
              data-active={isActive}
              className="aero-row-highlight flex items-center gap-3.5 px-4 py-4 text-left cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-glass-strong)] bg-[var(--bg-elevated-strong)]">
                <TechIcon id={node.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-semibold text-[#0080eb] dark:text-[#42e4ff]">
                    {node.step} · {node.tool}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {isDone ? "✓ " : ""}
                    {node.latencyMs}ms
                  </span>
                </div>
                <p className="mt-0.5 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {node.title}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {node.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
