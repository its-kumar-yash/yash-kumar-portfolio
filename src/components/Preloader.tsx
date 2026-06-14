"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ease } from "@/lib/motion";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    // Show only once per browser session, and respect reduced motion.
    const seen = sessionStorage.getItem("preloader-seen");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (seen || prefersReduced) {
      setSkip(true);
      setDone(true);
      return;
    }

    sessionStorage.setItem("preloader-seen", "1");
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 1600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (skip) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-6 bg-background px-8 text-center"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: ease.smooth }}
        >
          <span className="kicker">Vol. XXVI · No. 06</span>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="font-masthead text-5xl leading-none sm:text-7xl"
          >
            The Daily Commit
          </motion.div>
          <div className="w-full max-w-xs">
            <p className="byline mb-3 text-sm">Printing today&apos;s edition…</p>
            <div className="h-px w-full overflow-hidden bg-border">
              <motion.div
                className="h-full origin-left bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: count / 100 }}
                transition={{ ease: "linear" }}
              />
            </div>
            <span className="mt-2 block font-[family-name:var(--font-headline)] text-2xl tabular-nums">
              {count}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
