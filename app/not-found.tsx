import { SectionHeading } from "@/components/motion/SectionHeading";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80dvh] items-center px-5 pt-[88px] lg:px-12">
      <div className="container-site">
        <SectionHeading as="h1" overline="Error 404" lines={["Wrong chair.", "Let's find yours."]} intro="That page has moved or never existed. Try our services or book straight away." />
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>
            Back home
          </ButtonLink>
          <ButtonLink href="/services" variant="outline">
            Browse services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
