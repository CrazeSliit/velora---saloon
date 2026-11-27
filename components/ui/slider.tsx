"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { motion, useAnimationControls } from "motion/react";
import { cn } from "@/lib/utils";
import { easing } from "@/lib/motion";

/** Price slider; the handle bounces (emphasis ease) when released. */
export function Slider({
  className,
  label,
  ...props
}: React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & { label: string }) {
  const controls = useAnimationControls();
  const bounce = () => controls.start({ scale: [1, 1.28, 1], transition: { duration: 0.4, ease: easing.emphasis } });
  return (
    <SliderPrimitive.Root
      className={cn("relative flex h-11 w-full touch-none select-none items-center", className)}
      onValueCommit={() => bounce()}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-line">
        <SliderPrimitive.Range className="absolute h-full bg-accent" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb aria-label={label} className="block rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
        <motion.span
          animate={controls}
          className="block size-6 rounded-full border-2 border-accent bg-surface shadow-[0_6px_18px_-6px_var(--accent-glow)]"
        />
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  );
}
