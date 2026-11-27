"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { transition } from "@/lib/motion";

const KEY = "velora-cookie-choice";

/** Bottom-left cookie card. We only store theme + booking choices locally. */
export function CookieCard() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    const t = window.setTimeout(() => setShow(true), 1400);
    return () => window.clearTimeout(t);
  }, []);

  const choose = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(KEY, value);
      if (value === "declined") window.localStorage.removeItem("velora-booking-draft");
    } catch {
      /* storage unavailable: nothing to remember */
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show ? (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={transition.standard}
          className="fixed bottom-4 left-4 z-[60] flex w-[min(calc(100vw-2rem),340px)] flex-col gap-4 rounded-3xl border border-line bg-surface p-5 shadow-[var(--shadow)]"
        >
          <p className="text-[15px] leading-relaxed">We only remember your theme and booking choices.</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-11 flex-1" onClick={() => choose("declined")}>
              No thanks
            </Button>
            <Button size="sm" className="h-11 flex-1" onClick={() => choose("accepted")}>
              Sounds good
            </Button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
