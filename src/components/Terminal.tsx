"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Window-chrome terminal card with a title bar + traffic lights. */
export function TerminalWindow({
  title,
  children,
  className,
  titleRight,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleRight?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-border bg-card shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_8%,transparent)]",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 truncate text-xs text-muted-foreground">
          {title}
        </span>
        {titleRight && <span className="ml-auto">{titleRight}</span>}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

/** Static blinking block caret. */
export function Caret({ amber }: { amber?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block h-[1.05em] w-[0.55em] translate-y-[0.12em] animate-[blink_1.05s_step-end_infinite]",
        amber ? "bg-amber" : "bg-primary"
      )}
    />
  );
}

/** Types out text once it enters the viewport. */
export function useTypewriter(text: string, speed = 22, startDelay = 0) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOut(text);
      setDone(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          let i = 0;
          const begin = () => {
            const id = setInterval(() => {
              i += 1;
              setOut(text.slice(0, i));
              if (i >= text.length) {
                clearInterval(id);
                setDone(true);
              }
            }, speed);
          };
          const t = setTimeout(begin, startDelay);
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [text, speed, startDelay]);

  return { out, done, ref };
}

/** Prompt prefix like `yash@portfolio:~/experience$`. */
export function Prompt({ path }: { path: string }) {
  return (
    <span className="text-sm">
      <span className="text-primary">yash@portfolio</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-amber">~/{path}</span>
      <span className="text-muted-foreground">$ </span>
    </span>
  );
}
