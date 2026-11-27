"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { serviceCategories } from "@/data/services";
import { SmartImage } from "@/components/ui/SmartImage";
import { iconMap } from "@/components/illustrations/Icons";
import { cn, formatRs } from "@/lib/utils";
import { duration, easing } from "@/lib/motion";
import { useMediaQuery } from "@/lib/hooks";

/**
 * Numbered services list. Hover (desktop) or tap expands one row at a time and slides in
 * three matching thumbnails with prices.
 */
export function ServicesList() {
  const [open, setOpen] = useState<string | null>(serviceCategories[0].id);
  const hoverable = useMediaQuery("(hover: hover) and (min-width: 1024px)", true);

  return (
    <ol className="border-b border-line">
      {serviceCategories.map((cat) => {
        const isOpen = open === cat.id;
        const Icon = iconMap[cat.icon];
        const panelId = `svc-panel-${cat.id}`;
        return (
          <li key={cat.id} className="border-t border-line" onMouseEnter={hoverable ? () => setOpen(cat.id) : undefined}>
            <h3>
              <button
                type="button"
                className="group grid w-full grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3 py-8 text-left md:grid-cols-[110px_1.1fr_1.3fr_auto] md:gap-x-10"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen && !hoverable ? null : cat.id)}
              >
                <span className={cn("font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-none transition-colors duration-[var(--dur-400)]", isOpen ? "text-accent-text" : "text-gold")}>
                  {cat.number}
                </span>
                <span className="font-serif text-[clamp(1.6rem,2.8vw,2.5rem)] leading-tight">
                  <span className="text-roll">
                    <span>{cat.title}</span>
                    <span aria-hidden="true">{cat.title}</span>
                  </span>
                </span>
                <span className="col-span-2 leading-relaxed text-muted md:col-span-1">{cat.line}</span>
                <span className="col-span-2 hidden items-center gap-2 text-sm font-bold text-accent-text md:col-span-1 md:flex">
                  <Icon className="size-5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: duration.md, ease: easing.standard }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 md:grid-cols-[110px_1fr_2fr] md:gap-x-10">
                    <span className="hidden md:block" />
                    <div className="flex flex-col gap-6">
                      <ul className="flex flex-col gap-3 text-muted">
                        {cat.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-3">
                            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${cat.id}`} className="group inline-flex w-fit items-center gap-2 font-bold text-accent-text">
                        <span className="text-roll">
                          <span>Explore {cat.title.toLowerCase()}</span>
                          <span aria-hidden="true">Explore {cat.title.toLowerCase()}</span>
                        </span>
                        <span aria-hidden="true" className="transition-transform duration-[var(--dur-250)] group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {cat.thumbs.map((t, i) => (
                        <motion.div
                          key={t.name}
                          initial={{ opacity: 0, x: 32 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: duration.md, ease: easing.standard, delay: 0.1 + i * 0.08 }}
                          className="flex flex-col gap-2"
                        >
                          <SmartImage image={t.image} fill sizes="(min-width: 768px) 18vw, 30vw" wrapperClassName="relative aspect-[4/5] rounded-2xl" />
                          <span className="text-sm font-bold leading-tight">{t.name}</span>
                          <span className="text-[13px] text-muted">from {formatRs(t.price)}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}

