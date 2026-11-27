"use client";

export function BackToTop() {
  const onClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis && !reduce) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="group ml-2 inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold hover:bg-surface-2"
    >
      Back to top
      <span aria-hidden="true" className="transition-transform duration-[var(--dur-250)] group-hover:-translate-y-1">
        ↑
      </span>
    </button>
  );
}
