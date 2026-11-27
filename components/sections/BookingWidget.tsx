"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { stylists } from "@/data/stylists";
import { branches } from "@/data/branches";
import { bookableServices, getSlots, formatDate, upcomingDays, periods, type Period, DRAFT_KEY } from "@/lib/booking";
import { PickerShell, DateGrid, PeriodList } from "./DateTimePicker";
import { cn, formatRs } from "@/lib/utils";
import { duration, easing } from "@/lib/motion";

function FieldShell({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 rounded-2xl px-4 py-3 transition-[flex-grow,background-color,box-shadow] duration-[var(--dur-400)] ease-[var(--ease-standard)]",
        "focus-within:flex-[1.35] focus-within:bg-surface-2 focus-within:shadow-[0_0_0_2px_var(--accent-glow),0_0_28px_var(--accent-glow)]",
        className,
      )}
    >
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
    </div>
  );
}

/** Scissors loader: two blades snipping. */
export function ScissorsLoader({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="18" r="3" />
      <g style={{ transformOrigin: "12px 12px", animation: "snip 0.35s ease-in-out infinite alternate" }}>
        <path d="M8.1 15.9 20 4" />
      </g>
      <g style={{ transformOrigin: "12px 12px", animation: "snip 0.35s ease-in-out infinite alternate-reverse" }}>
        <path d="M15.9 15.9 4 4" />
      </g>
    </svg>
  );
}

export function BookingWidget() {
  const router = useRouter();
  const days = useMemo(() => upcomingDays(21), []);
  const [serviceId, setServiceId] = useState(bookableServices[0]?.id ?? "");
  const [stylistSlug, setStylistSlug] = useState("any");
  const [branchId, setBranchId] = useState<string>(branches[0].id);
  const [date, setDate] = useState(days[1]);
  const [period, setPeriod] = useState<Period>("afternoon");
  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const service = bookableServices.find((s) => s.id === serviceId);
  const slots = useMemo(() => getSlots({ date, branchId, stylistSlug, period }), [date, branchId, stylistSlug, period]);
  const available = slots.filter((s) => s.available);

  const find = (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    window.setTimeout(() => setState("done"), 900);
  };

  const choose = (time: string) => {
    const draft = { serviceId, stylistSlug, branchId, date, time };
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* ignore */
    }
    const params = new URLSearchParams({ ...draft, step: "3" });
    router.push(`/book?${params.toString()}`);
  };

  const triggerClass = "flex w-full items-center justify-between text-left text-[15px] font-semibold text-fg outline-none";

  return (
    <div className="w-full">
      <form
        onSubmit={find}
        aria-label="Find an appointment"
        className="flex flex-col gap-1 rounded-[28px] border border-line bg-surface p-2 shadow-[var(--shadow)] md:flex-row md:items-stretch"
      >
        <FieldShell label="Service">
          <Select value={serviceId} onValueChange={(v) => { setServiceId(v); setState("idle"); }}>
            <SelectTrigger aria-label="Service">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {bookableServices.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FieldShell>
        <FieldShell label="Stylist">
          <Select value={stylistSlug} onValueChange={(v) => { setStylistSlug(v); setState("idle"); }}>
            <SelectTrigger aria-label="Stylist">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any stylist</SelectItem>
              {stylists.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FieldShell>
        <FieldShell label="Branch">
          <Select value={branchId} onValueChange={(v) => { setBranchId(v); setState("idle"); }}>
            <SelectTrigger aria-label="Branch">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {branches.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FieldShell>
        <FieldShell label="Date">
          <PickerShell
            open={dateOpen}
            onOpenChange={setDateOpen}
            title="Choose a date"
            trigger={
              <button type="button" className={triggerClass} aria-label={`Date: ${formatDate(date, { weekday: "long", day: "numeric", month: "long" })}`}>
                {formatDate(date)}
              </button>
            }
          >
            <DateGrid value={date} onChange={(d) => { setDate(d); setDateOpen(false); setState("idle"); }} />
          </PickerShell>
        </FieldShell>
        <FieldShell label="Time">
          <PickerShell
            open={timeOpen}
            onOpenChange={setTimeOpen}
            title="Preferred time"
            trigger={
              <button type="button" className={triggerClass} aria-label={`Time: ${periods.find((p) => p.id === period)?.label}`}>
                {periods.find((p) => p.id === period)?.label}
              </button>
            }
          >
            <PeriodList value={period} onChange={(p) => { setPeriod(p); setTimeOpen(false); setState("idle"); }} />
          </PickerShell>
        </FieldShell>
        <Button type="submit" size="lg" className="h-auto min-h-14 shrink-0 md:px-8" aria-live="polite" disabled={state === "loading"}>
          {state === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <ScissorsLoader />
              Finding…
            </span>
          ) : (
            "Find a slot"
          )}
        </Button>
      </form>

      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key={`${date}-${branchId}-${stylistSlug}-${period}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: duration.md, ease: easing.standard }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-2.5 pt-5" aria-live="polite">
              <p className="mr-2 text-sm text-muted">
                {available.length ? (
                  <>
                    {available.length} slots for <strong className="text-fg">{service?.name}</strong> on {formatDate(date)} ·{" "}
                    {branches.find((b) => b.id === branchId)?.name}
                    {service ? ` · from ${formatRs(service.price)}` : ""}
                  </>
                ) : (
                  "No free slots in that window. Try another time or branch."
                )}
              </p>
              {available.map((s, i) => (
                <motion.button
                  key={s.time}
                  type="button"
                  onClick={() => choose(s.time)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.md, ease: easing.standard, delay: i * 0.08 }}
                  className="h-11 rounded-full border border-line bg-surface px-5 text-sm font-semibold transition-colors hover:border-fg hover:bg-ink hover:text-cream dark:hover:bg-accent dark:hover:text-accent-fg"
                >
                  {s.time}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
