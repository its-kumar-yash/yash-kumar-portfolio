"use client";

import React from "react";
import { motion } from "framer-motion";
import { education, achievements } from "@/data/education";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function EducationSection() {
  return (
    <section id="education" className="border-b-2 border-[var(--rule)] py-8">
      <SectionBanner kicker="Page 6 · The Record" title="Schooling & Citations" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* education */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:border-r lg:border-[var(--rule)] lg:pr-8"
        >
          <h3 className="kicker mb-3 text-primary">Academic Record</h3>
          {education.map((e) => (
            <div
              key={e.degree}
              className="mb-4 border-b border-dotted border-[var(--border)] pb-4 last:border-0"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="headline text-xl">{e.degree}</h4>
                <span className="kicker shrink-0">{e.duration}</span>
              </div>
              <p className="byline">{e.institution}</p>
              <p className="mt-1 text-[0.98rem] leading-relaxed">{e.description}</p>
            </div>
          ))}
        </motion.article>

        {/* honors */}
        <motion.article
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h3 className="kicker mb-3 text-primary">Awards & Citations</h3>
          {achievements.map((a) => (
            <div
              key={a.title}
              className="mb-4 border-b border-dotted border-[var(--border)] pb-4 last:border-0"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="headline text-xl">{a.title}</h4>
                {a.date && <span className="kicker shrink-0">{a.date}</span>}
              </div>
              <p className="byline">{a.issuer}</p>
              <p className="mt-1 text-[0.98rem] leading-relaxed">{a.description}</p>
            </div>
          ))}
        </motion.article>
      </div>
    </section>
  );
}
