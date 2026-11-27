"use client";

import { useEffect, useRef } from "react";
import { IsoSalonScene, ISO_WAYPOINTS } from "./IsoSalonScene";
import { cubicBezier, easing } from "@/lib/motion";

/**
 * Signature isometric scene with GSAP.
 * - Load: floor and walls rise in (24px + fade, 80ms stagger); sign and mirror bulbs blink on.
 * - Desktop: ScrollTrigger-scrubbed, reversible visit (door, walk, chair swivel, dryer, hair colour, board).
 * - Mobile: plays once on load, no scrub. Reduced motion: static final state, GSAP never loads.
 */
export function IsoHeroScene({ triggerId }: { triggerId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const part = (name: string) => root.querySelector<SVGGElement>(`[data-part="${name}"]`);
    const [w0, w1, w2, w3] = ISO_WAYPOINTS;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      part("client-wrap")?.setAttribute("transform", `translate(${w3[0]} ${w3[1]})`);
      part("hair-balayage")?.setAttribute("opacity", "1");
      part("board-available")?.setAttribute("opacity", "0");
      part("board-booked")?.setAttribute("opacity", "1");
      return;
    }

    let revert: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ease = cubicBezier(...easing.standard);

      const ctx = gsap.context(() => {
        // ---- Load: build the salon --------------------------------------------------
        const build = [
          "ground", "path", "floor", "walls", "pattern", "roof", "stations", "basin", "board", "shelves",
          "reception", "chair-st01", "chair-st02", "chair-st03", "stylist", "nailbar", "plants", "glass",
          "door", "portal", "awning", "sign", "lamps", "trees", "tuktuk", "client-wrap",
        ]
          .map(part)
          .filter(Boolean);
        gsap.from(build, { y: 24, opacity: 0, duration: 0.7, ease, stagger: 0.08 });
        const bulbs = root.querySelectorAll(".vl-bulb");
        gsap.fromTo(bulbs, { opacity: 0.15 }, { opacity: 1, duration: 0.12, ease: "steps(1)", stagger: { each: 0.035, from: "random" }, delay: 1.5 });
        const signText = root.querySelectorAll(".vl-sign-text");
        gsap.fromTo(signText, { opacity: 0.15 }, { keyframes: [{ opacity: 1, duration: 0.08 }, { opacity: 0.3, duration: 0.1 }, { opacity: 1, duration: 0.2 }], delay: 1.9 });

        // ---- The visit timeline -----------------------------------------------------
        const client = part("client-wrap");
        const bob = root.querySelector('[data-part="client"] .vl-bob');
        gsap.set(client, { x: w0[0], y: w0[1], attr: { transform: "" } });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        tl.to(part("door"), { x: -44, y: 26, duration: 1.2, ease }, 0)
          .to(client, { x: w1[0], y: w1[1], duration: 2.6 }, 0.4)
          .to(client, { x: w2[0], y: w2[1], duration: 1.1 }, 3.0)
          .to(part("door"), { x: 0, y: 0, duration: 1, ease }, 4.0)
          .to(part("board-available"), { opacity: 0, duration: 0.4 }, 4.2)
          .to(part("board-booked"), { opacity: 1, duration: 0.4 }, 4.4)
          .to(client, { x: w3[0], y: w3[1], duration: 1.1 }, 4.1)
          .to(part("chair-st02"), { scaleX: 0.15, transformOrigin: "50% 50%", duration: 0.45, ease }, 5.3)
          .to(part("chair-st02"), { scaleX: 1, duration: 0.45, ease }, 5.75)
          .to([part("dryer"), part("dryer-air")], { opacity: 1, duration: 0.3 }, 6.3)
          .to(part("hair-balayage"), { opacity: 1, duration: 2 }, 6.6)
          .to([part("dryer"), part("dryer-air")], { opacity: 0, duration: 0.4 }, 8.8)
          .to({}, { duration: 0.6 });
        if (bob) {
          tl.to(bob, { y: -1.6, duration: 0.25, repeat: 19, yoyo: true }, 0.4);
        }

        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          const st = ScrollTrigger.create({
            trigger: `#${triggerId}`,
            start: "top top",
            end: "+=90%",
            scrub: 0.6,
            animation: tl,
          });
          return () => st.kill();
        });
        mm.add("(max-width: 767px)", () => {
          tl.delay(2.2).play();
          return () => tl.pause(0);
        });
      }, root);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [triggerId]);

  return (
    <div ref={ref} className="relative">
      <IsoSalonScene />
    </div>
  );
}
