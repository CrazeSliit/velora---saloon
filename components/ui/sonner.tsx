"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "!rounded-2xl !border !border-line !bg-surface !text-fg !font-sans !shadow-[var(--shadow)]",
          description: "!text-muted",
          actionButton: "!bg-accent !text-accent-fg !rounded-full",
        },
      }}
    />
  );
}
