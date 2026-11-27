"use client";

import { motion } from "motion/react";
import { transition } from "@/lib/motion";
import { siteConfig } from "@/site.config";

/** 11. Price summary numbers roll digit-by-digit when the value changes. */
export function RollingNumber({ value, prefix = `${siteConfig.currency} ` }: { value: number; prefix?: string }) {
  const chars = value.toLocaleString("en-US").split("");
  return (
    <span className="inline-flex items-start leading-[1.15] tabular-nums" aria-live="polite">
      <span className="sr-only">
        {prefix}
        {value.toLocaleString("en-US")}
      </span>
      <span aria-hidden="true" className="inline-flex items-start">
        <span className="inline-block h-[1.15em] whitespace-pre">{prefix}</span>
        {chars.map((c, i) =>
          /\d/.test(c) ? (
            <span key={`${chars.length}-${i}`} className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden text-center leading-[1.15]">
              <motion.span className="flex flex-col" animate={{ y: `-${Number(c) * 10}%` }} transition={transition.standard}>
                {Array.from({ length: 10 }, (_, d) => (
                  <span key={d} className="block h-[1.15em]">
                    {d}
                  </span>
                ))}
              </motion.span>
            </span>
          ) : (
            <span key={`${chars.length}-${i}`} className="inline-block h-[1.15em]">
              {c}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
