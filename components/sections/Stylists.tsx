"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { QrCode } from "@/components/ui/QrCode";
import { Monogram } from "@/components/illustrations/Logo";
import { HangingCard } from "./HangingCard";
import { stylists, type Stylist } from "@/data/stylists";
import { branchById } from "@/data/branches";
import { glowTiers } from "@/data/content";
import { siteConfig } from "@/site.config";
import { transition } from "@/lib/motion";

export function StylistFront({ s }: { s: Stylist }) {
  return (
    <span className="flex h-full flex-col border border-line bg-surface shadow-[var(--shadow)]">
      <span className="mx-auto mt-3 block h-3 w-14 rounded-full bg-surface-2" aria-hidden="true" />
      <SmartImage image={s.image} fill sizes="320px" wrapperClassName="relative mx-5 mt-4 block h-[210px] rounded-2xl" />
      <span className="flex items-baseline justify-between gap-3 px-5 pt-4">
        <span className="font-serif text-2xl leading-tight">{s.name}</span>
        <span className="shrink-0 text-[11px] font-bold tracking-[0.14em] text-accent-text">{s.id}</span>
      </span>
      <span className="px-5 pt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{s.role}</span>
      <span className="px-5 pt-3 text-sm leading-relaxed text-muted">{s.specialities.join(" · ")}</span>
      <span className="mt-auto flex items-center gap-4 px-5 pb-5 text-[13px] font-bold">
        <span>{s.years} yrs</span>
        <span className="inline-flex items-center gap-1 text-gold">
          <Star className="size-3.5 fill-current" aria-hidden="true" />
          <span className="text-fg">{s.rating.toFixed(1)}</span>
        </span>
        <span className="text-muted">{branchById(s.branch)?.name}</span>
      </span>
    </span>
  );
}

export function StylistBack({ s }: { s: Stylist }) {
  return (
    <span className="flex h-full flex-col gap-4 bg-ink p-6 text-cream">
      <span className="flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-[0.2em] text-gold">
          {s.id} · {branchById(s.branch)?.name.toUpperCase()}
        </span>
        <Monogram className="size-6 text-cream" />
      </span>
      <span className="font-serif text-[22px] font-light italic leading-snug">“{s.quote}”</span>
      <span className="mt-2 text-[11px] font-bold tracking-[0.18em] text-gold">SIGNATURE LOOKS</span>
      <span className="text-sm leading-relaxed text-cream/85">{s.signatureLooks.join(" · ")}</span>
      <span className="mt-auto flex items-center gap-4">
        <QrCode value={`${siteConfig.url}/stylists/${s.slug}`} size={88} className="rounded-lg" />
        <span className="text-sm leading-relaxed">
          Scan to book with me
          <br />
          <span className="text-gold">
            {siteConfig.bookingHandle}/{s.firstName.toLowerCase()}
          </span>
        </span>
      </span>
    </span>
  );
}

function MembershipCard() {
  const tier = glowTiers[1];
  return (
    <span className="relative flex h-full flex-col overflow-hidden bg-ink p-6 text-cream shadow-[var(--shadow)]">
      <span aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full border border-gold/40" />
      <span aria-hidden="true" className="absolute right-3 top-3 size-28 rounded-full border border-gold/30" />
      <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-gold">
        <Monogram className="size-5 text-cream" />
        {siteConfig.club.name.toUpperCase()}
      </span>
      <span className="mt-3 font-serif text-[34px] leading-none">
        {tier.name} <span className="font-light italic text-[#E7A898]">member</span>
      </span>
      <span className="mt-4 flex gap-1.5">
        {glowTiers.map((t) => (
          <span
            key={t.id}
            className={t.id === tier.id ? "rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-ink" : "rounded-full bg-cream/10 px-3 py-1 text-[11px] font-bold"}
          >
            {t.name}
          </span>
        ))}
      </span>
      <span className="mt-auto flex items-end justify-between gap-4">
        <span>
          <span className="block text-[11px] tracking-[0.14em] text-cream/70">POINTS</span>
          <span className="font-serif text-[28px]">2,480</span>
        </span>
        <span className="text-right text-[12px] leading-relaxed text-cream/85">
          {tier.perks.map((p) => (
            <span key={p} className="block">
              {p}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

export function StylistsSection() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const s = stylists[index];
  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + stylists.length) % stylists.length);
  };

  return (
    <section className="section overflow-hidden bg-surface-2" aria-label="Meet our stylists">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            overline="Meet our stylists"
            lines={["The hands", "behind the look."]}
            intro="Every stylist is certified, trained in-house and specialised. Turn a card over to see their signature looks."
          />
          <Link href="/stylists" className="group inline-flex w-fit items-center gap-2 font-bold text-accent-text">
            All stylists <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-16 lg:flex-row lg:items-start lg:gap-28">
          <div className="flex flex-col items-center gap-6">
            <div className="relative h-[640px] w-[320px] max-w-full" aria-live="polite">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  key={s.slug}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={transition.standard}
                  className="absolute inset-x-0 top-0"
                >
                  <HangingCard label={`${s.name}'s ID card`} front={<StylistFront s={s} />} back={<StylistBack s={s} />} />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="text-sm text-muted">Tap the card to turn it over.</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous stylist"
                className="inline-flex size-12 items-center justify-center rounded-full border border-line hover:bg-surface"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <span className="min-w-14 text-center text-sm font-bold tabular-nums">
                {index + 1} / {stylists.length}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next stylist"
                className="inline-flex size-12 items-center justify-center rounded-full border border-line hover:bg-surface"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <HangingCard label={`${siteConfig.club.name} membership card`} strapHeight={200} width={340} height={220} swayDelay={-1.7} front={<MembershipCard />} />
            <div className="max-w-[340px] text-center">
              <h3 className="font-serif text-2xl">{siteConfig.club.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Earn a point for every Rs. 100. Move from Rose to Gold to Pearl for colour discounts, priority booking and a free hair spa every quarter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
