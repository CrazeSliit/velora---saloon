"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { steps } from "@/data/content";
import { cn } from "@/lib/utils";

const PATH = "M60 100 C 180 10, 320 10, 440 100 S 680 190, 800 100 S 1020 10, 1140 100";
const STOPS = [0, 0.335, 0.665, 1];

/**
 * "Clear steps. Easy beauty." Pinned on desktop: a curved dashed line connects the steps and a
 * small scissors icon snips along it as you scroll; each step turns Rose Clay when reached.
 * Mobile and reduced motion: no pin; steps light up as they enter view.
 */
export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const scissorsRef = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(0); // number of steps reached (desktop scrub)
  const [pinMode, setPinMode] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const path = pathRef.current;
    const progress = progressRef.current;
    const scissors = scissorsRef.current;
    if (!path || !progress || !scissors) return;
    const len = path.getTotalLength();
    progress.style.strokeDasharray = `${len}`;

    const place = (p: number) => {
      const pt = path.getPointAtLength(len * p);
      const pt2 = path.getPointAtLength(Math.min(len, len * p + 1));
      const angle = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
      scissors.style.left = `${(pt.x / 1200) * 100}%`;
      scissors.style.top = `${(pt.y / 200) * 100}%`;
      scissors.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      progress.style.strokeDashoffset = `${len * (1 - p)}`;
      setReached(STOPS.filter((s) => p >= s - 0.01).length);
    };

    if (reduce || !desktop) {
      place(1);
      return;
    }
    setPinMode(true);
    place(0);

    let kill: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=160%",
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => place(self.progress),
      });
      kill = () => st.kill();
    })();
    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);

  return (
    <section ref={sectionRef} className="section flex min-h-dvh flex-col justify-center lg:py-24" aria-label="How it works">
      <div className="container-site w-full">
        <SectionHeading overline="How it works" lines={["Clear steps.", "Easy beauty."]} />
        <div className="relative mt-16 lg:mt-24">
          <div className="relative hidden h-[200px] lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <path ref={pathRef} d={PATH} fill="none" stroke="var(--gold)" strokeWidth={1.5} strokeDasharray="6 9" vectorEffect="non-scaling-stroke" />
              <path ref={progressRef} d={PATH} fill="none" stroke="var(--accent)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            </svg>
            {STOPS.map((s, i) => (
              <span
                key={s}
                className={cn(
                  "absolute flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-serif text-xl transition-colors duration-[var(--dur-400)]",
                  reached > i ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-fg",
                )}
                style={{ left: `${(([60, 440, 800, 1140][i]) / 1200) * 100}%`, top: "50%" }}
              >
                {steps[i].n}
              </span>
            ))}
            <div ref={scissorsRef} className="absolute z-10 text-accent-text" style={{ left: "5%", top: "50%" }}>
              <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
                <circle cx="5" cy="7" r="3" />
                <circle cx="5" cy="17" r="3" />
                <g style={{ transformOrigin: "12px 12px", animation: pinMode ? "snip 0.3s ease-in-out infinite alternate" : undefined }}>
                  <path d="M7.5 8.5 21 14" />
                </g>
                <g style={{ transformOrigin: "12px 12px", animation: pinMode ? "snip 0.3s ease-in-out infinite alternate-reverse" : undefined }}>
                  <path d="M7.5 15.5 21 10" />
                </g>
              </svg>
            </div>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.li
                key={step.n}
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              >
                <motion.span
                  className="flex size-14 items-center justify-center rounded-full border font-serif text-lg lg:hidden"
                  initial={{ backgroundColor: "var(--surface)", borderColor: "var(--line)", color: "var(--fg)" }}
                  whileInView={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "var(--accent-fg)" }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  aria-hidden="true"
                >
                  {step.n}
                </motion.span>
                <h3 className={cn("font-serif text-[30px] leading-tight transition-colors duration-[var(--dur-400)]", reached > i && "lg:text-accent-text")}>
                  <span className="sr-only">Step {step.n}: </span>
                  {step.title}
                </h3>
                <p className="max-w-[17rem] leading-relaxed text-muted">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
