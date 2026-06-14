"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  // dot follows tightly, ring lags for a trailing feel
  const ringX = useSpring(mx, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 350, damping: 28, mass: 0.5 });

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (hidden) setHidden(false);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'
      );
      setHovering(!!interactive);
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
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
      {/* trailing ring */}
      <motion.div
        className="absolute rounded-full border border-foreground/40"
        style={{ left: ringX, top: ringY, x: "-50%", y: "-50%" }}
        animate={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          opacity: hovering ? 1 : 0.5,
          borderColor: hovering
            ? "var(--primary)"
            : "color-mix(in oklch, var(--foreground) 40%, transparent)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      {/* center dot */}
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-primary"
        style={{ left: mx, top: my, x: "-50%", y: "-50%" }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
    </div>
  );
}
