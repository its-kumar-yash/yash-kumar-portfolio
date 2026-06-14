"use client";

import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";
import { ease, viewportOnce } from "@/lib/motion";

interface SectionHeaderProps {
  index: string; // "02"
  label: string; // "EXPERIENCE"
  title: string; // "Where I've worked"
  meta?: string; // right-aligned meta, e.g. "REF 06"
}

/**
 * Blueprint section header: a dashed rule carrying "FIG.0X — LABEL" on the
 * left and optional meta on the right, with a large display title beneath.
 */
export default function SectionHeader({
  index,
  label,
  title,
  meta,
}: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <div className="flex items-baseline justify-between pb-3">
        <span className="mono-label text-primary">
          FIG.{index} — {label}
        </span>
        {meta && <span className="mono-label">{meta}</span>}
      </div>
      <motion.div
        className="h-px w-full origin-left border-t border-dashed border-primary/60"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.8, ease: ease.smooth }}
      />
      <AnimatedText
        as="h2"
        text={title}
        by="word"
        className="display mt-6 text-4xl sm:text-5xl md:text-6xl"
      />
    </div>
  );
}
