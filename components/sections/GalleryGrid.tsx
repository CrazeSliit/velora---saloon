"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { gallery, galleryCategories } from "@/data/gallery";
import { images } from "@/data/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { filterItem, transition } from "@/lib/motion";

/** Masonry gallery with category filter (fade out → stagger in) and a lightbox modal. */
export function GalleryGrid() {
  const [cat, setCat] = useState<(typeof galleryCategories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (cat === "All" ? gallery : gallery.filter((g) => g.category === cat)), [cat]);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
        {galleryCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "h-11 rounded-full border px-5 text-sm font-semibold transition-colors duration-[var(--dur-250)]",
              cat === c ? "border-fg bg-fg text-bg" : "border-line hover:border-fg",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul key={cat} className="columns-1 gap-4 sm:columns-2 lg:columns-3" initial="hidden" animate="show" exit="exit">
          {items.map((g, i) => (
            <motion.li key={g.id} custom={i} variants={filterItem} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-[24px] text-left"
                aria-label={`Open ${g.title} (${g.category})`}
              >
                <SmartImage
                  image={g.image}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  wrapperClassName={cn("relative", g.ratio === "portrait" ? "aspect-[3/4]" : g.ratio === "square" ? "aspect-square" : "aspect-[4/3]")}
                  className="transition-transform duration-[var(--dur-1200)] ease-[var(--ease-standard)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 pt-14 text-cream opacity-0 transition-opacity duration-[var(--dur-400)] group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-serif text-xl">{g.title}</span>
                  <Expand className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent open={open !== null} label={current ? `${current.title} – photo` : "Photo"} className="w-[min(94vw,980px)] p-3 md:p-4">
          {current ? (
            <div className="flex flex-col gap-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition.fast}>
                  <SmartImage image={current.image} fill sizes="94vw" wrapperClassName="relative aspect-[3/2] max-h-[72dvh] rounded-[20px]" priority />
                </motion.div>
              </AnimatePresence>
              <div className="flex items-center justify-between gap-4 px-2 pb-1">
                <div>
                  <p className="font-serif text-2xl">{current.title}</p>
                  <p className="text-sm text-muted">
                    {current.category} · {images[current.image].alt}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-surface-2">
                    <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-surface-2">
                    <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
