"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useDragControls, type PanInfo } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { easing, duration, modal } from "@/lib/motion";

/* ------------------------------------------------------------------ */
/* Dialog (modal): scales 0.96 -> 1                                     */
/* ------------------------------------------------------------------ */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

export function DialogContent({
  open,
  children,
  className,
  label,
  hideClose,
}: {
  open: boolean;
  children: React.ReactNode;
  className?: string;
  label?: string;
  hideClose?: boolean;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              className="fixed inset-0 z-[80] bg-ink/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.sm }}
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content asChild forceMount aria-describedby={undefined}>
            <motion.div
              variants={modal}
              initial="hidden"
              animate="show"
              exit="hidden"
              className={cn(
                "fixed left-1/2 top-1/2 z-[81] max-h-[90dvh] overflow-y-auto w-[min(92vw,640px)] rounded-[28px] border border-line bg-surface p-6 text-fg shadow-[var(--shadow)] outline-none",
                className,
              )}
              style={{ x: "-50%", y: "-50%" }}
            >
              {label ? <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title> : null}
              {children}
              {hideClose ? null : (
                <DialogPrimitive.Close
                  className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg hover:bg-surface-2"
                  aria-label="Close"
                >
                  <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </DialogPrimitive.Close>
              )}
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      ) : null}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Sheet: slides from an edge; bottom sheets swipe down to close        */
/* ------------------------------------------------------------------ */
type Side = "right" | "left" | "bottom" | "full";

const offscreen: Record<Side, Record<string, string | number>> = {
  right: { x: "100%" },
  left: { x: "-100%" },
  bottom: { y: "100%" },
  full: { y: "-4%", opacity: 0 },
};

export function SheetContent({
  open,
  onOpenChange,
  side = "right",
  title,
  children,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: Side;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const controls = useDragControls();
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 600) onOpenChange(false);
  };
  const position: Record<Side, string> = {
    right: "inset-y-0 right-0 h-dvh w-[min(92vw,440px)] rounded-l-[28px]",
    left: "inset-y-0 left-0 h-dvh w-[min(92vw,440px)] rounded-r-[28px]",
    bottom: "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-[28px] pb-[max(16px,env(safe-area-inset-bottom))]",
    full: "inset-0 h-dvh w-full",
  };
  return (
    <AnimatePresence>
      {open ? (
        <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.sm }}
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content asChild forceMount aria-describedby={undefined}>
            <motion.div
              className={cn("fixed z-[81] flex flex-col overflow-hidden border border-line bg-bg text-fg shadow-[var(--shadow)] outline-none", position[side], className)}
              initial={offscreen[side]}
              animate={{ x: 0, y: 0, opacity: 1 }}
              exit={offscreen[side]}
              transition={{ duration: duration.md, ease: easing.standard }}
              drag={side === "bottom" ? "y" : false}
              dragControls={controls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={onDragEnd}
            >
              <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
              {side === "bottom" ? (
                <div
                  className="flex h-8 w-full shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
                  onPointerDown={(e) => controls.start(e)}
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-12 rounded-full bg-line" />
                </div>
              ) : null}
              {children}
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      ) : null}
    </AnimatePresence>
  );
}

export const Sheet = DialogPrimitive.Root;
export const SheetClose = DialogPrimitive.Close;
