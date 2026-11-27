import { SectionHeading } from "@/components/motion/SectionHeading";
import { ButtonLink } from "@/components/ui/button";
import { Monogram } from "@/components/illustrations/Logo";

export function ClosingCta() {
  return (
    <section className="px-4 py-6 lg:px-8 lg:py-10" aria-label="Book your visit">
      <div className="container-site relative overflow-hidden rounded-[40px] bg-ink px-6 py-20 text-cream md:px-16 lg:py-32">
        <Monogram className="pointer-events-none absolute -bottom-16 -right-10 size-[360px] text-cream/[0.04]" accent="transparent" />
        <span aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full border border-gold/30" />
        <SectionHeading tone="inverse" overline="Ready for a change?" lines={["Your new look", "starts here."]} />
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/book" size="lg" arrow>
            Book appointment
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="light">
            Visit a branch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
