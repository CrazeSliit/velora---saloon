"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import {
  motionTokenList,
  durationMs,
  easing,
  easingCss,
  revealContainer,
  revealItem,
  headlineLine,
  pageTransition,
  filterItem,
  type MotionTokenDemo,
} from "@/lib/motion";
import { Button, TextRoll } from "@/components/ui/button";
import { LookCard } from "@/components/ui/LookCard";
import { Accordion } from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, Sheet, SheetContent } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/Skeleton";
import { CountUp } from "@/components/motion/CountUp";
import { RollingNumber } from "@/components/motion/RollingNumber";
import { ConfirmationScene } from "@/components/illustrations/ConfirmationScene";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { HangingCard } from "./HangingCard";
import { ScissorsLoader } from "./BookingWidget";
import { Monogram } from "@/components/illustrations/Logo";
import { cn } from "@/lib/utils";

function EasingCurve({ name, points }: { name: string; points: readonly [number, number, number, number] }) {
  const [x1, y1, x2, y2] = points;
  const W = 220;
  const H = 160;
  const pad = 20;
  const sx = (x: number) => pad + x * (W - pad * 2);
  const sy = (y: number) => H - pad - y * (H - pad * 2);
  const d = `M${sx(0)} ${sy(0)} C${sx(x1)} ${sy(y1)} ${sx(x2)} ${sy(y2)} ${sx(1)} ${sy(1)}`;
  const [k, setK] = useState(0);
  return (
    <figure className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${name} easing curve cubic-bezier(${points.join(", ")})`}>
        <rect x={pad} y={pad} width={W - pad * 2} height={H - pad * 2} fill="none" stroke="var(--line)" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(x1)} y2={sy(y1)} stroke="var(--gold)" strokeDasharray="3 3" />
        <line x1={sx(1)} y1={sy(1)} x2={sx(x2)} y2={sy(y2)} stroke="var(--gold)" strokeDasharray="3 3" />
        <circle cx={sx(x1)} cy={sy(y1)} r="4" fill="var(--gold)" />
        <circle cx={sx(x2)} cy={sy(y2)} r="4" fill="var(--gold)" />
        <motion.path key={k} d={d} fill="none" stroke="var(--accent)" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: points as unknown as [number, number, number, number] }} />
      </svg>
      <div className="relative h-10 rounded-full bg-surface-2">
        <motion.span
          key={k}
          className="absolute left-1 top-1 size-8 rounded-full bg-accent"
          initial={{ x: 0 }}
          animate={{ x: "calc(100% * 5)" }}
          transition={{ duration: 0.7, ease: points as unknown as [number, number, number, number] }}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-2 text-sm">
        <span>
          <strong className="capitalize">{name}</strong>
          <code className="ml-2 text-[12px] text-muted">{easingCss[name as keyof typeof easingCss]}</code>
        </span>
        <button type="button" onClick={() => setK((x) => x + 1)} className="inline-flex size-9 items-center justify-center rounded-full border border-line" aria-label={`Replay ${name} easing`}>
          <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}

function DurationChips() {
  const [k, setK] = useState(0);
  return (
    <div className="rounded-3xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-semibold">Durations</p>
        <button type="button" onClick={() => setK((x) => x + 1)} className="inline-flex size-9 items-center justify-center rounded-full border border-line" aria-label="Replay durations">
          <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <ul className="flex flex-col gap-3">
        {Object.entries(durationMs).map(([key, ms]) => (
          <li key={key} className="grid grid-cols-[80px_1fr] items-center gap-3">
            <span className="rounded-full bg-surface-2 px-3 py-1 text-center text-[12px] font-bold tabular-nums">{ms}ms</span>
            <span className="h-2 overflow-hidden rounded-full bg-surface-2">
              <motion.span key={k} className="block h-full rounded-full bg-gold" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: ms / 1000, ease: easing.standard }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Demo({ id }: { id: MotionTokenDemo }) {
  const [value, setValue] = useState(4500);
  const [chips, setChips] = useState<"a" | "b">("a");
  const [loading, setLoading] = useState<"idle" | "load" | "done">("idle");
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [range, setRange] = useState([40]);

  switch (id) {
    case "reveal":
      return (
        <motion.div className="flex gap-3" variants={revealContainer} initial="hidden" animate="show">
          {[0, 1, 2].map((i) => (
            <motion.span key={i} variants={revealItem} className="h-20 flex-1 rounded-2xl bg-blush" />
          ))}
        </motion.div>
      );
    case "headline":
      return (
        <motion.p className="font-serif text-4xl leading-none" initial="hidden" animate="show">
          {["Sit back.", "Walk out new."].map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span className={cn("block", i === 1 && "font-light italic text-accent-text")} variants={headlineLine} custom={i}>
                {l}
              </motion.span>
            </span>
          ))}
        </motion.p>
      );
    case "textRoll":
      return (
        <div className="flex flex-wrap gap-6 text-lg font-semibold">
          <a href="#text-roll" className="group">
            <TextRoll>Hover this nav link</TextRoll>
          </a>
          <Button size="sm">Book appointment</Button>
        </div>
      );
    case "button":
      return (
        <div className="flex flex-wrap gap-3">
          <Button arrow>Primary</Button>
          <Button variant="outline" arrow>
            Outline wipe
          </Button>
          <Button variant="dark">Press me</Button>
        </div>
      );
    case "card":
      return <LookCard name="Honey balayage" price={18000} image="balayage" className="h-64" sizes="400px" />;
    case "booking":
      return (
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 rounded-2xl border border-line px-4 py-3 transition-[box-shadow,background-color] duration-[var(--dur-400)] focus-within:bg-surface-2 focus-within:shadow-[0_0_0_2px_var(--accent-glow),0_0_28px_var(--accent-glow)]">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Focus me</span>
            <input className="bg-transparent text-[15px] font-semibold outline-none" defaultValue="Balayage" aria-label="Demo field" />
          </label>
          <Button
            onClick={() => {
              setLoading("load");
              window.setTimeout(() => setLoading("done"), 900);
            }}
          >
            {loading === "load" ? (
              <span className="inline-flex items-center gap-2">
                <ScissorsLoader /> Finding…
              </span>
            ) : (
              "Find a slot"
            )}
          </Button>
          <div className="flex flex-wrap gap-2">
            {loading === "done"
              ? ["10:00", "11:30", "14:30", "16:00"].map((t, i) => (
                  <motion.span key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.4, ease: easing.standard }} className="rounded-full border border-line px-4 py-2 text-sm font-semibold">
                    {t}
                  </motion.span>
                ))
              : null}
          </div>
        </div>
      );
    case "filter":
      return (
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            {(["a", "b"] as const).map((c) => (
              <button key={c} type="button" aria-pressed={chips === c} onClick={() => setChips(c)} className={cn("h-10 rounded-full border px-4 text-sm font-semibold", chips === c ? "border-fg bg-fg text-bg" : "border-line")}>
                {c === "a" ? "Hair" : "Nails"}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.ul key={chips} className="flex gap-2" initial="hidden" animate="show" exit="exit">
              {(chips === "a" ? ["Cut", "Colour", "Keratin"] : ["Gel", "BIAB", "Pedicure"]).map((x, i) => (
                <motion.li key={x} custom={i} variants={filterItem} className="rounded-xl bg-surface-2 px-4 py-3 text-sm font-semibold">
                  {x}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
          <Slider label="Demo price" min={0} max={100} value={range} onValueChange={setRange} />
        </div>
      );
    case "hanging":
      return (
        <div className="flex justify-center">
          <HangingCard
            label="Demo card"
            strapHeight={60}
            width={200}
            height={130}
            front={<span className="flex h-full items-center justify-center bg-ink font-serif text-xl text-cream">Front</span>}
            back={<span className="flex h-full items-center justify-center bg-accent font-serif text-xl text-accent-fg">Back</span>}
          />
        </div>
      );
    case "marquee":
      return (
        <div className="flex flex-col gap-4">
          <div className="group mask-fade-x overflow-hidden">
            <div className="flex w-max animate-marquee gap-6 font-serif text-2xl group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...Array(2)].flatMap((_, k) =>
                ["Balayage", "Keratin", "Gel nails", "Facials"].map((x) => (
                  <span key={`${k}-${x}`} className="flex items-center gap-6">
                    {x} <Monogram className="size-3 text-accent-text" accent="transparent" />
                  </span>
                )),
              )}
            </div>
          </div>
          <p className="font-serif text-5xl font-light">
            <CountUp value={18000} />
          </p>
        </div>
      );
    case "accordion":
      return (
        <Accordion
          items={[
            { id: "a", q: "Do you do a patch test?", a: "Yes, 48 hours before any new colour." },
            { id: "b", q: "Can I bring my child?", a: "Kids cuts are on weekends at all branches." },
          ]}
        />
      );
    case "stepper":
      return (
        <div className="flex flex-col gap-4">
          <p className="font-serif text-4xl">
            <RollingNumber value={value} />
          </p>
          <div className="flex flex-wrap gap-2">
            {[4500, 18000, 22000, 65000].map((v) => (
              <Button key={v} size="sm" variant={value === v ? "dark" : "outline"} onClick={() => setValue(v)}>
                {v.toLocaleString("en-US")}
              </Button>
            ))}
          </div>
        </div>
      );
    case "confirmation":
      return <ConfirmationScene className="h-auto w-full text-fg" />;
    case "theme":
      return (
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <span className="text-sm text-muted">Colours crossfade over 400ms.</span>
        </div>
      );
    case "page":
      return (
        <div className="flex flex-col gap-3">
          <div className="h-[2px] overflow-hidden rounded bg-line">
            <motion.div className="h-full origin-left bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, ease: easing.standard }} />
          </div>
          <motion.div variants={pageTransition} initial="initial" animate="enter" className="rounded-2xl bg-surface-2 p-5 font-serif text-2xl">
            New page content
          </motion.div>
        </div>
      );
    case "overlay":
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setDialog(true)}>
              Open modal
            </Button>
            <Button size="sm" variant="outline" onClick={() => setSheet(true)}>
              Open bottom sheet
            </Button>
          </div>
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Dialog open={dialog} onOpenChange={setDialog}>
            <DialogContent open={dialog} label="Demo modal">
              <p className="pr-12 font-serif text-3xl">Modals scale from 0.96.</p>
              <p className="mt-3 text-muted">Press Escape or the close button.</p>
            </DialogContent>
          </Dialog>
          <Sheet open={sheet} onOpenChange={setSheet}>
            <SheetContent open={sheet} onOpenChange={setSheet} side="bottom" title="Demo sheet">
              <div className="px-6 pb-8">
                <p className="font-serif text-3xl">Swipe me down.</p>
                <p className="mt-2 text-muted">Drag the handle to close, or press Escape.</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      );
    case "reduced":
      return (
        <div className="flex flex-col gap-2 text-sm text-muted">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="rounded-2xl bg-surface-2 p-4 text-fg">
            150ms fade only
          </motion.span>
          <span>Turn on “Reduce motion” in your OS settings to see every demo fall back.</span>
        </div>
      );
  }
}

export function MotionLab() {
  const [keys, setKeys] = useState<Record<string, number>>({});
  return (
    <div className="flex flex-col gap-16">
      <div className="grid gap-5 md:grid-cols-3">
        <EasingCurve name="standard" points={easing.standard} />
        <EasingCurve name="emphasis" points={easing.emphasis} />
        <DurationChips />
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {motionTokenList.map((t) => (
          <li key={t.id} id={t.id === "textRoll" ? "text-roll" : undefined} className="flex flex-col gap-5 rounded-[28px] border border-line bg-surface p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow !text-[11px]">Token {String(t.n).padStart(2, "0")}</p>
                <h2 className="mt-2 font-serif text-2xl">{t.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t.spec}</p>
                <p className="mt-3 flex flex-wrap gap-1.5">
                  {t.durations.map((d) => (
                    <span key={d} className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-bold tabular-nums">
                      {durationMs[d]}ms
                    </span>
                  ))}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setKeys((k) => ({ ...k, [t.id]: (k[t.id] ?? 0) + 1 }))}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold hover:bg-surface-2"
                aria-label={`Replay ${t.title}`}
              >
                <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden="true" />
                Replay
              </button>
            </div>
            <div className="min-h-32 rounded-2xl border border-dashed border-line p-5">
              <Demo key={keys[t.id] ?? 0} id={t.id} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
