"use client";

import React from "react";
import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { BulletItem } from "@/data/types";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

function renderHighlightedText(item: BulletItem) {
  if (!item.highlights || item.highlights.length === 0) return item.text;
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  const sorted = [...item.highlights].sort(
    (a, b) => item.text.indexOf(a.text) - item.text.indexOf(b.text)
  );
  sorted.forEach((h, i) => {
    const idx = item.text.indexOf(h.text, lastIndex);
    if (idx > lastIndex)
      result.push(
        <React.Fragment key={`t-${i}`}>
          {item.text.substring(lastIndex, idx)}
        </React.Fragment>
      );
    result.push(
      <span key={`h-${i}`} className="font-bold">
        {h.text}
      </span>
    );
    lastIndex = idx + h.text.length;
  });
  if (lastIndex < item.text.length)
    result.push(
      <React.Fragment key="t-end">{item.text.substring(lastIndex)}</React.Fragment>
    );
  return result;
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b-2 border-[var(--rule)] py-8">
      <SectionBanner kicker="Page 2 · The Career Ledger" title="A Record of Service" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {experiences.map((exp, index) => (
          <motion.article
            key={index}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:border-r lg:border-[var(--rule)] lg:pr-8 lg:last:border-r-0"
          >
            <div className="kicker text-primary">
              {index === 0 ? "Current Posting" : "Previous Posting"}
            </div>
            <h3 className="headline mt-1 text-3xl sm:text-4xl">{exp.company}</h3>
            <p className="byline mt-1">
              {exp.title} · {exp.startDate}–{exp.endDate} · {exp.location}
            </p>

            <div className="my-3 border-t border-[var(--rule)]" />

            <ul className="space-y-2 text-[1.02rem] leading-relaxed">
              {exp.achievements.map((a, i) => (
                <li key={i} className="flex">
                  <span className="mr-2 font-bold text-primary">§</span>
                  <span>{renderHighlightedText(a)}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-dotted border-[var(--border)] pt-2 text-sm">
              <span className="kicker">Filed under: </span>
              <span className="byline">{exp.technologies.join(", ")}</span>
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
