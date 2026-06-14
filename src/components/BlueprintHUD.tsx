"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

const SECTION_LABELS: Record<string, string> = {
  home: "FIG.01 IDENTITY",
  experience: "FIG.02 EXPERIENCE",
  projects: "FIG.03 COMPONENTS",
  "skills-section": "FIG.04 STACK",
  coding: "FIG.05 METRICS",
  education: "FIG.06 BACKGROUND",
  contact: "FIG.07 TRANSMIT",
};

export default function BlueprintHUD() {
  const [enabled, setEnabled] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [coord, setCoord] = useState({ x: 0, y: 0 });
  const [section, setSection] = useState("FIG.01 IDENTITY");
  const [locked, setLocked] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const left = useMotionTemplate`${x}px`;
  const top = useMotionTemplate`${y}px`;
  const rafScheduled = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (hidden) setHidden(false);
      if (!rafScheduled.current) {
        rafScheduled.current = true;
        requestAnimationFrame(() => {
          setCoord({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
          rafScheduled.current = false;
        });
      }
      const el = (e.target as HTMLElement).closest(
        'a, button, [role="button"], [data-cursor="hover"]'
      );
      setLocked(!!el);
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && en.target.id) {
            setSection(SECTION_LABELS[en.target.id] ?? en.target.id.toUpperCase());
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document
      .querySelectorAll("section[id]")
      .forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      observer.disconnect();
      document.documentElement.classList.remove("has-custom-cursor");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: hidden ? 0 : 1, transition: "opacity 0.2s" }}
      aria-hidden
    >
      {/* crosshair lines */}
      <motion.div
        className="absolute left-0 h-px w-full bg-primary/40"
        style={{ top }}
      />
      <motion.div
        className="absolute top-0 h-full w-px bg-primary/40"
        style={{ left }}
      />

      {/* center marker */}
      <motion.div
        className="absolute flex items-center justify-center"
        style={{ left, top, x: "-50%", y: "-50%" }}
      >
        <div
          className={`border border-primary transition-all duration-150 ${
            locked ? "h-6 w-6 bg-primary/10" : "h-3 w-3"
          }`}
        />
      </motion.div>

      {/* coordinate readout, offset from cursor */}
      <motion.div
        className="absolute"
        style={{ left, top, x: 16, y: 16 }}
      >
        <div className="border border-primary/50 bg-background/85 px-2 py-1 font-mono text-[10px] leading-tight text-primary backdrop-blur-sm">
          <div>
            X:{String(coord.x).padStart(4, "0")} Y:
            {String(coord.y).padStart(4, "0")}
          </div>
          <div className="text-muted-foreground">{section}</div>
        </div>
      </motion.div>
    </div>
  );
}
