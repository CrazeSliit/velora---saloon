"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronLeft } from "lucide-react";
import { bookableServices, getSlots, upcomingDays, formatDate, depositFor, DRAFT_KEY, CONFIRMED_KEY, type ConfirmedBooking } from "@/lib/booking";
import { serviceCategories, priceList } from "@/data/services";
import { stylists } from "@/data/stylists";
import { branches } from "@/data/branches";
import { bookingDetailsSchema, type BookingDetailsValues } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/form-controls";
import { SmartImage } from "@/components/ui/SmartImage";
import { RollingNumber } from "@/components/motion/RollingNumber";
import { DateGrid } from "./DateTimePicker";
import { ScissorsLoader } from "./BookingWidget";
import { bookingReference, cn, formatRs } from "@/lib/utils";
import { stepPanel, duration, easing } from "@/lib/motion";

const STEPS = ["Service", "Stylist & branch", "Date & time", "Details & confirm"] as const;

/** 11. Booking stepper: progress line fills, panels slide left/right, price summary numbers roll on change. */
export function BookingFlow() {
  const router = useRouter();
  const params = useSearchParams();
  const days = useMemo(() => upcomingDays(28), []);

  const allBookable = useMemo(() => {
    const ids = new Set(bookableServices.map((s) => s.id));
    const extra = params.get("service");
    const fromList = extra && !ids.has(extra) ? priceList.find((p) => p.id === extra) : undefined;
    return fromList ? [...bookableServices, fromList] : bookableServices;
  }, [params]);

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [serviceId, setServiceId] = useState<string>("");
  const [stylistSlug, setStylistSlug] = useState("any");
  const [branchId, setBranchId] = useState<string>(branches[0].id);
  const [date, setDate] = useState(days[1]);
  const [time, setTime] = useState("");

  // Restore from URL (deep links from the hero widget, stylist and price pages) or session draft
  useEffect(() => {
    let draft: Record<string, string> = {};
    try {
      draft = JSON.parse(window.sessionStorage.getItem(DRAFT_KEY) ?? "{}") as Record<string, string>;
    } catch {
      /* ignore */
    }
    const get = (k: string, dk = k) => params.get(k) ?? draft[dk] ?? "";
    const svc = get("service", "serviceId");
    const sty = get("stylist", "stylistSlug");
    const br = get("branch", "branchId");
    const d = get("date");
    const t = get("time");
    if (svc) setServiceId(svc);
    if (sty) setStylistSlug(sty);
    if (br && branches.some((b) => b.id === br)) setBranchId(br);
    else if (sty && sty !== "any") {
      const s = stylists.find((x) => x.slug === sty);
      if (s) setBranchId(s.branch);
    }
    if (d) setDate(d);
    if (t) setTime(t);
    const requested = Number(params.get("step"));
    if (requested >= 0 && requested < STEPS.length && params.get("step")) setStep(requested);
    else if (svc) setStep(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ serviceId, stylistSlug, branchId, date, time }));
    } catch {
      /* ignore */
    }
  }, [serviceId, stylistSlug, branchId, date, time]);

  const service = allBookable.find((s) => s.id === serviceId);
  const stylist = stylists.find((s) => s.slug === stylistSlug);
  const branch = branches.find((b) => b.id === branchId);
  const slots = useMemo(() => getSlots({ date, branchId, stylistSlug }), [date, branchId, stylistSlug]);
  const seniorFee = stylist && stylist.years >= 10 ? 1000 : 0;
  const total = (service?.price ?? 0) + (service ? seniorFee : 0);
  const deposit = depositFor(service);

  const canNext = [Boolean(service), Boolean(branch), Boolean(time && slots.find((s) => s.time === time)?.available), true][step];

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingDetailsValues>({
    resolver: zodResolver(bookingDetailsSchema),
    defaultValues: { name: "", phone: "", email: "", notes: "", firstVisit: false, agree: false },
  });

  const confirm = async (v: BookingDetailsValues) => {
    await new Promise((r) => setTimeout(r, 1000)); // mock API
    const booking: ConfirmedBooking = {
      serviceId,
      stylistSlug,
      branchId,
      date,
      time,
      ref: bookingReference(),
      name: v.name,
      phone: v.phone,
      email: v.email || undefined,
      notes: v.notes || undefined,
      total,
      deposit,
    };
    try {
      window.sessionStorage.setItem(CONFIRMED_KEY, JSON.stringify(booking));
      window.sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    router.push(`/book/confirmed?ref=${booking.ref}`);
  };

  const progress = step / (STEPS.length - 1);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        {/* Progress */}
        <nav aria-label="Booking progress" className="mb-10">
          <ol className="relative grid grid-cols-4">
            <span className="absolute left-[12.5%] right-[12.5%] top-5 h-px bg-line" aria-hidden="true" />
            <motion.span
              className="absolute left-[12.5%] top-5 h-[2px] origin-left bg-accent"
              style={{ width: "75%" }}
              initial={false}
              animate={{ scaleX: progress }}
              transition={{ duration: duration.md, ease: easing.standard }}
              aria-hidden="true"
            />
            {STEPS.map((label, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={label} className="relative flex flex-col items-center gap-2 text-center">
                  <button
                    type="button"
                    disabled={i > step}
                    onClick={() => go(i)}
                    aria-current={current ? "step" : undefined}
                    aria-label={`Step ${i + 1}: ${label}${done ? " (done)" : ""}`}
                    className={cn(
                      "relative z-10 flex size-10 items-center justify-center rounded-full border text-sm font-bold transition-colors duration-[var(--dur-400)]",
                      done ? "border-accent bg-accent text-accent-fg" : current ? "border-fg bg-fg text-bg" : "border-line bg-bg text-muted",
                    )}
                  >
                    {done ? <Check className="size-4" strokeWidth={2.4} aria-hidden="true" /> : i + 1}
                  </button>
                  <span className={cn("hidden text-[13px] font-semibold sm:block", current ? "text-fg" : "text-muted")}>{label}</span>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.section key={step} custom={dir} variants={stepPanel} initial="enter" animate="center" exit="exit" aria-labelledby={`step-title-${step}`}>
              <h2 id={`step-title-${step}`} className="mb-6 font-serif text-3xl md:text-4xl">
                {["Choose a service.", "Who and where.", "Pick a time.", "Almost done."][step]}
              </h2>

              {step === 0 ? (
                <div className="flex flex-col gap-10">
                  {serviceCategories.map((cat) => {
                    const list = allBookable.filter((s) => s.category === cat.id);
                    if (!list.length) return null;
                    return (
                      <fieldset key={cat.id}>
                        <legend className="eyebrow mb-4">{cat.title}</legend>
                        <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={cat.title}>
                          {list.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              role="radio"
                              aria-checked={serviceId === s.id}
                              onClick={() => setServiceId(s.id)}
                              className={cn(
                                "flex min-h-20 flex-col justify-center rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-[var(--dur-250)]",
                                serviceId === s.id ? "border-accent bg-surface shadow-[0_0_0_3px_var(--accent-glow)]" : "border-line bg-surface hover:border-fg",
                              )}
                            >
                              <span className="font-semibold">{s.name}</span>
                              <span className="mt-1 text-sm text-muted">
                                {s.durationMin} min · from {formatRs(s.price)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    );
                  })}
                </div>
              ) : null}

              {step === 1 ? (
                <div className="flex flex-col gap-10">
                  <fieldset>
                    <legend className="eyebrow mb-4">Branch</legend>
                    <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Branch">
                      {branches.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          role="radio"
                          aria-checked={branchId === b.id}
                          onClick={() => {
                            setBranchId(b.id);
                            setTime("");
                          }}
                          className={cn(
                            "rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-[var(--dur-250)]",
                            branchId === b.id ? "border-accent bg-surface shadow-[0_0_0_3px_var(--accent-glow)]" : "border-line bg-surface hover:border-fg",
                          )}
                        >
                          <span className="block font-semibold">{b.name}</span>
                          <span className="mt-1 block text-sm text-muted">{b.address}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="eyebrow mb-4">Stylist</legend>
                    <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Stylist">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={stylistSlug === "any"}
                        onClick={() => {
                          setStylistSlug("any");
                          setTime("");
                        }}
                        className={cn(
                          "flex min-h-20 items-center rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-[var(--dur-250)]",
                          stylistSlug === "any" ? "border-accent bg-surface shadow-[0_0_0_3px_var(--accent-glow)]" : "border-line bg-surface hover:border-fg",
                        )}
                      >
                        <span>
                          <span className="block font-semibold">Any available stylist</span>
                          <span className="text-sm text-muted">Most availability</span>
                        </span>
                      </button>
                      {stylists
                        .filter((s) => !service || s.categories.includes(service.category))
                        .map((s) => (
                          <button
                            key={s.slug}
                            type="button"
                            role="radio"
                            aria-checked={stylistSlug === s.slug}
                            onClick={() => {
                              setStylistSlug(s.slug);
                              setBranchId(s.branch);
                              setTime("");
                            }}
                            className={cn(
                              "flex min-h-20 items-center gap-4 rounded-2xl border p-3 text-left transition-[border-color,box-shadow] duration-[var(--dur-250)]",
                              stylistSlug === s.slug ? "border-accent bg-surface shadow-[0_0_0_3px_var(--accent-glow)]" : "border-line bg-surface hover:border-fg",
                            )}
                          >
                            <SmartImage image={s.image} fill sizes="56px" grade={false} wrapperClassName="relative size-14 shrink-0 rounded-xl" />
                            <span>
                              <span className="block font-semibold">{s.name}</span>
                              <span className="text-sm text-muted">
                                {s.role} · {branches.find((b) => b.id === s.branch)?.name}
                              </span>
                            </span>
                          </button>
                        ))}
                    </div>
                  </fieldset>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-4">Date</p>
                    <DateGrid
                      value={date}
                      days={28}
                      onChange={(d) => {
                        setDate(d);
                        setTime("");
                      }}
                    />
                  </div>
                  <div>
                    <p className="eyebrow mb-4">Time on {formatDate(date)}</p>
                    <AnimatePresence mode="wait">
                      <motion.div key={`${date}-${branchId}-${stylistSlug}`} className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Available times">
                        {slots.map((s, i) => (
                          <motion.button
                            key={s.time}
                            type="button"
                            role="radio"
                            aria-checked={time === s.time}
                            disabled={!s.available}
                            onClick={() => setTime(s.time)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: duration.md, ease: easing.standard, delay: i * 0.03 }}
                            className={cn(
                              "h-12 rounded-full border text-sm font-semibold transition-colors",
                              !s.available && "cursor-not-allowed border-line text-muted/50 line-through",
                              s.available && time !== s.time && "border-line hover:border-fg",
                              time === s.time && "border-ink bg-ink text-cream dark:border-accent dark:bg-accent dark:text-accent-fg",
                            )}
                          >
                            {s.time}
                            {!s.available ? <span className="sr-only"> (booked)</span> : null}
                          </motion.button>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                    {slots.every((s) => !s.available) ? <p className="mt-4 text-sm text-muted">No times left on this day. Try another date.</p> : null}
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <form id="booking-details" onSubmit={handleSubmit(confirm)} noValidate className="grid gap-5 md:grid-cols-2">
                  <Field label="Full name" htmlFor="bk-name" error={errors.name?.message}>
                    <Input id="bk-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="bk-name-error" {...register("name")} />
                  </Field>
                  <Field label="Mobile" htmlFor="bk-phone" error={errors.phone?.message} hint="We'll send a reminder by SMS">
                    <Input id="bk-phone" type="tel" autoComplete="tel" placeholder="+94 77 123 4567" aria-invalid={!!errors.phone} aria-describedby="bk-phone-error" {...register("phone")} />
                  </Field>
                  <Field label="Email (optional)" htmlFor="bk-email" error={errors.email?.message} className="md:col-span-2">
                    <Input id="bk-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="bk-email-error" {...register("email")} />
                  </Field>
                  <Field label="Notes for your stylist (optional)" htmlFor="bk-notes" error={errors.notes?.message} className="md:col-span-2">
                    <Textarea id="bk-notes" rows={3} placeholder="Hair length, allergies, inspiration…" {...register("notes")} />
                  </Field>
                  <label className="flex items-center gap-3 text-sm md:col-span-2">
                    <input type="checkbox" className="size-5 accent-[#C98B7A]" {...register("firstVisit")} />
                    This is my first visit (we'll add a free consultation)
                  </label>
                  <div className="md:col-span-2">
                    <label className="flex items-start gap-3 text-sm">
                      <input type="checkbox" className="mt-0.5 size-5 accent-[#C98B7A]" aria-invalid={!!errors.agree} aria-describedby="bk-agree-error" {...register("agree")} />
                      <span>
                        I agree to the booking policy: free changes up to 24 hours before
                        {deposit ? `, and a ${formatRs(deposit)} deposit for this service` : ""}.
                      </span>
                    </label>
                    {errors.agree ? (
                      <p id="bk-agree-error" role="alert" className="mt-1 text-[13px] font-semibold text-[#b4473a] dark:text-[#f0a093]">
                        {errors.agree.message}
                      </p>
                    ) : null}
                  </div>
                </form>
              ) : null}
            </motion.section>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          <Button variant="ghost" onClick={() => go(step - 1)} disabled={step === 0} className="gap-1.5">
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back
          </Button>
          {step < 3 ? (
            <Button onClick={() => go(step + 1)} disabled={!canNext} arrow>
              Continue
            </Button>
          ) : (
            <Button type="submit" form="booking-details" disabled={isSubmitting} arrow={!isSubmitting}>
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <ScissorsLoader /> Confirming…
                </span>
              ) : (
                "Confirm booking"
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-[28px] border border-line bg-surface p-6 lg:sticky lg:top-28" aria-label="Booking summary">
        <p className="eyebrow">Your booking</p>
        <dl className="mt-5 flex flex-col gap-4 text-sm">
          {[
            ["Service", service?.name ?? "—"],
            ["Stylist", stylist?.name ?? "Any available stylist"],
            ["Branch", branch?.name ?? "—"],
            ["When", time ? `${formatDate(date, { weekday: "long", day: "numeric", month: "long" })} · ${time}` : formatDate(date, { weekday: "long", day: "numeric", month: "long" })],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-semibold">{v}</dd>
            </div>
          ))}
          {seniorFee && service ? (
            <div className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-muted">Senior stylist</dt>
              <dd className="font-semibold">+ {formatRs(seniorFee)}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-6 flex items-end justify-between">
          <span className="text-sm text-muted">From</span>
          <span className="font-serif text-4xl">
            <RollingNumber value={total} />
          </span>
        </div>
        {deposit ? (
          <p className="mt-3 flex justify-between text-sm">
            <span className="text-muted">Deposit today</span>
            <span className="font-bold">
              <RollingNumber value={deposit} />
            </span>
          </p>
        ) : (
          <p className="mt-3 text-sm text-muted">Pay at the salon. Koko and Mintpay accepted.</p>
        )}
      </aside>
    </div>
  );
}
