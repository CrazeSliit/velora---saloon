import { Check } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { BridalEnquiry } from "@/components/sections/BridalEnquiry";
import { bridalPackages } from "@/data/bridal";
import { pageMetadata } from "@/lib/seo";
import { cn, formatRs } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Bridal",
  description: "Kandyan, Indian and Western bridal dressing, trials and bridal party packages in Colombo, Nugegoda and Kandy.",
  path: "/bridal",
});

const timeline = [
  { when: "6 months out", what: "Book your artist and start monthly hair spa treatments." },
  { when: "6 weeks out", what: "Your trial: the full look, timed, with your jewellery." },
  { when: "10 days out", what: "Final trim and gloss so ends settle naturally." },
  { when: "The morning", what: "We arrive early, work to the minute, and stay for touch-ups." },
];

export default function BridalPage() {
  return (
    <>
      <PageBanner
        overline="Bridal & occasion"
        lines={["Your day.", "Calm from the first pin."]}
        intro="Kandyan, Indian, Western and low-country bridal dressing by a team that has dressed hundreds of brides. Start with a trial and we'll plan the rest together."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book?service=bridal-trial" arrow>
            Book a bridal trial
          </ButtonLink>
          <ButtonLink href="#enquiry" variant="outline">
            Send an enquiry
          </ButtonLink>
        </div>
      </PageBanner>

      <section className="px-5 lg:px-12" aria-label="Bridal photos">
        <Reveal className="container-site grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <RevealItem>
            <SmartImage image="bridal" fill priority sizes="(min-width: 768px) 58vw, 100vw" wrapperClassName="relative aspect-[4/5] rounded-[32px] md:aspect-auto md:h-full md:min-h-[560px]" />
          </RevealItem>
          <div className="grid gap-4">
            <RevealItem>
              <SmartImage image="makeup" fill sizes="(min-width: 768px) 40vw, 100vw" wrapperClassName="relative aspect-[4/3] rounded-[32px]" />
            </RevealItem>
            <RevealItem>
              <SmartImage image="styling" fill sizes="(min-width: 768px) 40vw, 100vw" wrapperClassName="relative aspect-[4/3] rounded-[32px]" />
            </RevealItem>
          </div>
        </Reveal>
      </section>

      <section className="section" aria-label="Bridal packages">
        <div className="container-site">
          <SectionHeading overline="Packages" lines={["Clear packages.", "Room for you."]} intro="Every bridal package includes a trial. Prices are per person, with travel quoted separately for on-location dressing." />
          <Reveal as="ul" className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {bridalPackages.map((p) => {
              const featured = "featured" in p && p.featured;
              return (
                <RevealItem
                  as="li"
                  key={p.id}
                  className={cn(
                    "flex flex-col gap-5 rounded-[28px] border p-7 transition-transform duration-[var(--dur-400)] hover:-translate-y-1",
                    featured ? "border-ink bg-ink text-cream" : "border-line bg-surface",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl">{p.name}</h3>
                    {featured ? <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-ink">Most booked</span> : null}
                  </div>
                  <p className="font-serif text-4xl">
                    {p.id === "party" ? "" : "from "}
                    {formatRs(p.price)}
                  </p>
                  <p className={cn("text-sm", featured ? "text-cream/75" : "text-muted")}>{p.duration}</p>
                  <ul className="flex flex-col gap-2.5 text-sm">
                    {p.includes.map((i) => (
                      <li key={i} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={p.id === "trial" ? "/book?service=bridal-trial" : "#enquiry"}
                    variant={featured ? "primary" : "outline"}
                    className="mt-auto"
                    arrow
                  >
                    {p.id === "trial" ? "Book trial" : "Enquire"}
                  </ButtonLink>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface-2" aria-label="Bridal timeline">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading overline="Planning" lines={["Six months out.", "Then breathe."]} />
          <ol className="border-b border-line">
            {timeline.map((t, i) => (
              <li key={t.when} className="grid grid-cols-[56px_1fr] gap-4 border-t border-line py-6">
                <span className="font-serif text-3xl font-light text-gold">0{i + 1}</span>
                <div>
                  <p className="font-serif text-2xl">{t.when}</p>
                  <p className="mt-1 text-muted">{t.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquiry" className="section scroll-mt-24" aria-label="Bridal enquiry">
        <div className="container-site">
          <SectionHeading overline="Enquiry" lines={["Tell us about", "your day."]} intro="Share a few details and our bridal lead will call you to plan your trial." />
          <div className="mt-14">
            <BridalEnquiry />
          </div>
        </div>
      </section>
    </>
  );
}
