import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterWordsProps {
  words: string[];
  reducedMotion: boolean;
  className?: string;
  caretClassName?: string;
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  holdMs?: number;
}

export function TypewriterWords({
  words,
  reducedMotion,
  className,
  caretClassName,
  typeSpeedMs = 64,
  deleteSpeedMs = 34,
  holdMs = 2100,
}: TypewriterWordsProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(true);
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">(
    "holding",
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "80px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || words.length <= 1) return;

    const currentWord = words[wordIdx % words.length];
    let delay = typeSpeedMs;

    if (phase === "holding") {
      delay = holdMs;
    } else if (phase === "deleting") {
      delay = deleteSpeedMs;
    } else if (text.length === 0) {
      delay = 240;
    }

    const timer = window.setTimeout(() => {
      if (phase === "holding") {
        setPhase("deleting");
        return;
      }

      if (phase === "deleting") {
        if (text.length > 0) {
          setText(currentWord.slice(0, text.length - 1));
        } else {
          setWordIdx((prev) => (prev + 1) % words.length);
          setPhase("typing");
        }
        return;
      }

      if (text.length < currentWord.length) {
        setText(currentWord.slice(0, text.length + 1));
      } else {
        setPhase("holding");
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    text,
    phase,
    wordIdx,
    words,
    reducedMotion,
    inView,
    typeSpeedMs,
    deleteSpeedMs,
    holdMs,
  ]);

  if (reducedMotion) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span ref={containerRef} className="inline">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={className}>
        {text}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'ml-[0.06em] inline-block h-[0.82em] w-[3px] align-[-0.08em] rounded-full bg-gradient-to-b from-[#00b0ff] via-[#00e6be] to-[#52e63a] shadow-[0_0_10px_rgba(0,224,200,0.8)]',
          phase === 'holding' ? 'aero-caret-blink' : 'opacity-100',
          caretClassName
        )}
      />
    </span>
  );
}
