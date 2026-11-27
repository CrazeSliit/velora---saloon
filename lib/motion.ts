/**
 * VELORA motion tokens. Import these everywhere instead of hand-typing values.
 * The same values exist as CSS variables in app/globals.css (see `motionCssVariables`).
 */
import type { Transition, Variants } from "motion/react";

export const easing = {
  standard: [0.22, 1, 0.36, 1] as [number, number, number, number],
  emphasis: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
} as const;

export const easingCss = {
  standard: "cubic-bezier(0.22, 1, 0.36, 1)",
  emphasis: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

/** Durations in milliseconds */
export const durationMs = { xs: 150, sm: 250, md: 400, lg: 700, xl: 1200 } as const;
/** Durations in seconds (for Motion / GSAP) */
export const duration = {
  xs: durationMs.xs / 1000,
  sm: durationMs.sm / 1000,
  md: durationMs.md / 1000,
  lg: durationMs.lg / 1000,
  xl: durationMs.xl / 1000,
} as const;

export const distance = { rise: 24, page: 12, lift: 4, nudge: 4 } as const;
export const stagger = { base: 0.08, headlineLine: 0.12 } as const;
export const scale = { press: 0.97, zoom: 1.04, modalFrom: 0.96 } as const;
export const loop = { marquee: 40, sway: 4, swayDeg: 3, flip: 0.6 } as const;

export const motionCssVariables = {
  "--ease-standard": easingCss.standard,
  "--ease-emphasis": easingCss.emphasis,
  "--dur-150": `${durationMs.xs}ms`,
  "--dur-250": `${durationMs.sm}ms`,
  "--dur-400": `${durationMs.md}ms`,
  "--dur-700": `${durationMs.lg}ms`,
  "--dur-1200": `${durationMs.xl}ms`,
} as const;

export const transition = {
  standard: { duration: duration.md, ease: easing.standard } satisfies Transition,
  fast: { duration: duration.sm, ease: easing.standard } satisfies Transition,
  slow: { duration: duration.lg, ease: easing.standard } satisfies Transition,
  emphasis: { duration: duration.md, ease: easing.emphasis } satisfies Transition,
  spring: { type: "spring", stiffness: 260, damping: 18 } satisfies Transition,
};

/** 1. Scroll reveal: fade + 24px rise, 80ms stagger, once. */
export const revealContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: stagger.base } },
};
export const revealItem: Variants = {
  hidden: { opacity: 0, y: distance.rise },
  show: { opacity: 1, y: 0, transition: transition.slow },
};

/** 2. Headline line reveal: each line slides up from a mask; second line +120ms. */
export const headlineLine: Variants = {
  hidden: { y: "105%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: duration.lg, ease: easing.standard, delay: i * stagger.headlineLine },
  }),
};

/** 14. Page transition: fade + 12px up, 250ms. */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: distance.page },
  enter: { opacity: 1, y: 0, transition: { duration: duration.sm, ease: easing.standard } },
};

/** 15. Modals scale 0.96 -> 1 */
export const modal: Variants = {
  hidden: { opacity: 0, scale: scale.modalFrom },
  show: { opacity: 1, scale: 1, transition: transition.fast },
};

/** 7. Filter results: fade out then stagger back in */
export const filterItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.md, ease: easing.standard, delay: Math.min(i, 10) * 0.05 },
  }),
  exit: { opacity: 0, y: -8, transition: { duration: duration.xs } },
};

/** 11. Booking stepper panel slide (direction-aware) */
export const stepPanel: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: transition.standard },
  exit: (dir: number) => ({ x: dir > 0 ? -48 : 48, opacity: 0, transition: { duration: duration.sm, ease: easing.standard } }),
};

/** Reduced motion: no scrub, sway, marquee or smooth scroll; simple 150ms fades only. */
export const reducedFade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.xs } },
};

export type MotionTokenDemo =
  | "reveal"
  | "headline"
  | "textRoll"
  | "button"
  | "card"
  | "booking"
  | "filter"
  | "hanging"
  | "marquee"
  | "accordion"
  | "stepper"
  | "confirmation"
  | "theme"
  | "page"
  | "overlay"
  | "reduced";

export const motionTokenList: { id: MotionTokenDemo; n: number; title: string; spec: string; durations: (keyof typeof durationMs)[] }[] = [
  { id: "reveal", n: 1, title: "Scroll reveal", spec: "Fade + 24px rise, 80ms stagger, runs once.", durations: ["lg"] },
  { id: "headline", n: 2, title: "Headline line reveal", spec: "Each line slides up from a mask; line two starts 120ms later.", durations: ["lg"] },
  { id: "textRoll", n: 3, title: "Text roll", spec: "Duplicate label slides up and swaps on hover.", durations: ["sm"] },
  { id: "button", n: 4, title: "Buttons", spec: "Fill wipe on outline buttons, arrow nudges 4px, press scale 0.97.", durations: ["sm", "md"] },
  { id: "card", n: 5, title: "Service & look cards", spec: "Photo zoom 1.04, lift 4px, icons fade in one by one, 'Book this' bar slides up, heart pop.", durations: ["md", "xl"] },
  { id: "booking", n: 6, title: "Booking widget", spec: "Focused field expands with a Rose Clay glow; scissors loader, then slots stagger in.", durations: ["sm", "md"] },
  { id: "filter", n: 7, title: "Filters", spec: "Results fade out and stagger back in; slider handle bounces on release.", durations: ["xs", "md"] },
  { id: "hanging", n: 8, title: "Hanging ID cards", spec: "Pendulum sway ±3° (4s loop); flip rotateY 180° (600ms); drag with spring settle.", durations: ["lg"] },
  { id: "marquee", n: 9, title: "Marquee & counters", spec: "40s linear loop, pauses on hover. Counters count up over 1.2s in view.", durations: ["xl"] },
  { id: "accordion", n: 10, title: "Accordions", spec: "Height animates over 400ms; + rotates to ×.", durations: ["md"] },
  { id: "stepper", n: 11, title: "Booking stepper", spec: "Progress line fills, panels slide left/right, price digits roll.", durations: ["md"] },
  { id: "confirmation", n: 12, title: "Confirmation", spec: "Client walks out with new hair; check mark draws in Rose Clay.", durations: ["lg", "xl"] },
  { id: "theme", n: 13, title: "Theme toggle", spec: "Sun/moon morph; colours crossfade over 400ms.", durations: ["md"] },
  { id: "page", n: 14, title: "Page transitions", spec: "Fade + 12px up (250ms) with a thin Rose Clay top progress bar.", durations: ["sm"] },
  { id: "overlay", n: 15, title: "Drawers, modals, sheets", spec: "Slide from edge; modals scale 0.96→1; sheets swipe down to close. Mist skeleton shimmer.", durations: ["sm", "md"] },
  { id: "reduced", n: 16, title: "Reduced motion", spec: "No scrub, sway, marquee or smooth scroll; simple 150ms fades only.", durations: ["xs"] },
];

/** Turns a CSS cubic-bezier into an easing function (used for GSAP so it matches the tokens exactly). */
export function cubicBezier(p1x: number, p1y: number, p2x: number, p2y: number) {
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const dx = sampleX(t) - x;
      if (Math.abs(dx) < 1e-5) break;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= dx / d;
    }
    return sampleY(Math.min(1, Math.max(0, t)));
  };
}
