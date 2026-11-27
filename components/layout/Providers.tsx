"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false} storageKey="velora-theme">
      {/* reducedMotion="user": Motion drops transform animations for users who ask for less motion */}
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        {children}
        <Toaster />
      </MotionConfig>
    </ThemeProvider>
  );
}
