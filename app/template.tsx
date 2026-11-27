"use client";

import { motion, useReducedMotion } from "motion/react";
import { pageTransition, reducedFade } from "@/lib/motion";

/** 14. Page transitions: fade + 12px up (250ms). Re-mounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={reduce ? reducedFade : pageTransition}
      initial={reduce ? "hidden" : "initial"}
      animate={reduce ? "show" : "enter"}
    >
      {children}
    </motion.div>
  );
}
