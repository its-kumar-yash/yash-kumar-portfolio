import type { Variants, Transition } from "framer-motion";

/** Shared easing curves */
export const ease = {
  smooth: [0.22, 1, 0.36, 1] as const, // expo-ish out
  soft: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** Spring presets */
export const spring: Record<string, Transition> = {
  snappy: { type: "spring", stiffness: 400, damping: 30 },
  soft: { type: "spring", stiffness: 120, damping: 18 },
  gentle: { type: "spring", stiffness: 80, damping: 20 },
};

/** Standard in-view fade-up */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: ease.smooth },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: ease.smooth } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: ease.smooth },
  },
};

/** Stagger container — children animate in sequence */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Per-character / per-word reveal child */
export const charReveal: Variants = {
  hidden: { opacity: 0, y: "0.6em", rotateX: -45 },
  visible: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: { duration: 0.7, ease: ease.smooth },
  },
};

/** Default viewport config for whileInView */
export const viewportOnce = { once: true, amount: 0.25 } as const;
