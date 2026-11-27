import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

/**
 * VELORA monogram: two scissor blades meeting as a "V", a lotus bud rising between them,
 * and a champagne-gold pivot. Pure SVG so it inherits currentColor.
 */
export function Monogram({ className, accent = "var(--accent)", title }: { className?: string; accent?: string; title?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d="M7 5C9.5 15 14 26 20 35C17.2 25.5 12.8 14.5 10.6 4.4Z" fill="currentColor" />
      <path d="M33 5C30.5 15 26 26 20 35C22.8 25.5 27.2 14.5 29.4 4.4Z" fill="currentColor" />
      <path d="M20 12.5C23.2 16.5 23.2 21.5 20 26C16.8 21.5 16.8 16.5 20 12.5Z" fill="none" stroke={accent} strokeWidth={1.5} />
      {accent === "transparent" ? null : <circle cx="20" cy="31" r="1.4" fill="#C9A66B" />}
    </svg>
  );
}

/** Full lockup: monogram + serif wordmark + small caps descriptor. */
export function Logo({
  className,
  variant = "full",
  tone = "auto",
}: {
  className?: string;
  variant?: "full" | "wordmark" | "monogram";
  tone?: "auto" | "light" | "dark";
}) {
  const color = tone === "light" ? "text-cream" : tone === "dark" ? "text-ink" : "text-fg";
  if (variant === "monogram") return <Monogram className={cn("size-9", color, className)} title={siteConfig.fullName} />;
  return (
    <span className={cn("inline-flex items-center gap-2.5", color, className)}>
      {variant === "full" ? <Monogram className="size-[1.9em]" /> : null}
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.3em] font-semibold tracking-[0.18em]">{siteConfig.name}</span>
        <span className="mt-1 text-[0.48em] font-bold tracking-[0.34em] opacity-70">HAIR &amp; BEAUTY</span>
      </span>
    </span>
  );
}
