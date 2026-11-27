"use client";

import { motion, useReducedMotion } from "motion/react";
import { revealContainer, revealItem, reducedFade } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Tag = "div" | "section" | "ul" | "ol" | "li" | "article" | "header" | "p" | "span";

/** 1. Scroll reveal: fade + 24px rise, 80ms stagger between RevealItem children, once. */
export function Reveal({
  children,
  className,
  as = "div",
  amount = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      variants={reduce ? undefined : revealContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: Tag }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp className={cn(className)} variants={reduce ? reducedFade : revealItem}>
      {children}
    </Comp>
  );
}
