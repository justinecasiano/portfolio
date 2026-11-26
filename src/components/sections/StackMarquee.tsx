import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  STACK_FILTERS,
  STACK_ITEMS,
  type StackCategory,
  type StackItem,
} from "@/data/stack";
import { TechIcon } from "@/components/icons/TechIcon";
import { cn } from "@/lib/utils";

const ROW1 = STACK_ITEMS.filter((s) => s.row === 1);
const ROW2 = STACK_ITEMS.filter((s) => s.row === 2);
const ROW1_SEGMENT = [...ROW1, ...ROW1];
const ROW2_SEGMENT = [...ROW2, ...ROW2];

export function StackMarquee({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [filter, setFilter] = useState<StackCategory>("all");
  // Isolated readout text state via tiny child component so hovering NEVER re-renders the 88 marquee pills!
  const readoutRef = useRef<((item: StackItem | null) => void) | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '120px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleHover = useCallback((item: StackItem | null) => {
    readoutRef.current?.(item);
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      data-marquee-paused={!inView ? 'true' : 'false'}
      className="relative z-10 border-t border-[var(--hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0088ff] dark:text-[#42e4ff]">
              Stack &amp; Tooling
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Tools I build and automate with.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter stack by role"
            className="inline-flex flex-wrap items-center gap-1 border-b border-[var(--hairline)] pb-1"
          >
            {STACK_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "text-[#021e2e]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00b0ff] via-[#00e6be] to-[#52e63a] shadow-[0_6px_16px_-4px_rgba(0,180,255,0.55),inset_0_1px_0_rgba(255,255,255,0.85)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Zero-blur-overhead, GPU-composited seamless endless marquee */}
      <div
        className="relative mt-9 space-y-3.5 py-2"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        {reducedMotion ? (
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3 px-5 sm:px-8">
            {STACK_ITEMS.map((item) => (
              <StackBadge
                key={item.id}
                item={item}
                highlighted={filter === "all" || item.category === filter}
                filteredActive={filter !== "all" && item.category === filter}
                onHover={handleHover}
              />
            ))}
          </div>
        ) : (
          <>
            <div className="marquee-row flex w-full overflow-hidden py-1">
              {[0, 1].map((copy) => (
                <div
                  key={`r1-seg-${copy}`}
                  aria-hidden={copy === 1}
                  className="marquee-segment-left flex shrink-0 items-center gap-3.5 pr-3.5"
                >
                  {ROW1_SEGMENT.map((item, idx) => (
                    <StackBadge
                      key={`r1-${copy}-${item.id}-${idx}`}
                      item={item}
                      highlighted={filter === "all" || item.category === filter}
                      filteredActive={
                        filter !== "all" && item.category === filter
                      }
                      onHover={handleHover}
                    />
                  ))}
                </div>
              ))}
            </div>

            <div className="marquee-row flex w-full overflow-hidden py-1">
              {[0, 1].map((copy) => (
                <div
                  key={`r2-seg-${copy}`}
                  aria-hidden={copy === 1}
                  className="marquee-segment-right flex shrink-0 items-center gap-3.5 pr-3.5"
                >
                  {ROW2_SEGMENT.map((item, idx) => (
                    <StackBadge
                      key={`r2-${copy}-${item.id}-${idx}`}
                      item={item}
                      highlighted={filter === "all" || item.category === filter}
                      filteredActive={
                        filter !== "all" && item.category === filter
                      }
                      onHover={handleHover}
                    />
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Isolated readout bar so hovering pills causes ZERO marquee re-renders! */}
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <StackReadout registerSetter={(fn) => (readoutRef.current = fn)} />
        <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
          {filter === "all"
            ? `${STACK_ITEMS.length} technologies`
            : `${STACK_ITEMS.filter((s) => s.category === filter).length} selected`}
        </span>
      </div>
    </section>
  );
}

function StackReadout({
  registerSetter,
}: {
  registerSetter: (fn: (item: StackItem | null) => void) => void;
}) {
  const [hoveredItem, setHoveredItem] = useState<StackItem | null>(null);

  useEffect(() => {
    registerSetter(setHoveredItem);
  }, [registerSetter]);

  return (
    <div className="inline-flex min-h-[26px] items-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
      {hoveredItem ? (
        <>
          <TechIcon id={hoveredItem.icon} className="h-[16px] w-[16px]" />
          <span className="font-semibold text-[var(--text-primary)]">{hoveredItem.name}</span>
          <span>—</span>
          <span className="text-[var(--text-secondary)]">{hoveredItem.note}</span>
        </>
      ) : (
        <span>Hover any icon to inspect · Marquee pauses on hover</span>
      )}
    </div>
  );
}

// Memoized pill with ZERO expensive per-pill backdrop-filter blur -> instant 60fps hover!
const StackBadge = memo(function StackBadge({
  item,
  highlighted,
  filteredActive,
  onHover,
}: {
  item: StackItem;
  highlighted: boolean;
  filteredActive: boolean;
  onHover: (item: StackItem | null) => void;
}) {
  return (
    <div
      onMouseEnter={() => onHover(item)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        'group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium select-none cursor-default transition-[transform,border-color,background-color,color,opacity] duration-150 ease-out',
        highlighted
          ? 'border-[var(--border-glass-strong)] bg-white/88 text-[var(--text-primary)] shadow-[0_4px_14px_-8px_rgba(0,176,255,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] opacity-100 dark:bg-[#0b233a]/90 dark:shadow-[0_4px_16px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(150,238,255,0.2)]'
          : 'border-[var(--border-glass)] bg-white/45 text-[var(--text-muted)] opacity-30 scale-[0.97] dark:bg-[#0a1e32]/45',
        filteredActive &&
          'border-[#00c4ff] bg-white text-[var(--text-primary)] dark:bg-[#0e304d]',
        'hover:scale-[1.05] hover:opacity-100 hover:border-[#00b0ff] hover:bg-[#e8f8ff] hover:text-[#0066c4] dark:hover:border-[#38e4ff] dark:hover:bg-[#113959] dark:hover:text-[#7df2ff]'
      )}
    >
      <TechIcon
        id={item.icon}
        className="h-[18px] w-[18px] transition-transform duration-150 group-hover:scale-110"
      />
      <span className="whitespace-nowrap font-medium">{item.name}</span>
    </div>
  );
});
