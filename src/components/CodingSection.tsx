"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { codingProfiles } from "@/data/coding";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

function CountUp({ to, start }: { to: number; start: boolean }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 55, damping: 18 });
  const rounded = useTransform(spring, (v) => Math.round(v).toLocaleString());
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (start) mv.set(to);
  }, [start, to, mv]);
  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => unsub();
  }, [rounded]);
  return <span>{display}</span>;
}

const META: Record<string, { unit: string; chg: string }> = {
  LeetCode: { unit: "solved", chg: "▲ 1933 peak" },
  CodeChef: { unit: "★ rating", chg: "▲ 1668 best" },
  Codeforces: { unit: "rating", chg: "Pupil" },
  GeeksforGeeks: { unit: "solved", chg: "▲ top 5 uni" },
};

export default function CodingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="coding" className="border-b-2 border-[var(--rule)] py-8">
      <SectionBanner kicker="Page 5 · Market Watch" title="The Standings" />

      <motion.div
        ref={ref}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="border-2 border-[var(--rule)]"
      >
        {/* table head */}
        <div className="grid grid-cols-12 gap-2 border-b-2 border-[var(--rule)] bg-secondary px-4 py-2">
          <span className="kicker col-span-4">Exchange</span>
          <span className="kicker col-span-3 text-right">Last</span>
          <span className="kicker col-span-2 hidden text-right sm:block">Unit</span>
          <span className="kicker col-span-5 text-right sm:col-span-3">Session</span>
        </div>

        {codingProfiles.map((c, i) => {
          const m = META[c.platform] ?? { unit: "", chg: "" };
          return (
            <a
              key={c.platform}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`grid grid-cols-12 items-baseline gap-2 px-4 py-3 transition-colors hover:bg-secondary ${
                i < codingProfiles.length - 1 ? "border-b border-dotted border-[var(--border)]" : ""
              }`}
            >
              <span className="col-span-4">
                <span className="headline text-lg">{c.platform}</span>
                <span className="byline ml-1 hidden text-xs sm:inline">
                  @{c.handle}
                </span>
              </span>
              <span className="col-span-3 text-right">
                <span className="headline text-2xl">
                  <CountUp to={c.stat} start={inView} />
                </span>
              </span>
              <span className="byline col-span-2 hidden text-right text-sm sm:block">
                {m.unit}
              </span>
              <span className="col-span-5 text-right font-bold text-primary sm:col-span-3">
                {m.chg}
              </span>
            </a>
          );
        })}
      </motion.div>
      <p className="byline mt-2 text-center text-xs">
        Figures self-reported · click a row for the live board.
      </p>
    </section>
  );
}
