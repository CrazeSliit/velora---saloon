import { Check } from "lucide-react";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { IsoHeroScene } from "@/components/illustrations/IsoHeroScene";
import { BookingWidget } from "./BookingWidget";
import { heroProof } from "@/data/content";

export function Hero() {
  return (
    <section id="hero" aria-label="Welcome" className="relative overflow-hidden px-5 pb-24 pt-[calc(88px+40px)] lg:px-12 lg:pb-32 lg:pt-[calc(88px+48px)]">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.08fr]">
        <SectionHeading
          as="h1"
          size="hero"
          overline="Colombo · Kandy · Your salon"
          lines={["Sit back.", "Walk out new."]}
          intro="Cuts, colour, bridal and spa care from certified stylists in Colombo 07, Nugegoda and Kandy. Book in a minute, relax for the hour."
        />
        <div className="relative mx-auto w-full max-w-[680px]">
          <IsoHeroScene triggerId="hero" />
        </div>
      </div>
      <div className="container-site mt-10 lg:mt-6">
        <BookingWidget />
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-muted">
          {heroProof.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Check className="size-4 text-gold" strokeWidth={2} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
