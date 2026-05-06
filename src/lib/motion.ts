/* Shared motion primitives — DESIGN_SPEC.md §5.
   Every transition uses easeOutExpo. Never `linear`, never default `ease`. */

import type { Transition, Variants } from "motion/react";

/** spec §5: cubic-bezier(0.16, 1, 0.3, 1) */
export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

export const DUR = {
  hover: 0.2,
  reveal: 0.6,
  page: 0.4,
} as const;

/** Section reveal: opacity 0 → 1, translateY 8px → 0, 600ms, stagger 60ms. */
export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DUR.reveal,
      ease: easeOutExpo,
      staggerChildren: 0.06,
    },
  },
};

export const childVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.reveal, ease: easeOutExpo },
  },
};

/** Hero name char reveal: 30ms stagger per char, slide up from below. */
export const heroCharVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

export const heroCharContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};
