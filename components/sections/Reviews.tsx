"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews } from "@/data/content";
import { transition } from "@/lib/motion";

/** Reviews carousel — keyboard: arrow buttons, ←/→ while focused. */
export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const r = reviews[i];
  const go = (d: number) => {
    setDir(d);
    setI((x) => (x + d + reviews.length) % reviews.length);
  };
  return (
    <div
      className="flex flex-col gap-8 lg:flex-row lg:items-end"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-[32px] border border-line bg-surface p-8 md:p-12">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.figure
            key={r.id}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={transition.standard}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
          >
            <div className="flex gap-1 text-gold" aria-label={`${r.rating} out of 5 stars`} role="img">
              {Array.from({ length: r.rating }, (_, k) => (
                <Star key={k} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] font-light leading-snug">“{r.text}”</blockquote>
            <figcaption className="mt-6 text-sm font-bold">
              {r.name} <span className="font-medium text-muted">· {r.meta}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="inline-flex size-12 items-center justify-center rounded-full border border-line hover:bg-surface-2">
          <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
        <span className="min-w-12 text-center text-sm font-bold tabular-nums" aria-live="polite">
          {i + 1} / {reviews.length}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className="inline-flex size-12 items-center justify-center rounded-full border border-line hover:bg-surface-2">
          <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
