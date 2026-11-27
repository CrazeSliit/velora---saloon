"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { transition } from "@/lib/motion";

/** 13. Theme toggle: sun/moon morph, colour crossfade 400ms. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  const toggle = () => {
    const html = document.documentElement;
    html.classList.add("theme-transition");
    setTheme(dark ? "light" : "dark");
    window.setTimeout(() => html.classList.remove("theme-transition"), 450);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-surface-2",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
        <defs>
          <mask id="vl-moon-mask">
            <rect width="24" height="24" fill="white" />
            <motion.circle initial={false} animate={{ cx: dark ? 16 : 30, cy: dark ? 8 : 0 }} transition={transition.standard} r="7" fill="black" />
          </mask>
        </defs>
        <motion.circle
          cx="12"
          cy="12"
          initial={false}
          animate={{ r: dark ? 8 : 4.5 }}
          transition={transition.standard}
          mask="url(#vl-moon-mask)"
          fill={dark ? "currentColor" : "none"}
        />
        <motion.g
          initial={false}
          animate={{ rotate: dark ? 45 : 0, scale: dark ? 0 : 1, opacity: dark ? 0 : 1 }}
          transition={transition.standard}
          style={{ originX: "12px", originY: "12px" }}
        >
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </motion.g>
      </svg>
    </button>
  );
}
