"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { priceList, serviceCategories, type ServiceCategoryId } from "@/data/services";
import { branches } from "@/data/branches";
import { Slider } from "@/components/ui/slider";
import { cn, formatRs } from "@/lib/utils";
import { filterItem } from "@/lib/motion";

const MAX = 90000;

/** 7. Filterable price list: results fade out and stagger back in; slider handle bounces on release. */
export function PriceExplorer() {
  const [category, setCategory] = useState<ServiceCategoryId | "all">("all");
  const [branch, setBranch] = useState<string>("all");
  const [max, setMax] = useState(MAX);

  const results = useMemo(
    () =>
      priceList.filter(
        (p) => (category === "all" || p.category === category) && (branch === "all" || p.branches.includes(branch as (typeof p.branches)[number])) && p.price <= max,
      ),
    [category, branch, max],
  );
  const filterKey = `${category}-${branch}-${Math.round(max / 5000)}`;

  const chip = (active: boolean) =>
    cn(
      "h-11 rounded-full border px-5 text-sm font-semibold transition-colors duration-[var(--dur-250)]",
      active ? "border-fg bg-fg text-bg" : "border-line hover:border-fg",
    );

  return (
    <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
      <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
        <fieldset>
          <legend className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-muted">Category</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(category === "all")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
              All
            </button>
            {serviceCategories.map((c) => (
              <button key={c.id} type="button" className={chip(category === c.id)} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.title}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-muted">Branch</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(branch === "all")} aria-pressed={branch === "all"} onClick={() => setBranch("all")}>
              All branches
            </button>
            {branches.map((b) => (
              <button key={b.id} type="button" className={chip(branch === b.id)} aria-pressed={branch === b.id} onClick={() => setBranch(b.id)}>
                {b.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-muted" id="price-max-label">
              Starting under
            </span>
            <span className="font-bold tabular-nums">{max >= MAX ? "Any price" : formatRs(max)}</span>
          </div>
          <Slider label="Maximum starting price" aria-labelledby="price-max-label" min={1000} max={MAX} step={500} value={[max]} onValueChange={(v) => setMax(v[0] ?? MAX)} />
        </div>
      </div>

      <div>
        <p className="mb-4 text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "service" : "services"}
        </p>
        <AnimatePresence mode="wait">
          <motion.ul key={filterKey} className="border-b border-line" initial="hidden" animate="show" exit="exit">
            {results.length === 0 ? (
              <motion.li variants={filterItem} className="border-t border-line py-10 text-muted">
                Nothing matches yet. Try another branch or raise the price.
              </motion.li>
            ) : (
              results.map((p, i) => {
                const cat = serviceCategories.find((c) => c.id === p.category);
                return (
                  <motion.li
                    key={p.id}
                    custom={i}
                    variants={filterItem}
                    className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-5 md:grid-cols-[1.4fr_1fr_0.6fr_auto]"
                  >
                    <span className="font-serif text-xl">{p.name}</span>
                    <span className="order-3 col-span-2 text-sm text-muted md:order-none md:col-span-1">
                      {cat?.title}
                      {p.note ? ` · ${p.note}` : ""}
                    </span>
                    <span className="order-4 col-span-2 text-sm text-muted md:order-none md:col-span-1">{p.durationMin} min</span>
                    <span className="text-right font-bold tabular-nums">
                      {formatRs(p.price)}
                      {p.priceTo ? <span className="font-medium text-muted"> – {formatRs(p.priceTo)}</span> : null}
                    </span>
                    <Link
                      href={`/book?service=${p.id}`}
                      className="order-5 col-span-2 w-fit text-sm font-bold text-accent-text opacity-100 transition-opacity md:col-span-4 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
                    >
                      Book {p.name.toLowerCase()} →
                    </Link>
                  </motion.li>
                );
              })
            )}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
