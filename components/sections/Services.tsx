import { SectionHeading } from "@/components/motion/SectionHeading";
import { ServicesList } from "./ServicesList";
import { ButtonLink } from "@/components/ui/button";

export function Services() {
  return (
    <section id="services" className="section bg-surface-2" aria-label="Services">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading overline="Services" lines={["Everything you need.", "Nothing you don't."]} />
          <ButtonLink href="/prices" variant="outline" arrow>
            See all prices
          </ButtonLink>
        </div>
        <div className="mt-16">
          <ServicesList />
        </div>
      </div>
    </section>
  );
}
