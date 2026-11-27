"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, Heart, Sparkles } from "lucide-react";
import { demoMember } from "@/data/account";
import { glowTiers, featuredLooks } from "@/data/content";
import { CONFIRMED_KEY, formatDate, type ConfirmedBooking } from "@/lib/booking";
import { priceList } from "@/data/services";
import { stylists } from "@/data/stylists";
import { branches } from "@/data/branches";
import { useSavedLooks } from "@/lib/hooks";
import { LookCard } from "@/components/ui/LookCard";
import { ButtonLink } from "@/components/ui/button";
import { cn, formatRs } from "@/lib/utils";
import { duration, easing } from "@/lib/motion";
import { siteConfig } from "@/site.config";

type Row = { id: string; service: string; stylist: string; branch: string; date: string; time: string; price: number };

export function AccountDashboard() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [latest, setLatest] = useState<Row | null>(null);
  const { saved } = useSavedLooks();

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(CONFIRMED_KEY);
      if (!raw) return;
      const b = JSON.parse(raw) as ConfirmedBooking;
      setLatest({
        id: b.ref,
        service: priceList.find((p) => p.id === b.serviceId)?.name ?? "Appointment",
        stylist: stylists.find((s) => s.slug === b.stylistSlug)?.name ?? "Any stylist",
        branch: branches.find((x) => x.id === b.branchId)?.name ?? "",
        date: b.date,
        time: b.time,
        price: b.total,
      });
    } catch {
      /* ignore */
    }
  }, []);

  const tier = glowTiers.find((t) => t.id === demoMember.tier) ?? glowTiers[0];
  const pct = Math.min(1, demoMember.points / demoMember.nextTierAt);
  const upcoming: Row[] = [...(latest ? [latest] : []), ...demoMember.upcoming];
  const rows: Row[] = tab === "upcoming" ? upcoming : demoMember.past;
  const savedLooks = featuredLooks.filter((l) => saved.includes(l.name));

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-14">
        <section aria-labelledby="appts">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="appts" className="font-serif text-3xl">
              Appointments
            </h2>
            <div role="tablist" aria-label="Appointments" className="flex rounded-full border border-line p-1">
              {(["upcoming", "past"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  type="button"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn("relative h-10 rounded-full px-5 text-sm font-semibold capitalize", tab === t ? "text-bg" : "text-fg")}
                >
                  {tab === t ? <motion.span layoutId="acct-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ duration: duration.md, ease: easing.standard }} /> : null}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-6 border-b border-line" role="tabpanel">
            {rows.map((r, i) => (
              <motion.li
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.md, ease: easing.standard, delay: i * 0.06 }}
                className="grid grid-cols-[48px_1fr_auto] items-center gap-4 border-t border-line py-5"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-surface-2 text-accent-text">
                  <CalendarDays className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{r.service}</span>
                  <span className="text-sm text-muted">
                    {formatDate(r.date, { weekday: "short", day: "numeric", month: "short" })} · {r.time} · {r.stylist} · {r.branch}
                  </span>
                </span>
                <span className="text-right">
                  <span className="block font-bold tabular-nums">{formatRs(r.price)}</span>
                  {tab === "upcoming" ? (
                    <Link href="/book" className="text-[13px] font-semibold text-accent-text">
                      Reschedule
                    </Link>
                  ) : (
                    <Link href="/book" className="text-[13px] font-semibold text-accent-text">
                      Book again
                    </Link>
                  )}
                </span>
              </motion.li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="saved">
          <h2 id="saved" className="font-serif text-3xl">
            Saved looks
          </h2>
          {savedLooks.length ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {savedLooks.map((l) => (
                <LookCard key={l.name} name={l.name} price={l.price} image={l.image} className="h-72" sizes="(min-width: 640px) 30vw, 100vw" />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-dashed border-line p-8">
              <Heart className="size-6 text-accent-text" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-muted">Tap the heart on any look to save it here for your next consultation.</p>
              <ButtonLink href="/gallery" variant="outline" size="sm">
                Browse looks
              </ButtonLink>
            </div>
          )}
        </section>
      </div>

      <aside className="flex h-fit flex-col gap-5 rounded-[28px] bg-ink p-7 text-cream lg:sticky lg:top-28" aria-label={`${siteConfig.club.name} status`}>
        <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-gold">
          <Sparkles className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {siteConfig.club.name.toUpperCase()}
        </p>
        <p className="font-serif text-4xl">
          {tier.name} <span className="font-light italic text-[#E7A898]">member</span>
        </p>
        <div>
          <div className="flex items-end justify-between">
            <span className="font-serif text-3xl tabular-nums">{demoMember.points.toLocaleString("en-US")}</span>
            <span className="text-sm text-cream/75">{(demoMember.nextTierAt - demoMember.points).toLocaleString("en-US")} to Pearl</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream/15" role="progressbar" aria-valuemin={0} aria-valuemax={demoMember.nextTierAt} aria-valuenow={demoMember.points} aria-label="Points towards Pearl tier">
            <motion.div className="h-full rounded-full bg-gold" initial={{ width: 0 }} animate={{ width: `${pct * 100}%` }} transition={{ duration: duration.xl, ease: easing.standard, delay: 0.2 }} />
          </div>
        </div>
        <ul className="flex flex-col gap-2 text-sm text-cream/85">
          {tier.perks.map((p) => (
            <li key={p}>· {p}</li>
          ))}
        </ul>
        <p className="text-[13px] text-cream/70">Member since {formatDate(demoMember.memberSince, { month: "long", year: "numeric" })}</p>
      </aside>
    </div>
  );
}
