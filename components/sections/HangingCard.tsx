"use client";

import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, type PanInfo } from "motion/react";
import { cn } from "@/lib/utils";
import { loop } from "@/lib/motion";

/**
 * 8. Hanging card on a lanyard: pendulum sway ±3° (4s loop), drag to swing with spring settle,
 * optional 3D flip rotateY 180° (600ms) on tap / Enter / Space.
 */
export function HangingCard({
  front,
  back,
  label,
  strapHeight = 150,
  width = 320,
  height = 470,
  swayDelay = 0,
  className,
}: {
  front: React.ReactNode;
  back?: React.ReactNode;
  label: string;
  strapHeight?: number;
  width?: number;
  height?: number;
  swayDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const swing = useMotionValue(0);
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const panned = useRef(false);

  const onPan = (_: PointerEvent, info: PanInfo) => {
    panned.current = true;
    swing.set(Math.max(-24, Math.min(24, info.offset.x / 7)));
  };
  const onPanEnd = () => {
    setDragging(false);
    animate(swing, 0, { type: "spring", stiffness: 120, damping: 6, mass: 0.8 });
    window.setTimeout(() => (panned.current = false), 50);
  };

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div
        className={cn("origin-top", !reduce && !dragging && "animate-sway")}
        style={{ animationDuration: `${loop.sway}s`, animationDelay: `${swayDelay}s` }}
      >
        <motion.div
          className="flex origin-top cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing"
          style={{ rotate: swing }}
          onPanStart={() => setDragging(true)}
          onPan={onPan}
          onPanEnd={onPanEnd}
        >
          <div className="strap w-7 rounded-b-[4px]" style={{ height: strapHeight }} aria-hidden="true" />
          <div className="-mt-0.5 h-5 w-8 rounded-md border-[3px] border-gold" aria-hidden="true" />
          {back ? (
            <button
              type="button"
              onClick={() => {
                if (!panned.current) setFlipped((f) => !f);
              }}
              aria-pressed={flipped}
              aria-label={flipped ? `${label}: showing the back. Turn to the front` : `${label}: turn the card over`}
              className="-mt-1 rounded-[24px] text-left [perspective:1400px] focus-visible:outline-offset-4"
              style={{ width, height }}
            >
              <motion.span
                className="relative block h-full w-full [transform-style:preserve-3d]"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: loop.flip, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="absolute inset-0 overflow-hidden rounded-[24px] [backface-visibility:hidden]" aria-hidden={flipped}>
                  {front}
                </span>
                <span
                  className="absolute inset-0 overflow-hidden rounded-[24px] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                  aria-hidden={!flipped}
                >
                  {back}
                </span>
              </motion.span>
            </button>
          ) : (
            <div className="-mt-1 overflow-hidden rounded-[24px]" style={{ width, height }} aria-label={label} role="group">
              {front}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
