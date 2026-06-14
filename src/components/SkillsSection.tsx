"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b-2 border-[var(--rule)] py-8">
      <SectionBanner kicker="Page 4 · The Toolbox" title="Trade Directory" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="border-2 border-[var(--rule)]"
      >
        {skillGroups.map((g, i) => (
          <div
            key={g.category}
            className={`grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-12 ${
              i < skillGroups.length - 1 ? "border-b border-[var(--rule)]" : ""
            }`}
          >
            <div className="sm:col-span-3">
              <span className="headline text-xl">{g.category}</span>
            </div>
            <div className="sm:col-span-9 sm:border-l sm:border-dotted sm:border-[var(--border)] sm:pl-4">
              <p className="text-[1.05rem] leading-relaxed">
                {g.skills.map((s, idx) => (
                  <React.Fragment key={s}>
                    <span className="font-bold">{s}</span>
                    {idx < g.skills.length - 1 && (
                      <span className="text-primary"> · </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
