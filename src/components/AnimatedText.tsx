"use client";

import { motion } from "framer-motion";
import { charReveal, staggerContainer, viewportOnce } from "@/lib/motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** split by character (default) or word */
  by?: "char" | "word";
  /** animate on mount instead of on scroll-into-view */
  animateOnMount?: boolean;
  stagger?: number;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Split-text reveal: each char/word animates in with a stagger.
 * Falls back gracefully — the full text is always present in the DOM.
 */
export default function AnimatedText({
  text,
  className,
  by = "char",
  animateOnMount = false,
  stagger = 0.03,
  delay = 0,
  as = "span",
}: AnimatedTextProps) {
  const tokens = by === "char" ? Array.from(text) : text.split(" ");
  const MotionTag = motion[as] as typeof motion.span;

  const animateProps = animateOnMount
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport: viewportOnce };

  return (
    <MotionTag
      className={className}
      style={{ perspective: 600 }}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      {...animateProps}
      aria-label={text}
    >
      {tokens.map((tok, i) => (
        <span
          key={i}
          className="inline-block whitespace-pre"
          style={{ transformStyle: "preserve-3d" }}
          aria-hidden
        >
          <motion.span className="inline-block" variants={charReveal}>
            {tok}
            {by === "word" && i < tokens.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
