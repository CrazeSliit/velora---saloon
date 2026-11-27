"use client";

import Link from "next/link";
import { motion, useAnimationControls } from "motion/react";
import { Heart } from "lucide-react";
import { SmartImage } from "./SmartImage";
import type { ImageKey } from "@/data/images";
import { useSavedLooks } from "@/lib/hooks";
import { cn, formatRs } from "@/lib/utils";
import { easing } from "@/lib/motion";

/**
 * 5. Look cards: photo slow zoom 1.04, card lifts 4px, Ink gradient slides up with
 * name + price, "Book this" bar, wishlist heart pop.
 */
export function LookCard({
  name,
  price,
  image,
  className,
  sizes,
  href = "/book",
  tag,
}: {
  name: string;
  price: number;
  image: ImageKey;
  className?: string;
  sizes?: string;
  href?: string;
  tag?: string;
}) {
  const { isSaved, toggle } = useSavedLooks();
  const saved = isSaved(name);
  const heart = useAnimationControls();
  const onSave = () => {
    toggle(name);
    heart.start({ scale: [1, 1.45, 0.9, 1], transition: { duration: 0.45, ease: easing.emphasis } });
  };

  return (
    <article
      className={cn(
        "group relative isolate overflow-hidden rounded-[28px] bg-surface-2 transition-transform duration-[var(--dur-400)] ease-[var(--ease-standard)] hover:-translate-y-1 focus-within:-translate-y-1",
        className,
      )}
    >
      <SmartImage
        image={image}
        fill
        sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"}
        wrapperClassName="absolute inset-0"
        className="transition-transform duration-[var(--dur-1200)] ease-[var(--ease-standard)] group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
      />
      <button
        type="button"
        onClick={onSave}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${name} from saved looks` : `Save ${name}`}
        className="absolute right-4 top-4 z-20 inline-flex size-11 items-center justify-center rounded-full bg-cream/90 text-ink backdrop-blur transition-colors hover:bg-cream"
      >
        <motion.span animate={heart} className="inline-flex">
          <Heart className={cn("size-5", saved && "fill-[#C98B7A] text-[#C98B7A]")} strokeWidth={1.6} aria-hidden="true" />
        </motion.span>
      </button>
      {tag ? (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-cream/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">{tag}</span>
      ) : null}
      <Link
        href={href}
        className="absolute inset-0 z-10 flex flex-col justify-end rounded-[28px] focus-visible:outline-offset-[-4px]"
        aria-label={`${name}, from ${formatRs(price)}. Book this look`}
      >
        <span className="translate-y-[45%] bg-gradient-to-t from-ink/90 via-ink/55 to-transparent p-6 pt-16 text-cream opacity-0 transition-[transform,opacity] duration-[var(--dur-400)] ease-[var(--ease-standard)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          <span className="block font-serif text-[26px] leading-tight">{name}</span>
          <span className="mt-1 block text-sm font-semibold text-cream/85">from {formatRs(price)}</span>
          <span className="mt-4 flex items-center justify-between border-t border-cream/25 pt-3 text-sm font-bold">
            Book this
            <span aria-hidden="true" className="transition-transform duration-[var(--dur-250)] group-hover:translate-x-1">
              →
            </span>
          </span>
        </span>
      </Link>
    </article>
  );
}
