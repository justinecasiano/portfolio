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
const ROW3 = STACK_ITEMS.filter((s) => s.row === 3);
const ROW1_SEGMENT = [...ROW1, ...ROW1];
const ROW2_SEGMENT = [...ROW2, ...ROW2];
const ROW3_SEGMENT = [...ROW3, ...ROW3];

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
      className="relative z-10 border-t border-(--hairline) py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
              Tools I build and automate with
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter stack by role"
            className="inline-flex flex-wrap items-center gap-1 border-b border-(--hairline) pb-1"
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
                    "relative min-h-10 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "text-(--aero-btn-text)"
                      : "text-(--text-secondary) hover:text-(--text-primary)",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="aero-pill-active absolute inset-0 rounded-full"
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

            <div className="marquee-row flex w-full overflow-hidden py-1">
              {[0, 1].map((copy) => (
                <div
                  key={`r3-seg-${copy}`}
                  aria-hidden={copy === 1}
                  className="marquee-segment-left-slow flex shrink-0 items-center gap-3.5 pr-3.5"
                >
                  {ROW3_SEGMENT.map((item, idx) => (
                    <StackBadge
                      key={`r3-${copy}-${item.id}-${idx}`}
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
        <span className="hidden font-mono text-[11px] text-(--text-muted) sm:inline">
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
    <div className="inline-flex min-h-6.5 items-center gap-2.5 font-mono text-xs text-(--text-muted)">
      {hoveredItem ? (
        <>
          <TechIcon id={hoveredItem.icon} className="h-4 w-4" />
          <span className="font-semibold text-(--text-primary)">{hoveredItem.name}</span>
          <span>·</span>
          <span className="text-(--text-secondary)">{hoveredItem.note}</span>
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
    <button
      type="button"
      onMouseEnter={() => onHover(item)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(item)}
      onBlur={() => onHover(null)}
      className={cn(
        'group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium select-none cursor-pointer transition-[transform,border-color,background-color,color,opacity] duration-150 ease-out',
        highlighted
          ? 'aero-stack-pill opacity-100'
          : 'aero-stack-pill-dim opacity-30 scale-[0.97]',
        filteredActive && 'border-(--aero-1)!'
      )}
    >
      <TechIcon
        id={item.icon}
        className="h-4.5 w-4.5 transition-transform duration-150 group-hover:scale-110"
      />
      <span className="whitespace-nowrap font-medium">{item.name}</span>
    </button>
  );
});
