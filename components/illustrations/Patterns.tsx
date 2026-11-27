import { cn } from "@/lib/utils";

/**
 * Sri Lankan "liyawela" (vine scroll) line pattern with lotus buds —
 * used as section dividers and the wall motif in the isometric scene.
 */
export function LiyawelaDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-gold", className)} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-50" />
      <svg viewBox="0 0 156 24" className="h-6 w-[156px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round">
        <path d="M0 12C8 2 18 2 26 12s18 10 26 0 18-10 26 0 18 10 26 0 18-10 26 0 18 10 26 0" />
        <path d="M78 12c-3-4-3-8 0-10 3 2 3 6 0 10Z" fill="currentColor" />
        <path d="M78 12c-5 0-8-2-10-6 4 0 8 2 10 6ZM78 12c5 0 8-2 10-6-4 0-8 2-10 6Z" />
        <circle cx="13" cy="16" r="1.2" fill="currentColor" />
        <circle cx="143" cy="16" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-50" />
    </div>
  );
}

/** Full-bleed faint liyawela band, e.g. behind section headings. */
export function LiyawelaBand({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none h-7 w-full bg-[url('/brand/liyawela.svg')] bg-[length:104px_28px] bg-repeat-x opacity-60", className)}
    />
  );
}
