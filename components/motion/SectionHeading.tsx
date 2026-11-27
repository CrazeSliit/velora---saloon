"use client";

import { motion, useReducedMotion } from "motion/react";
import { headlineLine, reducedFade, revealItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Overline + huge two-line headline (a full stop on each line; second line lighter, Rose Clay)
 * + short paragraph. 2. Each line slides up from a mask; the second line starts 120ms later.
 */
export function SectionHeading({
  overline,
  lines,
  intro,
  as = "h2",
  className,
  align = "left",
  tone = "default",
  size = "default",
}: {
  overline: string;
  lines: [string, string];
  intro?: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  size?: "default" | "hero";
}) {
  const reduce = useReducedMotion();
  const H = motion[as];
  return (
    <motion.div
      className={cn("flex flex-col gap-6", align === "center" && "items-center text-center", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className={cn("eyebrow", tone === "inverse" && "text-[#E7A898]")} variants={reduce ? reducedFade : revealItem}>
        {overline}
      </motion.p>
      <H
        className={cn(
          "display text-balance",
          size === "hero" && "text-[clamp(3.4rem,8.6vw,7.8rem)]",
          tone === "inverse" ? "text-cream" : "text-fg",
        )}
      >
        {lines.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className={cn(
                "block",
                i === 1 && "font-light italic",
                i === 1 && (tone === "inverse" ? "text-[#E7A898]" : "text-accent-text"),
              )}
              variants={reduce ? reducedFade : headlineLine}
              custom={i}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </H>
      {intro ? (
        <motion.div
          className={cn("max-w-[34rem] text-[17px] leading-relaxed md:text-lg", tone === "inverse" ? "text-cream/80" : "text-muted")}
          variants={reduce ? reducedFade : revealItem}
        >
          {intro}
        </motion.div>
      ) : null}
    </motion.div>
  );
}
